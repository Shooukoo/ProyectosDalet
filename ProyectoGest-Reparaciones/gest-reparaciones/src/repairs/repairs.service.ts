/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  HttpStatus,
  Injectable,
  Logger,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreateRepairDto } from './dto/create-repair.dto';
import { UpdateRepairDto } from './dto/update-repair.dto';
import { PaginationDto } from 'src/common';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class RepairsService extends PrismaClient implements OnModuleInit {
  private readonly logger = new Logger('RepairsService');

  async onModuleInit() {
    await this.$connect();
    this.logger.log('Connected to database');
  }

  create(createRepairDto: CreateRepairDto) {
    return this.repair.create({
      data: {
        ...createRepairDto,
        status: createRepairDto.status || 'RECEIVED', // Default si viene vacío
      },
    });
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, page = 1 } = paginationDto;
    const totalRegistrys = await this.repair.count({
      where: { available: true },
    });
    const lastPage = Math.ceil(totalRegistrys / limit);

    return {
      data: await this.repair.findMany({
        skip: (page - 1) * limit,
        take: limit,
        where: { available: true },
        // include: { device: true } 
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
    const repair = await this.repair.findFirst({
      where: { id, available: true },
    });
    if (!repair) {
      throw new RpcException({
        message: `Repair with id ${id} not found`,
        status: HttpStatus.BAD_REQUEST
      });
    }
    return repair;
  }

  async update(id: number, updateRepairDto: UpdateRepairDto) {
    const { id: __, ...data } = updateRepairDto;
    await this.findOne(id);
    return this.repair.update({
      where: { id },
      data: data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    const repair = await this.repair.update({
      where: { id },
      data: {
        available: false,
      },
    });
    return repair;
  }
}