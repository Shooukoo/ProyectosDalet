import { Type } from 'class-transformer';
import { IsString, IsNotEmpty, IsOptional, IsInt } from 'class-validator';

export class CreateDeviceDto {
  @IsString()
  @IsNotEmpty()
  brand: string;

  @IsString()
  @IsNotEmpty()
  model: string;

  @IsString()
  @IsOptional()
  serialNumber?: string;

  @IsString()
  @IsOptional()
  passcode?: string;

  @IsString()
  @IsOptional()
  condition?: string;

  // Relación obligatoria: El ID del cliente dueño del equipo
  @IsInt()
  @IsNotEmpty()
  @Type(() => Number)
  clientId: number; 
}