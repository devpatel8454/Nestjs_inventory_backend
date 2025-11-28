import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { cart } from './cart.entity';
import { cartitem } from './cartitem.entity';
import { Product } from 'src/products/product.entity';

@Module({
  imports: [TypeOrmModule.forFeature([cart, cartitem, Product])],
  providers: [CartService],
  controllers: [CartController]
})
export class CartModule { }
