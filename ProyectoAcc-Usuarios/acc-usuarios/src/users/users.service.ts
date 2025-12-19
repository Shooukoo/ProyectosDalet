/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  HttpStatus,
  Injectable,
  Logger,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { RpcException } from '@nestjs/microservices';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginationDto } from 'src/common';

@Injectable()
export class UsersService extends PrismaClient implements OnModuleInit {
  private readonly logger = new Logger('UsersService');

  async onModuleInit() {
    await this.$connect();
    this.logger.log('Connected to database');
  }

  create(createUserDto: CreateUserDto) {
    return this.user.create({
      data: createUserDto,
    });
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, page = 1 } = paginationDto;
    const totalRegistrys = await this.user.count({
      where: { available: true },
    });
    const lastPage = Math.ceil(totalRegistrys / limit);

    return {
      data: await this.user.findMany({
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
    const user = await this.user.findFirst({
      where: { id, available: true },
    });
    if (!user) {
      throw new RpcException({
        message: `User with id ${id} not found`,
        status: HttpStatus.BAD_REQUEST
      });
    }
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const { id: __, ...data } = updateUserDto;
    
    // Verifica que exista antes de actualizar
    await this.findOne(id);
    
    return this.user.update({
      where: { id },
      data: data,
    });
  }

  async remove(id: number) {
    // Verifica que exista
    await this.findOne(id);
    
    const user = await this.user.update({
      where: { id },
      data: {
        available: false,
      },
    });

    return user;
  }
}