import { Controller, Get, Param, Post } from '@nestjs/common';
import { InvoiceService } from './invoice.service';

@Controller('invoice')
export class InvoiceController {
    constructor(private invservice: InvoiceService) { }

    @Get(':cartid')
    createinvoice(@Param('cartid') cartid: number) {
        return this.invservice.generateInvoice(cartid);
    }
}
