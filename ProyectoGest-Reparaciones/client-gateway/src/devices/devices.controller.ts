import { Controller, Post, Get, Delete, Patch, Body, Inject, Query, ParseIntPipe, Param } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';
import { PRODUCT_SERVICE } from 'src/config';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';

@Controller('devices')
export class DevicesController {
  constructor(
    @Inject(PRODUCT_SERVICE) private readonly devicesClient: ClientProxy
  ){}

  @Post()
  createDevice(@Body() createDeviceDto: CreateDeviceDto){
    return this.devicesClient.send(
      { cmd: 'create_device' },
      createDeviceDto
    );
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto){
    return this.devicesClient.send(
      { cmd: 'find_all_devices' }, 
      paginationDto
    );
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number){
    try {
      const device = await firstValueFrom(
        this.devicesClient.send(
          { cmd: 'find_one_device' },
          { id }
        )
      );
      return device;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Delete(':id')
  deleteDevice(@Param('id', ParseIntPipe) id: number){
    return this.devicesClient.send(
      { cmd: 'remove_device' },
      { id }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }

  @Patch(':id')
  updateDevice(@Param('id', ParseIntPipe) id: number, @Body() updateDeviceDto: UpdateDeviceDto){
    return this.devicesClient.send(
      { cmd: 'update_device' },
      { id, ...updateDeviceDto }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }
}