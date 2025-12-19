/* eslint-disable @typescript-eslint/no-unused-vars */
import { Controller, ParseIntPipe } from '@nestjs/common';
import { InvoicesService } from './invoices.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';
import { PaginationDto } from 'src/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('invoices')
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @MessagePattern({ cmd: 'create_invoice' })
  create(@Payload() createInvoiceDto: CreateInvoiceDto) {
    return this.invoicesService.create(createInvoiceDto);
  }

  @MessagePattern({ cmd: 'find_all_invoices' })
  findAll(@Payload() paginationDto: PaginationDto) {
    return this.invoicesService.findAll(paginationDto);
  }

  @MessagePattern({ cmd: 'find_one_invoice' })
  findOne(@Payload('id', ParseIntPipe) id: number) {
    return this.invoicesService.findOne(id);
  }

  @MessagePattern({ cmd: 'update_invoice' })
  update(@Payload() updateInvoiceDto: UpdateInvoiceDto) {
    return this.invoicesService.update(updateInvoiceDto.id, updateInvoiceDto);
  }

  @MessagePattern({ cmd: 'remove_invoice' })
  remove(@Payload('id', ParseIntPipe) id: number) {
    return this.invoicesService.remove(id);
  }
}