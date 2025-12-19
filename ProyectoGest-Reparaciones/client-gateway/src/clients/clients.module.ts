import { Module } from '@nestjs/common';
import { ClientsController } from './clients.controller';
import { ClientsModule as NestClientsModule, Transport } from '@nestjs/microservices';
import { PRODUCT_SERVICE } from 'src/config';

@Module({
  controllers: [ClientsController],
  imports: [
    NestClientsModule.register([
      {
        name: PRODUCT_SERVICE,
        transport: Transport.TCP,
        options: {
          host: 'localhost',
          port: 3000, 
        },
      },
    ]),
  ],
})
export class ClientsModule {}