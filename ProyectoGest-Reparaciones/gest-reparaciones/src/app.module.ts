import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { ServicesModule } from './services/services.module';
import { ClientsModule } from './clients/clients.module';
import { DevicesModule } from './devices/devices.module';
import { RepairsModule } from './repairs/repairs.module';
import { InvoicesModule } from './invoices/invoices.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [UsersModule, ServicesModule, ClientsModule, DevicesModule, RepairsModule, InvoicesModule, ProductsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
