import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
  UseGuards,
  Request,
} from '@nestjs/common';
import { CartService } from './cart.service';
import type { AddToCartInput } from './cart.service';
import { AuthGuard } from '../auth/guards/auth.guard';

interface RequestUser {
  user: { sub: string };
}

@Controller('cart')
@UseGuards(AuthGuard)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  getCart(@Request() req: RequestUser) {
    return this.cartService.getCart(req.user.sub);
  }

  @Post('items')
  addItem(@Request() req: RequestUser, @Body() data: AddToCartInput) {
    return this.cartService.addItem({ ...data, userId: req.user.sub });
  }

  @Delete('items/:itemId')
  removeItem(
    @Request() req: RequestUser,
    @Param('itemId', new ParseUUIDPipe()) itemId: string,
  ) {
    return this.cartService.removeItem(req.user.sub, itemId);
  }

  @Delete()
  clearCart(@Request() req: RequestUser) {
    return this.cartService.clearCart(req.user.sub);
  }
}
