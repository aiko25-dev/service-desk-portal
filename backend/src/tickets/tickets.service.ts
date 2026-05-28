import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTicketDto, TicketPriority } from './dto/create-ticket.dto';
import { TicketStatus, UpdateTicketStatusDto } from './dto/update-status.dto';

@Injectable()
export class TicketsService {
  constructor(private readonly prisma: PrismaService) {}

  private canTransition(from: TicketStatus, to: TicketStatus): boolean {
    const allowed: Record<TicketStatus, TicketStatus[]> = {
      NEW: ['ACCEPTED'],
      ACCEPTED: ['IN_PROGRESS'],
      IN_PROGRESS: ['PENDING'],
      PENDING: ['CLOSED', 'REJECTED'],
      CLOSED: [],
      REJECTED: [],
    };
    return allowed[from].includes(to);
  }

  async create(dto: CreateTicketDto, creatorId: string) {
    // TODO: автормаршрутизация:
    // - по category/department назначать assignee (оператора/группу)
    // - создавать approval_flow при необходимости (для Руководителя)
    return this.prisma.ticket.create({
      data: {
        title: dto.title,
        description: dto.description,
        category: dto.category,
        priority: (dto.priority ?? TicketPriority.MEDIUM) as any,
        status: TicketStatus.NEW as any,
        creatorId,
      },
      include: { assignee: true, creator: true },
    });
  }

  async findById(id: string) {
    const t = await this.prisma.ticket.findUnique({
      where: { id },
      include: { assignee: true, creator: true },
    });
    if (!t) throw new NotFoundException('Ticket not found');
    return t;
  }

  async list(query: {
    status?: TicketStatus;
    category?: string;
    priority?: TicketPriority;
    q?: string;
    creatorId?: string;
    assigneeId?: string;
    from?: string;
    to?: string;
  }) {
    return this.prisma.ticket.findMany({
      where: {
        status: query.status as any,
        category: query.category,
        priority: query.priority as any,
        creatorId: query.creatorId,
        assigneeId: query.assigneeId,
        ...(query.q
          ? {
              OR: [
                { title: { contains: query.q, mode: 'insensitive' } },
                { description: { contains: query.q, mode: 'insensitive' } },
              ],
            }
          : {}),
        createdAt: {
          gte: query.from ? new Date(query.from) : undefined,
          lte: query.to ? new Date(query.to) : undefined,
        },
      },
      include: { assignee: true, creator: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: string, dto: UpdateTicketStatusDto) {
    const t = await this.findById(id);
    if (!this.canTransition(t.status, dto.status)) {
      throw new BadRequestException(`Недопустимый переход статуса ${t.status} -> ${dto.status}`);
    }
    if (dto.status === TicketStatus.REJECTED && !dto.rejectReason) {
      throw new BadRequestException('rejectReason обязателен при REJECTED');
    }
    return this.prisma.ticket.update({
      where: { id },
      data: {
        status: dto.status as any,
        rejectReason: dto.status === TicketStatus.REJECTED ? dto.rejectReason : null,
      },
      include: { assignee: true, creator: true },
    });
  }

  async assign(id: string, assigneeId: string) {
    await this.findById(id);
    return this.prisma.ticket.update({
      where: { id },
      data: { assigneeId },
      include: { assignee: true, creator: true },
    });
  }
}
