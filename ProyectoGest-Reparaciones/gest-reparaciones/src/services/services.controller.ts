/* eslint-disable @typescript-eslint/no-unused-vars */
import { Controller, ParseIntPipe } from '@nestjs/common';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { PaginationDto } from 'src/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @MessagePattern({ cmd: 'create_service' })
  create(@Payload() createServiceDto: CreateServiceDto) {
    return this.servicesService.create(createServiceDto);
  }

  @MessagePattern({ cmd: 'find_all_services' })
  findAll(@Payload() paginationDto: PaginationDto) {
    return this.servicesService.findAll(paginationDto);
  }

  @MessagePattern({ cmd: 'find_one_service' })
  findOne(@Payload('id', ParseIntPipe) id: number) {
    return this.servicesService.findOne(id);
  }

  @MessagePattern({ cmd: 'update_service' })
  update(@Payload() updateServiceDto: UpdateServiceDto) {
    return this.servicesService.update(updateServiceDto.id, updateServiceDto);
  }

  @MessagePattern({ cmd: 'remove_service' })
  remove(@Payload('id', ParseIntPipe) id: number) {
    return this.servicesService.remove(id);
  }
}