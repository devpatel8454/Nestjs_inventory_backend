import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, ManyToMany, JoinTable } from 'typeorm';
import { Category } from '../categories/category.entity';
import { cart } from 'src/cart/cart.entity';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('decimal')
  price: number;

  // @ManyToOne(() => Category, category => category.products, { eager: true })
  // category: Category;

  //many categories 
  @ManyToMany(() => Category, Category => Category.products)
  @JoinTable()
  categories: Category[];

  @ManyToOne(() => cart, cart => cart.items)
  cart: cart
}
