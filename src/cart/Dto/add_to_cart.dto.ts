import { IsNumber } from "class-validator";

export class addtocart {
    @IsNumber()
    productid: number;

    @IsNumber()
    quantity: number;
}