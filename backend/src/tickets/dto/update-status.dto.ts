import { IsEnum, IsOptional, IsString } from 'class-validator';

export enum TicketStatus {
  NEW = 'NEW',
  ACCEPTED = 'ACCEPTED',
  IN_PROGRESS = 'IN_PROGRESS',
  PENDING = 'PENDING',
  CLOSED = 'CLOSED',
  REJECTED = 'REJECTED',
}

export class UpdateTicketStatusDto {
  @IsEnum(TicketStatus)
  status!: TicketStatus;

  // Требуется при REJECTED
  @IsOptional()
  @IsString()
  rejectReason?: string;
}

