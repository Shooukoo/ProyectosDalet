import { Controller, Post, Get, Delete, Patch, Body, Inject, Query, ParseIntPipe, Param } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';
import { PRODUCT_SERVICE } from 'src/config';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Controller('clients')
export class ClientsController {
  constructor(
    @Inject(PRODUCT_SERVICE) private readonly clientsClient: ClientProxy
  ){}

  @Post()
  createClient(@Body() createClientDto: CreateClientDto){
    return this.clientsClient.send(
      { cmd: 'create_client' },
      createClientDto
    );
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto){
    return this.clientsClient.send(
      { cmd: 'find_all_clients' }, 
      paginationDto
    );
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number){
    try {
      const client = await firstValueFrom(
        this.clientsClient.send(
          { cmd: 'find_one_client' },
          { id }
        )
      );
      return client;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Delete(':id')
  deleteClient(@Param('id', ParseIntPipe) id: number){
    return this.clientsClient.send(
      { cmd: 'remove_client' },
      { id }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }

  @Patch(':id')
  updateClient(@Param('id', ParseIntPipe) id: number, @Body() updateClientDto: UpdateClientDto){
    return this.clientsClient.send(
      { cmd: 'update_client' },
      { id, ...updateClientDto }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }
}