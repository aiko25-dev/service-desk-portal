import { Injectable } from '@nestjs/common';
import ExcelJS from 'exceljs';
import { TicketsService } from '../tickets/tickets.service';

@Injectable()
export class ReportsService {
  constructor(private readonly ticketsService: TicketsService) {}

  async buildTicketsReport(params: { from?: string; to?: string }): Promise<Buffer> {
    const tickets = await this.ticketsService.list({ from: params.from, to: params.to });

    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Tickets');

    ws.columns = [
      { header: 'ID', key: 'id', width: 36 },
      { header: 'Title', key: 'title', width: 40 },
      { header: 'Category', key: 'category', width: 20 },
      { header: 'Priority', key: 'priority', width: 12 },
      { header: 'Status', key: 'status', width: 14 },
      { header: 'Creator', key: 'creatorId', width: 36 },
      { header: 'Assignee', key: 'assigneeId', width: 36 },
      { header: 'CreatedAt', key: 'createdAt', width: 24 },
    ];

    ws.addRows(
      tickets.map((t: any) => ({
        id: t.id,
        title: t.title,
        category: t.category,
        priority: t.priority,
        status: t.status,
        creatorId: t.creatorId,
        assigneeId: t.assigneeId ?? '',
        createdAt: t.createdAt instanceof Date ? t.createdAt.toISOString() : String(t.createdAt)
      })),
    );
    ws.getRow(1).font = { bold: true };

    const arrayBuffer = await wb.xlsx.writeBuffer();
    return Buffer.from(arrayBuffer);
  }
}
