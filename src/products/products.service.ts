// products.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Product } from './product.entity';
import { Category } from '../categories/category.entity';
import { CreateProductDto } from './Dto/create-product.dto';


@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
    @InjectRepository(Category)
    private categoryRepo: Repository<Category>,
  ) {}

  async create(dto: CreateProductDto) {
    const categories = await this.categoryRepo.find({
      where: { id: In(dto.categoryIds) },
    });

    if (categories.length === 0)
      throw new NotFoundException('No valid categories found');

    const product = this.productRepo.create({
      title: dto.title,
      price: dto.price,
      categories,
    });

    return this.productRepo.save(product);
  }

  findAll() {
    return this.productRepo.find({ relations: ['categories'] });
  }

  findOne(id: number) {
    return this.productRepo.findOne({
      where: { id },
      relations: ['categories'],
    });
  }
}
