/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  HttpStatus,
  Injectable,
  Logger,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';
import { PaginationDto } from 'src/common';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class DevicesService extends PrismaClient implements OnModuleInit {
  private readonly logger = new Logger('DevicesService');

  async onModuleInit() {
    await this.$connect();
    this.logger.log('Connected to database');
  }

  create(createDeviceDto: CreateDeviceDto) {
    return this.device.create({
      data: createDeviceDto,
    });
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, page = 1 } = paginationDto;
    const totalRegistrys = await this.device.count({
      where: { available: true },
    });
    const lastPage = Math.ceil(totalRegistrys / limit);

    return {
      data: await this.device.findMany({
        skip: (page - 1) * limit,
        take: limit,
        where: { available: true },
        // include: { client: true } // Descomenta si quieres ver los datos del cliente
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
    const device = await this.device.findFirst({
      where: { id, available: true },
    });
    if (!device) {
      throw new RpcException({
        message: `Device with id ${id} not found`,
        status: HttpStatus.BAD_REQUEST
      });
    }
    return device;
  }

  async update(id: number, updateDeviceDto: UpdateDeviceDto) {
    const { id: __, ...data } = updateDeviceDto;
    await this.findOne(id);
    return this.device.update({
      where: { id },
      data: data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    const device = await this.device.update({
      where: { id },
      data: {
        available: false,
      },
    });
    return device;
  }
}