import { Module } from '@nestjs/common';
import { PruebasModule } from './pruebas/pruebas.module';

@Module({
  imports: [PruebasModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
