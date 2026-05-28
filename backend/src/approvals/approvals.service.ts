import { BadRequestException, Injectable } from '@nestjs/common';
import { TicketsService } from '../tickets/tickets.service';
import { TicketStatus } from '../tickets/dto/update-status.dto';

@Injectable()
export class ApprovalsService {
  constructor(private readonly ticketsService: TicketsService) {}

  async approve(ticketId: string, approverId: string, comment?: string) {
    const ticket = await this.ticketsService.findById(ticketId);
    if (ticket.status !== TicketStatus.PENDING) {
      throw new BadRequestException('Согласование возможно только для заявок в статусе PENDING');
    }

    // TODO: approval_flows:
    // - проверить, что текущий approver = approverId
    // - обновить approval_flows.status/current_step/comment

    // Упрощенно: approval => CLOSED
    return this.ticketsService.updateStatus(ticketId, { status: TicketStatus.CLOSED, rejectReason: undefined });
  }

  async reject(ticketId: string, approverId: string, reason: string) {
    const ticket = await this.ticketsService.findById(ticketId);
    if (ticket.status !== TicketStatus.PENDING) {
      throw new BadRequestException('Отклонение возможно только для заявок в статусе PENDING');
    }

    // TODO: approval_flows:
    // - проверить роль/назначение approverId
    // - сохранить reason/comment

    return this.ticketsService.updateStatus(ticketId, { status: TicketStatus.REJECTED, rejectReason: reason });
  }
}

