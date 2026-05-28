import { Controller, Get, Query, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { ReportsService } from './reports.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('excel/tickets')
  @Roles('ADMIN', 'MANAGER', 'ACCOUNTANT', 'HR')
  async ticketsExcel(@Query('from') from: string | undefined, @Query('to') to: string | undefined, @Res() res: Response) {
    const buf = await this.reportsService.buildTicketsReport({ from, to });
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="tickets.xlsx"');
    res.send(buf);
  }
}

