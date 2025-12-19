/* eslint-disable @typescript-eslint/no-unused-vars */
import { Controller, ParseIntPipe } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { PaginationDto } from 'src/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @MessagePattern({ cmd: 'create_client' })
  create(@Payload() createClientDto: CreateClientDto) {
    return this.clientsService.create(createClientDto);
  }

  @MessagePattern({ cmd: 'find_all_clients' })
  findAll(@Payload() paginationDto: PaginationDto) {
    return this.clientsService.findAll(paginationDto);
  }

  @MessagePattern({ cmd: 'find_one_client' })
  findOne(@Payload('id', ParseIntPipe) id: number) {
    return this.clientsService.findOne(id);
  }

  @MessagePattern({ cmd: 'update_client' })
  update(@Payload() updateClientDto: UpdateClientDto) {
    return this.clientsService.update(updateClientDto.id, updateClientDto);
  }

  @MessagePattern({ cmd: 'remove_client' })
  remove(@Payload('id', ParseIntPipe) id: number) {
    return this.clientsService.remove(id);
  }
}