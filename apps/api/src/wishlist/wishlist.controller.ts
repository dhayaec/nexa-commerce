import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
  UseGuards,
  Request,
} from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import { AuthGuard } from '../auth/guards/auth.guard';

type RequestWithUser = Request & { user: { id: string; role: string } };

@Controller('wishlist')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @UseGuards(AuthGuard)
  @Post()
  addToWishlist(
    @Request() req: RequestWithUser,
    @Body() body: { productId: string },
  ) {
    return this.wishlistService.addToWishlist({
      userId: req.user.id,
      productId: body.productId,
    });
  }

  @UseGuards(AuthGuard)
  @Get()
  getWishlist(@Request() req: RequestWithUser) {
    return this.wishlistService.getWishlist(req.user.id);
  }

  @UseGuards(AuthGuard)
  @Delete(':productId')
  removeFromWishlist(
    @Request() req: RequestWithUser,
    @Param('productId', new ParseUUIDPipe()) productId: string,
  ) {
    return this.wishlistService.removeFromWishlist(req.user.id, productId);
  }
}
