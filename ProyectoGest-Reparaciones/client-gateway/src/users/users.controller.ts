import { Controller, Post, Get, Delete, Patch, Body, Inject, Query, ParseIntPipe, Param } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';
import { PRODUCT_SERVICE } from 'src/config';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(
    @Inject(PRODUCT_SERVICE) private readonly usersClient: ClientProxy
  ){}

  @Post()
  createUser(@Body() createUserDto: CreateUserDto){
    return this.usersClient.send(
      { cmd: 'create_user' },
      createUserDto
    );
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto){
    return this.usersClient.send(
      { cmd: 'find_all_users' }, 
      paginationDto
    );
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number){
    try {
      const user = await firstValueFrom(
        this.usersClient.send(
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
  deleteUser(@Param('id', ParseIntPipe) id: number){
    return this.usersClient.send(
      { cmd: 'remove_user' },
      { id }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }

  @Patch(':id')
  updateUser(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto){
    return this.usersClient.send(
      { cmd: 'update_user' },
      { id, ...updateUserDto }
    ).pipe(
      catchError(error => {
        throw new RpcException(error);
      })
    );
  }
}