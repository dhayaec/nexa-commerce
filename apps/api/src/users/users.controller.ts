import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  ParseUUIDPipe,
  Request,
  UseGuards,
  Patch,
} from '@nestjs/common';
import type { CreateUserInput } from './users.service';
import { UsersService } from './users.service';
import { AuthGuard } from '../auth/guards/auth.guard';

type RequestWithUser = Request & { user: { id: string; role: string } };

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() data: CreateUserInput) {
    return this.usersService.create(data);
  }

  @Get(':id')
  async findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.usersService.findById(id);
  }

  @Patch('change-password')
  @UseGuards(AuthGuard)
  async changePassword(
    @Request() req: RequestWithUser,
    @Body() body: { currentPassword: string; newPassword: string },
  ) {
    return this.usersService.changePassword(
      req.user.id,
      body.currentPassword,
      body.newPassword,
    );
  }
}
