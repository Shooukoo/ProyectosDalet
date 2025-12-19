import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module';
import { UsersModule } from './users/users.module';
import { ClientsModule } from './clients/clients.module';
import { DevicesModule } from './devices/devices.module';
import { ServicesModule } from './services/services.module';
import { RepairsModule } from './repairs/repairs.module';
import { InvoicesModule } from './invoices/invoices.module';

@Module({
  imports: [ProductsModule, UsersModule, ClientsModule, DevicesModule, ServicesModule, RepairsModule, InvoicesModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
