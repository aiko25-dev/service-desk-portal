import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { RoleName } from '../common/decorators/roles.decorator';
import { PrismaService } from '../prisma/prisma.service';
import { randomUUID, createHash } from 'crypto';

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  private signRefreshToken(payload: { sub: string; email: string; role: RoleName }): string {
    const secret = process.env.JWT_REFRESH_SECRET || 'dev_refresh_secret';
    // token id для ротации/отзыва
    return jwt.sign({ ...payload, jti: randomUUID() }, secret, { expiresIn: '30d' });
  }

  private verifyRefreshToken(token: string): { sub: string; email: string; role: RoleName; jti: string } {
    const secret = process.env.JWT_REFRESH_SECRET || 'dev_refresh_secret';
    try {
      return jwt.verify(token, secret) as any;
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private hashRefreshToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  private async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: { role: true },
    });
    if (!user || !user.isActive) throw new UnauthorizedException('Invalid credentials');
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    return user;
  }

  async login(email: string, password: string): Promise<AuthTokens> {
    const user = await this.validateUser(email, password);

    const payload = { sub: user.id, email: user.email, role: user.role.name as RoleName };
    const accessToken = await this.jwtService.signAsync(payload);
    const refreshToken = this.signRefreshToken(payload);

    const refreshPayload = this.verifyRefreshToken(refreshToken);
    await this.prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash: this.hashRefreshToken(refreshToken),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    });

    return { accessToken, refreshToken };
  }

  async refresh(refreshToken: string): Promise<AuthTokens> {
    const payload = this.verifyRefreshToken(refreshToken);
    const tokenHash = this.hashRefreshToken(refreshToken);

    const tokenRow = await this.prisma.refreshToken.findFirst({
      where: {
        userId: payload.sub,
        tokenHash,
        revokedAt: null,
      },
    });

    if (!tokenRow) throw new UnauthorizedException('Refresh token revoked');
    if (tokenRow.expiresAt.getTime() < Date.now()) throw new UnauthorizedException('Refresh token expired');

    const accessToken = await this.jwtService.signAsync({
      sub: payload.sub,
      email: payload.email,
      role: payload.role,
    });

    // rotation: отзываем старый и выдаем новый
    await this.prisma.refreshToken.update({
      where: { id: tokenRow.id },
      data: { revokedAt: new Date() },
    });

    const newRefreshToken = this.signRefreshToken({
      sub: payload.sub,
      email: payload.email,
      role: payload.role,
    });

    await this.prisma.refreshToken.create({
      data: {
        userId: payload.sub,
        tokenHash: this.hashRefreshToken(newRefreshToken),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    });

    return { accessToken, refreshToken: newRefreshToken };
  }
}
