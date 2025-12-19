import { Controller, Post, Get, Delete, Patch, Body, Inject, Query, ParseIntPipe, Param } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';
import { PRODUCT_SERVICE } from 'src/config'; // Asegúrate de usar tu token de inyección correcto
import { CreatePruebaDto } from './dto/create-prueba.dto';
import { UpdatePruebaDto } from './dto/update-prueba.dto';

@Controller('pruebas')
export class PruebasController {
  constructor(
    @Inject(PRODUCT_SERVICE) private readonly client: ClientProxy
  ) {}

  @Post()
  createPrueba(@Body() createPruebaDto: CreatePruebaDto) {
    return this.client.send(
      { cmd: 'create_prueba' },
      createPruebaDto
    );
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.client.send(
      { cmd: 'find_all_pruebas' },
      paginationDto
    );
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    try {
      const prueba = await firstValueFrom(
        this.client.send(
          { cmd: 'find_one_prueba' },
          { id }
        )
      );
      return prueba;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Delete(':id')
  deletePrueba(@Param('id', ParseIntPipe) id: number) {
    return this.client.send(
      { cmd: 'remove_prueba' },
      { id }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }

  @Patch(':id')
  updatePrueba(@Param('id', ParseIntPipe) id: number, @Body() updatePruebaDto: UpdatePruebaDto) {
    return this.client.send(
      { cmd: 'update_prueba' },
      { id, ...updatePruebaDto }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }
}