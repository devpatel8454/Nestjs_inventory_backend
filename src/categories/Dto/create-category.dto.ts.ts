import { IsNotEmpty, IsNumber, isNumber, IsOptional } from "class-validator";

export class createCategoriesDto {

    @IsNotEmpty()
    name : string;

    @IsOptional()
    @IsNumber()
    parentid ?: number;
}