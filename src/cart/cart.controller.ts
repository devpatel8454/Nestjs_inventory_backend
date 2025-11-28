import { Body, Controller, Delete, Get, Param, Post, ParseIntPipe } from '@nestjs/common';
import { CartService } from './cart.service';
import { addtocart } from './Dto/add_to_cart.dto';


@Controller('cart')
export class CartController {
    constructor(private cartService : CartService){}

    @Post()
    createcart(){
        return this.cartService.createcart();
    }

    @Post(':id/items')
    addtocart(@Param('id') id : number , @Body() dto : addtocart){
        return this.cartService.addtocart(id , dto);
    }

    @Get(':id')
    getcart(@Param('id') id : number){
        return this.cartService.getcart(id);
    }

    @Delete(':id/items/:productId')
    removeItemFromCart(
        @Param('id', ParseIntPipe) cartId: number,
        @Param('productId', ParseIntPipe) productId: number
    ) {
        return this.cartService.removeItemFromCart(cartId, productId);
    }
}
