import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateOrderDto } from './dto/create-order.dto';

@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Req() req: any, @Body() dto: CreateOrderDto) {
    const userId = req.user.userId;
    return this.ordersService.create(userId, dto);
  }

  @Get()
  myOrders(@Req() req: any) {
    const userId = req.user.userId;
    return this.ordersService.listUserOrders(userId);
  }
}
