import { PartialType } from '@nestjs/mapped-types';
import { CreatePruebaDto } from './create-prueba.dto';
import { IsNumber, IsPositive } from 'class-validator';

export class UpdatePruebaDto extends PartialType(CreatePruebaDto) {
  @IsNumber()
  @IsPositive()
  id: number;
}
