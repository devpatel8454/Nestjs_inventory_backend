import { Product } from "src/products/product.entity";
import { Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { cartitem } from "./cartitem.entity";

@Entity()
export class cart {
    @PrimaryGeneratedColumn()
    id: number;

    @OneToMany(() => cartitem, item => item.cart)
    items: cartitem[]
}