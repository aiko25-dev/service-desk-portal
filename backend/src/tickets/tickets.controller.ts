import { Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CreateTicketDto, TicketPriority } from './dto/create-ticket.dto';
import { TicketStatus, UpdateTicketStatusDto } from './dto/update-status.dto';
import { TicketsService } from './tickets.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post()
  @Roles('ADMIN', 'MANAGER', 'ACCOUNTANT', 'HR', 'OPERATOR')
  async create(@Body() dto: CreateTicketDto, @Req() req: Request) {
    const user = req.user as any;
    return this.ticketsService.create(dto, user.sub);
  }

  @Get()
  @Roles('ADMIN', 'MANAGER', 'ACCOUNTANT', 'HR', 'OPERATOR')
  async list(
    @Query('status') status?: TicketStatus,
    @Query('category') category?: string,
    @Query('priority') priority?: TicketPriority,
    @Query('q') q?: string,
    @Query('creatorId') creatorId?: string,
    @Query('assigneeId') assigneeId?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.ticketsService.list({ status, category, priority, q, creatorId, assigneeId, from, to });
  }

  @Get(':id')
  @Roles('ADMIN', 'MANAGER', 'ACCOUNTANT', 'HR', 'OPERATOR')
  async get(@Param('id') id: string) {
    return this.ticketsService.findById(id);
  }

  @Patch(':id/status')
  @Roles('ADMIN', 'MANAGER', 'OPERATOR')
  async updateStatus(@Param('id') id: string, @Body() dto: UpdateTicketStatusDto) {
    return this.ticketsService.updateStatus(id, dto);
  }

  @Patch(':id/assign/:assigneeId')
  @Roles('ADMIN', 'MANAGER')
  async assign(@Param('id') id: string, @Param('assigneeId') assigneeId: string) {
    return this.ticketsService.assign(id, assigneeId);
  }
}
