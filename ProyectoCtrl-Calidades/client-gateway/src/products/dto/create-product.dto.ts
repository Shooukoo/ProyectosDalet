import { IsString, IsEnum, IsDateString } from 'class-validator';

export enum QualityStatus {
  PASSED = 'PASSED',
  FAILED = 'FAILED',
}

export class CreateProductDto {
  @IsString()
  name: string;

  @IsDateString()
  checkedAt: string;

  @IsEnum(QualityStatus, { message: 'Status must be PASSED or FAILED' })
  status: QualityStatus;
}
