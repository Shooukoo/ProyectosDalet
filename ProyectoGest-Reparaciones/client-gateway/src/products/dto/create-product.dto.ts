import { IsString, IsNotEmpty, IsNumber, IsInt, Min, IsOptional } from 'class-validator';
import { Type } from 'class-transformer'; // <--- IMPORTANTE

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  sku: string;

  @IsNumber()
  @Min(0)
  @Type(() => Number) // <--- Convierte "200" a 200
  purchasePrice: number;

  @IsNumber()
  @Min(0)
  @Type(() => Number) // <--- Convierte "400" a 400
  salePrice: number;

  @IsInt()
  @Min(0)
  @Type(() => Number) // <--- Convierte "10" a 10
  stock: number;

  @IsInt()
  @Min(0)
  @IsOptional()
  @Type(() => Number) // <--- También aquí por si acaso
  minStockLevel?: number;
}