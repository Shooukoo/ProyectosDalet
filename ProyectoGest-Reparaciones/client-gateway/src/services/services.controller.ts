import { Controller, Post, Get, Delete, Patch, Body, Inject, Query, ParseIntPipe, Param } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';
import { PRODUCT_SERVICE } from 'src/config'; // O como lo hayas nombrado
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

@Controller('services')
export class ServicesController {
  constructor(
    @Inject(PRODUCT_SERVICE) private readonly servicesClient: ClientProxy
  ){}

  @Post()
  createService(@Body() createServiceDto: CreateServiceDto){
    return this.servicesClient.send(
      { cmd: 'create_service' },
      createServiceDto
    );
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto){
    return this.servicesClient.send(
      { cmd: 'find_all_services' }, 
      paginationDto
    );
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number){
    try {
      const service = await firstValueFrom(
        this.servicesClient.send(
          { cmd: 'find_one_service' },
          { id }
        )
      );
      return service;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Delete(':id')
  deleteService(@Param('id', ParseIntPipe) id: number){
    return this.servicesClient.send(
      { cmd: 'remove_service' },
      { id }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }

  @Patch(':id')
  updateService(@Param('id', ParseIntPipe) id: number, @Body() updateServiceDto: UpdateServiceDto){
    return this.servicesClient.send(
      { cmd: 'update_service' },
      { id, ...updateServiceDto }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }
}