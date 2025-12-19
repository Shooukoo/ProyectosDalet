import { Controller, Post, Get, Delete, Patch, Body, Inject, Query, ParseIntPipe, Param } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';
import { PRODUCT_SERVICE } from 'src/config';
import { CreateRepairDto } from './dto/create-repair.dto';
import { UpdateRepairDto } from './dto/update-repair.dto';

@Controller('repairs')
export class RepairsController {
  constructor(
    @Inject(PRODUCT_SERVICE) private readonly repairsClient: ClientProxy
  ){}

  @Post()
  createRepair(@Body() createRepairDto: CreateRepairDto){
    return this.repairsClient.send(
      { cmd: 'create_repair' },
      createRepairDto
    );
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto){
    return this.repairsClient.send(
      { cmd: 'find_all_repairs' }, 
      paginationDto
    );
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number){
    try {
      const repair = await firstValueFrom(
        this.repairsClient.send(
          { cmd: 'find_one_repair' },
          { id }
        )
      );
      return repair;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Delete(':id')
  deleteRepair(@Param('id', ParseIntPipe) id: number){
    return this.repairsClient.send(
      { cmd: 'remove_repair' },
      { id }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }

  @Patch(':id')
  updateRepair(@Param('id', ParseIntPipe) id: number, @Body() updateRepairDto: UpdateRepairDto){
    return this.repairsClient.send(
      { cmd: 'update_repair' },
      { id, ...updateRepairDto }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }
}