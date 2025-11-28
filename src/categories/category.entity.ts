import { Entity, Column, PrimaryGeneratedColumn, OneToMany, ManyToOne, ManyToMany, JoinColumn } from 'typeorm';
import { Product } from '../products/product.entity';

@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  // @OneToMany(() => Product, product => product.category)
  // products: Product[];

  //sub-category : parent category
  @Column({nullable : true})
  parentid : number;

  @ManyToOne(() => Category , Category => Category.children , {nullable : true})
  @JoinColumn({name : 'parentid'})
  parent : Category;

  //sub-category : children category
  @OneToMany(() => Category , Category => Category.parent)
  children : Category[];

  //products : many to many
  @ManyToMany(() => Product , Product => Product.categories)
  products : Product[]; 
}
