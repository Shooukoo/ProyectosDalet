/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  HttpStatus,
  Injectable,
  Logger,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { PaginationDto } from 'src/common';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class ServicesService extends PrismaClient implements OnModuleInit {
  private readonly logger = new Logger('ServicesService');

  async onModuleInit() {
    await this.$connect();
    this.logger.log('Connected to database');
  }

  create(createServiceDto: CreateServiceDto) {
    return this.service.create({
      data: createServiceDto,
    });
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, page = 1 } = paginationDto;
    const totalRegistrys = await this.service.count({
      where: { available: true },
    });
    const lastPage = Math.ceil(totalRegistrys / limit);

    return {
      data: await this.service.findMany({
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
    const service = await this.service.findFirst({
      where: { id, available: true },
    });
    if (!service) {
      throw new RpcException({
        message: `Service with id ${id} not found`,
        status: HttpStatus.BAD_REQUEST
      });
    }
    return service;
  }

  async update(id: number, updateServiceDto: UpdateServiceDto) {
    const { id: __, ...data } = updateServiceDto;
    await this.findOne(id);
    return this.service.update({
      where: { id },
      data: data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    const service = await this.service.update({
      where: { id },
      data: {
        available: false,
      },
    });
    return service;
  }
}