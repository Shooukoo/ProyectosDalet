import { IsOptional, IsString } from 'class-validator';

export class CreateUserDto {
  @IsString()
  name: string;

  @IsString()
  entryTime: string;

  @IsString()
  @IsOptional()
  exitTime?: string;
}
