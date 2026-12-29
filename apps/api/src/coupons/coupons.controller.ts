import { Controller, Post, Body } from '@nestjs/common';
import { CouponsService } from './coupons.service';

@Controller('coupons')
export class CouponsController {
  constructor(private readonly service: CouponsService) {}

  @Post('validate')
  validate(@Body() body: { code: string; cartTotal: number }) {
    return this.service.validate(body);
  }
}
