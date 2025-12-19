/* eslint-disable @typescript-eslint/no-unused-vars */
import { Controller, ParseIntPipe } from '@nestjs/common';
import { RepairsService } from './repairs.service';
import { CreateRepairDto } from './dto/create-repair.dto';
import { UpdateRepairDto } from './dto/update-repair.dto';
import { PaginationDto } from 'src/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('repairs')
export class RepairsController {
  constructor(private readonly repairsService: RepairsService) {}

  @MessagePattern({ cmd: 'create_repair' })
  create(@Payload() createRepairDto: CreateRepairDto) {
    return this.repairsService.create(createRepairDto);
  }

  @MessagePattern({ cmd: 'find_all_repairs' })
  findAll(@Payload() paginationDto: PaginationDto) {
    return this.repairsService.findAll(paginationDto);
  }

  @MessagePattern({ cmd: 'find_one_repair' })
  findOne(@Payload('id', ParseIntPipe) id: number) {
    return this.repairsService.findOne(id);
  }

  @MessagePattern({ cmd: 'update_repair' })
  update(@Payload() updateRepairDto: UpdateRepairDto) {
    return this.repairsService.update(updateRepairDto.id, updateRepairDto);
  }

  @MessagePattern({ cmd: 'remove_repair' })
  remove(@Payload('id', ParseIntPipe) id: number) {
    return this.repairsService.remove(id);
  }
}