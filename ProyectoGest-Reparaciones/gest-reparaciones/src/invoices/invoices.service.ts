/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  HttpStatus,
  Injectable,
  Logger,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';
import { PaginationDto } from 'src/common';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class InvoicesService extends PrismaClient implements OnModuleInit {
  private readonly logger = new Logger('InvoicesService');

  async onModuleInit() {
    await this.$connect();
    this.logger.log('Connected to database');
  }

  create(createInvoiceDto: CreateInvoiceDto) {
    return this.invoice.create({
      data: createInvoiceDto,
    });
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, page = 1 } = paginationDto;
    const totalRegistrys = await this.invoice.count({
      where: { available: true },
    });
    const lastPage = Math.ceil(totalRegistrys / limit);

    return {
      data: await this.invoice.findMany({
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
    const invoice = await this.invoice.findFirst({
      where: { id, available: true },
    });
    if (!invoice) {
      throw new RpcException({
        message: `Invoice with id ${id} not found`,
        status: HttpStatus.BAD_REQUEST
      });
    }
    return invoice;
  }

  async update(id: number, updateInvoiceDto: UpdateInvoiceDto) {
    const { id: __, ...data } = updateInvoiceDto;
    await this.findOne(id);
    return this.invoice.update({
      where: { id },
      data: data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    const invoice = await this.invoice.update({
      where: { id },
      data: {
        available: false,
      },
    });
    return invoice;
  }
}