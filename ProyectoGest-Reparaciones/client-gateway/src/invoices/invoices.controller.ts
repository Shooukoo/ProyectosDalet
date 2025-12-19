import { Controller, Post, Get, Delete, Patch, Body, Inject, Query, ParseIntPipe, Param } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';
import { PRODUCT_SERVICE } from 'src/config';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';

@Controller('invoices')
export class InvoicesController {
  constructor(
    @Inject(PRODUCT_SERVICE) private readonly invoicesClient: ClientProxy
  ){}

  @Post()
  createInvoice(@Body() createInvoiceDto: CreateInvoiceDto){
    return this.invoicesClient.send(
      { cmd: 'create_invoice' },
      createInvoiceDto
    );
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto){
    return this.invoicesClient.send(
      { cmd: 'find_all_invoices' }, 
      paginationDto
    );
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number){
    try {
      const invoice = await firstValueFrom(
        this.invoicesClient.send(
          { cmd: 'find_one_invoice' },
          { id }
        )
      );
      return invoice;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Delete(':id')
  deleteInvoice(@Param('id', ParseIntPipe) id: number){
    return this.invoicesClient.send(
      { cmd: 'remove_invoice' },
      { id }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }

  @Patch(':id')
  updateInvoice(@Param('id', ParseIntPipe) id: number, @Body() updateInvoiceDto: UpdateInvoiceDto){
    return this.invoicesClient.send(
      { cmd: 'update_invoice' },
      { id, ...updateInvoiceDto }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }
}