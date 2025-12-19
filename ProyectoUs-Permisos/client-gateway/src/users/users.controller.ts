import { Controller, Post, Get, Delete, Patch, Body, Inject, Query, ParseIntPipe, Param } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';
import { USER_SERVICE } from 'src/config'; 
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(
    @Inject(USER_SERVICE) private readonly client: ClientProxy
  ) {}

  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.client.send(
      { cmd: 'create_user' },
      createUserDto
    );
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.client.send(
      { cmd: 'find_all_users' },
      paginationDto
    );
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    try {
      const user = await firstValueFrom(
        this.client.send(
          { cmd: 'find_one_user' },
          { id }
        )
      );
      return user;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Delete(':id')
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.client.send(
      { cmd: 'remove_user' },
      { id }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }

  @Patch(':id')
  updateUser(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
    return this.client.send(
      { cmd: 'update_user' },
      { id, ...updateUserDto }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }
}