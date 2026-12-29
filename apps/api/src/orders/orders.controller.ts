import {
  Controller,
  Post,
  Get,
  Patch,
  Param,
  ParseUUIDPipe,
  UseGuards,
  Request,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { AuthGuard } from '../auth/guards/auth.guard';

interface RequestUser {
  user: { sub: string };
}

@Controller('orders')
@UseGuards(AuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post('checkout')
  checkout(@Request() req: RequestUser) {
    return this.ordersService.checkout({ userId: req.user.sub });
  }

  @Get()
  findMyOrders(@Request() req: RequestUser) {
    return this.ordersService.findMyOrders(req.user.sub);
  }

  @Get(':id')
  async findOne(
    @Request() req: RequestUser,
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.ordersService.findOne(id, req.user.sub);
  }

  @Patch(':id/cancel')
  async cancel(
    @Request() req: RequestUser,
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.ordersService.cancel(id, req.user.sub);
  }
}
