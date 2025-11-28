import { Module } from '@nestjs/common';
import { InvoiceService } from './invoice.service';
import { InvoiceController } from './invoice.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { invoice } from 'src/cart/invoice.entity';
import { cart } from 'src/cart/cart.entity';

@Module({
  imports: [TypeOrmModule.forFeature([invoice, cart])],
  providers: [InvoiceService],
  controllers: [InvoiceController]
})
export class InvoiceModule { }
