import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { USER_SERVICE } from 'src/config';
import { options } from 'joi';

@Module({
  controllers: [UsersController],
  imports:[ClientsModule.register([{
    name: USER_SERVICE,
    transport:Transport.TCP,
    options: {
      host: 'localhost',
      port: 3004,
    }
  }],)]
})
export class UsersModule {}