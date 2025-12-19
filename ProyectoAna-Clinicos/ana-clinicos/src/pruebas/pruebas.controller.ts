import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { PruebasService } from './pruebas.service';
import { CreatePruebaDto } from './dto/create-prueba.dto';
import { UpdatePruebaDto } from './dto/update-prueba.dto';
import { PaginationDto } from 'src/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('pruebas')
export class PruebasController {
  constructor(private readonly pruebasService: PruebasService) {}

  @Post()
  @MessagePattern({ cmd: 'create_prueba' })
  create(@Payload() createPruebaDto: CreatePruebaDto) {
    return this.pruebasService.create(createPruebaDto);
  }

  @Get()
  @MessagePattern({ cmd: 'find_all_pruebas' })
  findAll(@Payload() paginationDto: PaginationDto) {
    return this.pruebasService.findAll(paginationDto);
  }

  @Get(':id')
  @MessagePattern({ cmd: 'find_one_prueba' })
  findOne(@Payload('id', ParseIntPipe) id: number) {
    return this.pruebasService.findOne(id);
  }

  @Patch(':id')
  @MessagePattern({ cmd: 'update_prueba' })
  update(@Payload() updatePruebaDto: UpdatePruebaDto) {
    return this.pruebasService.update(updatePruebaDto.id, updatePruebaDto);
  }

  @Delete(':id')
  @MessagePattern({ cmd: 'remove_prueba' })
  remove(@Payload('id', ParseIntPipe) id: number) {
    return this.pruebasService.remove(id);
  }
}
