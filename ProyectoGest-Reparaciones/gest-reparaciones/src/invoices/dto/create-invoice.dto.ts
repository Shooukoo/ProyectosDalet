import { IsNumber, IsString, IsNotEmpty, IsOptional, IsInt, Min, IsEnum } from 'class-validator';

export enum PaymentMethod {
  CASH = 'CASH',
  CARD = 'CARD',
  TRANSFER = 'TRANSFER',
}

export class CreateInvoiceDto {
  @IsNumber()
  @Min(0)
  totalAmount: number;

  @IsEnum(PaymentMethod)
  @IsNotEmpty()
  paymentMethod: PaymentMethod;

  @IsNumber()
  @Min(0)
  @IsOptional()
  discount?: number;

  @IsInt()
  @IsNotEmpty()
  repairId: number;
}