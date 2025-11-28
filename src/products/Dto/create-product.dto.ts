import { IsNotEmpty, IsNumber, IsArray } from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty()
  title: string;

  @IsNumber()
  price: number;

  @IsArray()
  categoryIds: number[];  
}
