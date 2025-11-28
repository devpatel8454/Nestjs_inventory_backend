import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { cart } from './cart.entity';
import { Repository } from 'typeorm';
import { cartitem } from './cartitem.entity';
import { Product } from 'src/products/product.entity';
import { addtocart } from './Dto/add_to_cart.dto';

@Injectable()
export class CartService {
    constructor(
        @InjectRepository(cart) private cartrepo: Repository<cart>,
        @InjectRepository(cartitem) private cartitemrepo: Repository<cartitem>,
        @InjectRepository(Product) private productrepo: Repository<Product>
    ) { }

    async createcart() {
        const cart = this.cartrepo.create();
        return this.cartrepo.save(cart);
    }

    async addtocart(cartid: number, dto: addtocart) {
        const cart = await this.cartrepo.findOne({ where: { id: cartid }, relations: ['items', 'items.product'] })

        if (!cart) {
            throw new Error("cart not found")
        }

        const product = await this.productrepo.findOne({ where: { id: dto.productid } });

        if (!product) {
            throw new Error("product not found")
        }

        const existingitem = cart.items.find(i => i.product.id === product.id);

        if (existingitem) {
            existingitem.quantity += dto.quantity;
            return this.cartitemrepo.save(existingitem);
        }

        const newitem = this.cartitemrepo.create({
            cart,
            product,
            quantity: dto.quantity,
        });

        return this.cartitemrepo.save(newitem);
    }

    async getcart(cartid: number) {
        return this.cartrepo.findOne({
            where: { id: cartid },
            relations: ['items', 'items.product']
        });
    }

    async removeItemFromCart(cartId: number, productId: number) {
        // Ensure cart exists for clear error messages
        const existingCart = await this.cartrepo.findOne({ where: { id: cartId } });
        if (!existingCart) {
            throw new NotFoundException('Cart not found');
        }

        // Locate the cartitem id via joins to avoid any relation-loading/type issues
        const raw = await this.cartitemrepo
            .createQueryBuilder('ci')
            .innerJoin('ci.cart', 'c')
            .innerJoin('ci.product', 'p')
            .where('c.id = :cartId', { cartId })
            .andWhere('p.id = :productId', { productId })
            .select('ci.id', 'id')
            .getRawOne<{ id: number }>();

        if (!raw?.id) {
            throw new NotFoundException('Item not found in cart');
        }

        await this.cartitemrepo.delete(raw.id);

        // Return updated cart
        return this.getcart(cartId);
    }
    
}
