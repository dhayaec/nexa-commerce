import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { PasswordResetService } from './password-reset.service';

@Controller('auth')
export class PasswordResetController {
  constructor(private readonly service: PasswordResetService) {}

  @HttpCode(HttpStatus.OK)
  @Post('forgot-password')
  async forgot(@Body() body: { email: string }) {
    return this.service.request(body.email);
  }

  @HttpCode(HttpStatus.OK)
  @Post('reset-password')
  async reset(@Body() body: { token: string; newPassword: string }) {
    return this.service.reset(body.token, body.newPassword);
  }
}
