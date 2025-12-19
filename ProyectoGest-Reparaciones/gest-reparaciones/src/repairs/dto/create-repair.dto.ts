import { Type } from 'class-transformer';
import { IsString, IsNotEmpty, IsOptional, IsInt, IsEnum } from 'class-validator';

// Enum de Estados del Flujo de Reparación
export enum RepairStatus {
  RECEIVED = 'RECEIVED',           // Recibido
  DIAGNOSING = 'DIAGNOSING',       // En Diagnóstico
  WAITING_PARTS = 'WAITING_PARTS', // Esperando Refacciones
  IN_PROGRESS = 'IN_PROGRESS',     // En Reparación
  READY = 'READY',                 // Listo para entregar
  DELIVERED = 'DELIVERED',         // Entregado al cliente
  CANCELLED = 'CANCELLED',         // Cancelado
}

// Enum de Prioridad
export enum RepairPriority {
  LOW = 'LOW',
  NORMAL = 'NORMAL',
  URGENT = 'URGENT',
}

export class CreateRepairDto {
  // Nota: A veces al crear, el status por defecto es automático (RECEIVED),
  // pero si permites enviarlo, valídalo así:
  @IsEnum(RepairStatus)
  status: RepairStatus;

  @IsEnum(RepairPriority)
  @IsNotEmpty()
  priority: RepairPriority;

  @IsString()
  @IsNotEmpty()
  problemDescription: string;

  @IsString()
  @IsOptional()
  diagnosis?: string;

  @IsString()
  @IsOptional()
  privateNotes?: string;

  @IsInt()
  @IsNotEmpty()
  @Type(() => Number)
  deviceId: number;

  @IsInt()
  @IsOptional()
  @Type(() => Number)
  technicianId?: number;
}