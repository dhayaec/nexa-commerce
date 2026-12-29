import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export type ValidateCouponInput = {
  code: string;
  cartTotal: number;
};

@Injectable()
export class CouponsService {
  constructor(private prisma: PrismaService) {}

  async validate(data: ValidateCouponInput) {
    const coupon = await this.prisma.coupon.findUnique({
      where: { code: data.code },
    });

    if (!coupon || !coupon.isActive) {
      throw new NotFoundException('Invalid coupon code');
    }

    if (coupon.expiresAt && coupon.expiresAt < new Date()) {
      throw new BadRequestException('Coupon has expired');
    }

    if (coupon.maxUses !== null && coupon.usedCount >= coupon.maxUses) {
      throw new BadRequestException('Coupon usage limit reached');
    }

    if (
      coupon.minOrderAmount &&
      data.cartTotal < Number(coupon.minOrderAmount)
    ) {
      throw new BadRequestException(
        `Minimum order amount of ${coupon.minOrderAmount} required`,
      );
    }

    let discount = 0;
    if (coupon.discountType === 'PERCENTAGE') {
      discount = data.cartTotal * (Number(coupon.discountValue) / 100);
    } else {
      discount = Number(coupon.discountValue);
    }

    if (discount > data.cartTotal) {
      discount = data.cartTotal;
    }

    return {
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: Number(coupon.discountValue),
      discount,
    };
  }

  async incrementUsage(code: string) {
    await this.prisma.coupon.update({
      where: { code },
      data: { usedCount: { increment: 1 } },
    });
  }
}
