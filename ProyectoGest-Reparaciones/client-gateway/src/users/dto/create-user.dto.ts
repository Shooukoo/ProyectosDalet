import { IsString, IsEmail, IsBoolean, IsOptional, MinLength, IsEnum } from 'class-validator';

// Definimos los valores permitidos
export enum UserRole {
  ADMIN = 'ADMIN',
  TECHNICIAN = 'TECHNICIAN',
  RECEPTIONIST = 'RECEPTIONIST',
}

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  name: string;

  // Validación estricta: Solo permite valores del enum UserRole
  @IsEnum(UserRole, { message: 'El rol debe ser ADMIN, TECHNICIAN o RECEPTIONIST' })
  role: UserRole; 

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}