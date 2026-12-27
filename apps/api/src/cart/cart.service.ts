import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export type AddToCartInput = {
  userId: string;
  productId: string;
  variantId?: string;
  quantity?: number;
};

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async getOrCreateCart(userId: string) {
    let cart = await this.prisma.cart.findUnique({ where: { userId } });
    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { userId },
        include: { items: { include: { product: true, variant: true } } },
      });
    }
    return cart;
  }

  async getCart(userId: string) {
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: { items: { include: { product: true, variant: true } } },
    });
    if (!cart) throw new NotFoundException('Cart not found');
    return cart;
  }

  async addItem(data: AddToCartInput) {
    const { userId, productId, variantId, quantity = 1 } = data;

    const product = await this.prisma.product.findUnique({
      where: { id: productId },
      include: { variants: true },
    });
    if (!product || !product.isActive)
      throw new NotFoundException('Product not found');

    if (variantId) {
      const variant = await this.prisma.productVariant.findUnique({
        where: { id: variantId },
      });
      if (!variant || variant.productId !== productId)
        throw new NotFoundException('Variant not found');
      if (variant.stock < quantity)
        throw new BadRequestException('Insufficient stock');
    } else if (product.variants && product.variants.length > 0) {
      throw new BadRequestException('Product requires a variant selection');
    }

    const cart = await this.getOrCreateCart(userId);

    const existing = await this.prisma.cartItem.findFirst({
      where: { cartId: cart.id, productId, variantId },
    });

    if (existing) {
      const newQty = existing.quantity + quantity;
      if (variantId) {
        const variant = await this.prisma.productVariant.findUnique({
          where: { id: variantId },
        });
        if (variant!.stock < newQty)
          throw new BadRequestException('Insufficient stock');
      }
      return this.prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: newQty },
        include: { product: true, variant: true },
      });
    }

    return this.prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId,
        variantId,
        quantity,
      },
      include: { product: true, variant: true },
    });
  }

  async removeItem(userId: string, itemId: string) {
    const cart = await this.prisma.cart.findUnique({ where: { userId } });
    if (!cart) throw new NotFoundException('Cart not found');

    return this.prisma.cartItem.delete({
      where: { id: itemId, cartId: cart.id },
    });
  }

  async clearCart(userId: string) {
    const cart = await this.prisma.cart.findUnique({ where: { userId } });
    if (!cart) throw new NotFoundException('Cart not found');

    return this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
  }
}
