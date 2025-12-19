/* eslint-disable @typescript-eslint/no-unused-vars */
import { Controller, ParseIntPipe } from '@nestjs/common';
import { DevicesService } from './devices.service';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';
import { PaginationDto } from 'src/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('devices')
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  @MessagePattern({ cmd: 'create_device' })
  create(@Payload() createDeviceDto: CreateDeviceDto) {
    return this.devicesService.create(createDeviceDto);
  }

  @MessagePattern({ cmd: 'find_all_devices' })
  findAll(@Payload() paginationDto: PaginationDto) {
    return this.devicesService.findAll(paginationDto);
  }

  @MessagePattern({ cmd: 'find_one_device' })
  findOne(@Payload('id', ParseIntPipe) id: number) {
    return this.devicesService.findOne(id);
  }

  @MessagePattern({ cmd: 'update_device' })
  update(@Payload() updateDeviceDto: UpdateDeviceDto) {
    return this.devicesService.update(updateDeviceDto.id, updateDeviceDto);
  }

  @MessagePattern({ cmd: 'remove_device' })
  remove(@Payload('id', ParseIntPipe) id: number) {
    return this.devicesService.remove(id);
  }
}