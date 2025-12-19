import { PartialType } from '@nestjs/mapped-types';
import { CreateInvoiceDto } from './create-invoice.dto';
import { IsNumber, IsPositive } from 'class-validator';

export class UpdateInvoiceDto extends PartialType(CreateInvoiceDto) {
    @IsNumber()
    @IsPositive()
    id: number;
}
