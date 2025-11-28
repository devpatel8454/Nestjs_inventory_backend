import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Order } from './order.entity';
import { OrderItem } from './order-item.entity';
import { Product } from '../products/product.entity';
import { UsersService } from '../users/users.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private readonly orderRepo: Repository<Order>,
    @InjectRepository(OrderItem) private readonly itemRepo: Repository<OrderItem>,
    @InjectRepository(Product) private readonly productRepo: Repository<Product>,
    private readonly usersService: UsersService,
  ) {}

  async create(userId: number, dto: CreateOrderDto) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    const productIds = dto.items.map((i) => i.productId);
    const products = await this.productRepo.find({ where: { id: In(productIds) } });
    const map = new Map(products.map((p) => [p.id, p]));

    // Validate all products exist
    for (const input of dto.items) {
      if (!map.get(input.productId)) {
        throw new NotFoundException(`Product ${input.productId} not found`);
      }
    }

    const items: OrderItem[] = [];
    let total = 0;

    for (const input of dto.items) {
      const product = map.get(input.productId)!;
      // Ensure numeric price (TypeORM decimal might be string)
      const unitPrice = Number(product.price);
      const quantity = input.quantity;
      const item = this.itemRepo.create({ product, quantity, unitPrice });
      items.push(item);
      total += unitPrice * quantity;
    }

    const order = this.orderRepo.create({ user, items, total });
    return this.orderRepo.save(order);
  }

  async listUserOrders(userId: number) {
    return this.orderRepo.find({ where: { user: { id: userId } }, order: { id: 'DESC' } });
  }
}
