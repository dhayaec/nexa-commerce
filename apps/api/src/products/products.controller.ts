import {
  Controller,
  Get,
  Query,
  Param,
  ParseUUIDPipe,
  BadRequestException,
  Post,
  Put,
  Delete,
  Body,
  UseGuards,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { AdminGuard } from '../auth/guards/admin.guard';
import type {
  CreateProductInput,
  UpdateProductInput,
} from './products.service';

type SortBy = 'price' | 'rating' | 'name' | 'createdAt';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(
    @Query('search') search?: string,
    @Query('categoryId') categoryId?: string,
    @Query('minPrice') minPrice?: number,
    @Query('maxPrice') maxPrice?: number,
    @Query('sortBy') sortBy?: string,
    @Query('sortOrder') sortOrder?: string,
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
  ) {
    const validSortBy: SortBy[] = ['price', 'rating', 'name', 'createdAt'];
    const resolvedSortBy = validSortBy.includes(sortBy as SortBy)
      ? (sortBy as SortBy)
      : 'createdAt';
    const resolvedSortOrder =
      sortOrder === 'asc' || sortOrder === 'desc' ? sortOrder : 'desc';
    const resolvedPage = page ? Number(page) : 1;
    const resolvedPageSize = pageSize ? Number(pageSize) : 20;

    if (
      Number.isNaN(resolvedPage) ||
      Number.isNaN(resolvedPageSize) ||
      resolvedPage < 1 ||
      resolvedPageSize < 1
    ) {
      throw new BadRequestException('Invalid pagination parameters');
    }

    return this.productsService.findAll({
      search,
      categoryId,
      minPrice,
      maxPrice,
      sortBy: resolvedSortBy,
      sortOrder: resolvedSortOrder,
      page: resolvedPage,
      pageSize: resolvedPageSize,
    });
  }

  @Get(':id')
  async findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.productsService.findOne(id);
  }

  @Get('slug/:slug')
  async findBySlug(@Param('slug') slug: string) {
    return this.productsService.findBySlug(slug);
  }

  @Post()
  @UseGuards(AdminGuard)
  async create(@Body() body: CreateProductInput) {
    return this.productsService.create(body);
  }

  @Put(':id')
  @UseGuards(AdminGuard)
  async update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() body: UpdateProductInput,
  ) {
    return this.productsService.update(id, body);
  }

  @Delete(':id')
  @UseGuards(AdminGuard)
  async remove(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.productsService.remove(id);
  }
}
