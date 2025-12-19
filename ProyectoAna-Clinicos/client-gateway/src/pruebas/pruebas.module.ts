import { Module } from '@nestjs/common';
import { PruebasController } from './pruebas.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PRODUCT_SERVICE } from 'src/config';
import { options } from 'joi';

@Module({
  controllers: [PruebasController],
  imports:[ClientsModule.register([{
    name:PRODUCT_SERVICE,
    transport:Transport.TCP,
    options: {
      host: 'localhost',
      port: 3006,
    }
  }],)]
})
export class PruebasModule {}