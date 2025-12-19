import { PartialType } from '@nestjs/mapped-types';
import { CreateRepairDto } from './create-repair.dto';
import { IsNumber, IsPositive } from 'class-validator';

export class UpdateRepairDto extends PartialType(CreateRepairDto) {
    @IsNumber()
    @IsPositive()
    id: number;
}
