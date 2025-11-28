import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriesModule } from './categories/categories.module';
import { ProductsModule } from './products/products.module';
import { CartModule } from './cart/cart.module';
import { InvoiceModule } from './invoice/invoice.module';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: 'postgres',
            host: 'localhost',
            port: 5432,
            username: 'postgres',
            password: 'riya8454',
            database: 'test2',
            autoLoadEntities: true,
            synchronize: true,
        }),
        ProductsModule,
        CategoriesModule,
        CartModule,
        InvoiceModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
