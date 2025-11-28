import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
import { createCategoriesDto } from './Dto/create-category.dto.ts';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private repo: Repository<Category>,
  ) {}

  async create(dto : createCategoriesDto) {
    const category = this.repo.create({name : dto.name})

    if (dto.parentid) {
      const parent = await this.repo.findOne({where : {id : dto.parentid}});
      if (!parent) {
        throw new Error("Parent not found");
      }
      category.parent = parent;
    }

    return this.repo.save(category);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id : number) {
    return this.repo.findOne({where : {id} , relations : ['parent' , 'children'] });
  }
}