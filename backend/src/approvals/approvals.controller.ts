import { Body, Controller, Param, Post, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { ApproveDto } from './dto/approve.dto';
import { RejectDto } from './dto/reject.dto';
import { ApprovalsService } from './approvals.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tickets')
export class ApprovalsController {
  constructor(private readonly approvalsService: ApprovalsService) {}

  @Post(':ticketId/approve')
  @Roles('MANAGER', 'ADMIN')
  async approve(@Param('ticketId') ticketId: string, @Body() dto: ApproveDto, @Req() req: Request) {
    const user = req.user as any;
    return this.approvalsService.approve(ticketId, user.sub, dto.comment);
  }

  @Post(':ticketId/reject')
  @Roles('MANAGER', 'ADMIN')
  async reject(@Param('ticketId') ticketId: string, @Body() dto: RejectDto, @Req() req: Request) {
    const user = req.user as any;
    return this.approvalsService.reject(ticketId, user.sub, dto.reason);
  }
}

