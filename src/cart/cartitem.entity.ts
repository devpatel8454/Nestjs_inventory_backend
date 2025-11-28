import { Entity, ManyToOne, PrimaryGeneratedColumn, Column } from "typeorm";
import { cart } from "./cart.entity";
import { Product } from "src/products/product.entity";

@Entity()
export class cartitem {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => cart, cart => cart.items)
    cart: cart

    @ManyToOne(() => Product)
    product: Product

    @Column()
    quantity: number
}