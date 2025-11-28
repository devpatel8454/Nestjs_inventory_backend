import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { identity } from 'rxjs';
import { cart } from 'src/cart/cart.entity';
import { invoice } from 'src/cart/invoice.entity';
import { Repository } from 'typeorm';

@Injectable()
export class InvoiceService {
    constructor(
        @InjectRepository(invoice) private invrepo: Repository<invoice>,
        @InjectRepository(cart) private cartrepo: Repository<cart>
    ) { }

    async generateInvoice(cartid: number) {
        const cart = await this.cartrepo.findOne({
            where: { id: cartid },
            relations: ['items', 'items.product']
        });

        if (!cart) {
            throw new Error("cart not found")
        }

        const total = cart.items.reduce((sum, item) =>
            sum + Number(item.product.price) * item.quantity, 0);

        const invoice = this.invrepo.create({
            cartid,
            totalamount: total,
            items: cart.items.map(i => ({
                productid: i.product.id,
                quantity: i.quantity,
                price: i.product.price,
            })),
        });
        return this.invrepo.save(invoice);
    }
}
