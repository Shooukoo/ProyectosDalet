/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  HttpStatus,
  Injectable,
  Logger,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { PaginationDto } from 'src/common';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class ClientsService extends PrismaClient implements OnModuleInit {
  private readonly logger = new Logger('ClientsService');

  async onModuleInit() {
    await this.$connect();
    this.logger.log('Connected to database');
  }

  create(createClientDto: CreateClientDto) {
    return this.client.create({
      data: createClientDto,
    });
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, page = 1 } = paginationDto;
    const totalRegistrys = await this.client.count({
      where: { available: true },
    });
    const lastPage = Math.ceil(totalRegistrys / limit);

    return {
      data: await this.client.findMany({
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
    const client = await this.client.findFirst({
      where: { id, available: true },
    });
    if (!client) {
      throw new RpcException({
        message: `Client with id ${id} not found`,
        status: HttpStatus.BAD_REQUEST
      });
    }
    return client;
  }

  async update(id: number, updateClientDto: UpdateClientDto) {
    const { id: __, ...data } = updateClientDto;
    await this.findOne(id);
    return this.client.update({
      where: { id },
      data: data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    const client = await this.client.update({
      where: { id },
      data: {
        available: false,
      },
    });
    return client;
  }
}