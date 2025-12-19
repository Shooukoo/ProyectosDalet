import { PartialType } from '@nestjs/mapped-types';
import { CreateServiceDto } from './create-service.dto';
import { IsNumber, IsPositive } from 'class-validator';

export class UpdateServiceDto extends PartialType(CreateServiceDto) {
    @IsNumber()
    @IsPositive()
    id: number;
}
