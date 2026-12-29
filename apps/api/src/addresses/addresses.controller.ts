import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AddressesService, type CreateAddressInput } from './addresses.service';
import { AuthGuard } from '../auth/guards/auth.guard';

interface RequestUser {
  user: { sub: string };
}

@Controller('addresses')
@UseGuards(AuthGuard)
export class AddressesController {
  constructor(private readonly service: AddressesService) {}

  @Get()
  list(@Request() req: RequestUser) {
    return this.service.list(req.user.sub);
  }

  @Post()
  create(@Request() req: RequestUser, @Body() body: CreateAddressInput) {
    return this.service.create(req.user.sub, body);
  }

  @Patch(':id')
  update(
    @Request() req: RequestUser,
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() body: Partial<CreateAddressInput>,
  ) {
    return this.service.update(req.user.sub, id, body);
  }

  @Delete(':id')
  remove(
    @Request() req: RequestUser,
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.service.remove(req.user.sub, id);
  }
}
