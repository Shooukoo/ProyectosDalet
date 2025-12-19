/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Injectable,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreatePruebaDto } from './dto/create-prueba.dto';
import { UpdatePruebaDto } from './dto/update-prueba.dto';
import { PaginationDto } from 'src/common';

@Injectable()
export class PruebasService extends PrismaClient implements OnModuleInit {
  private readonly logger = new Logger('PruebasService');

  async onModuleInit() {
    await this.$connect();
    this.logger.log('Connected to database');
  }

  create(createPruebaDto: CreatePruebaDto) {
    return this.prueba.create({
      data: createPruebaDto,
    });
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, page = 1 } = paginationDto;
    const totalRegistrys = await this.prueba.count({
      where: { available: true },
    });

    const lastPage = Math.ceil(totalRegistrys / limit);

    return {
      data: await this.prueba.findMany({
        skip: (page - 1) * limit,
        take: limit,
        where: { available: true },
      }),
      meta: {
        total: totalRegistrys,
        page,
        lastPage,
        registry: `Registros restantes: ${Math.max(totalRegistrys - page * limit, 0)}`,
      },
    };
  }

  async findOne(id: number) {
    const prueba = await this.prueba.findFirst({
      where: { id, available: true },
    });
    if (!prueba) {
      throw new NotFoundException(`Prueba with id ${id} not found`);
    }
    return prueba;
  }

  async update(id: number, updatePruebaDto: UpdatePruebaDto) {
    const { id: __, ...data } = updatePruebaDto;
    await this.findOne(id);
    return this.prueba.update({
      where: { id },
      data: data,
    });
  }

  async remove(id: number) {
    // Verifica que exista
    await this.findOne(id);
    // Soft delete
    const prueba = await this.prueba.update({
      where: { id },
      data: {
        available: false,
      },
    });

    return prueba;
  }
}
