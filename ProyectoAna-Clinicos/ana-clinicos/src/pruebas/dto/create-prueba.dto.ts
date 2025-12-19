import { IsString, IsEnum, IsDateString, IsOptional } from 'class-validator';

export enum TestResult {
  POSITIVE = 'POSITIVE',
  NEGATIVE = 'NEGATIVE',
  INCONCLUSIVE = 'INCONCLUSIVE',
}

export class CreatePruebaDto {
  @IsString()
  patientName: string;

  @IsString()
  testType: string;

  @IsDateString()
  testDate: string;

  @IsEnum(TestResult, {
    message: 'Result must be POSITIVE, NEGATIVE or INCONCLUSIVE',
  })
  result: TestResult;

  @IsOptional()
  @IsString()
  notes?: string;
}
