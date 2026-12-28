import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { Prisma } from '@generated/prisma';
type ProductWhereInput = Prisma.ProductWhereInput;
type ProductOrderByWithRelationInput = Prisma.ProductOrderByWithRelationInput;

export type CreateProductInput = {
  name: string;
  slug?: string;
  description: string;
  price: number;
  currency?: string;
  image: string;
  categoryId: string;
  rating?: number;
  isActive?: boolean;
};

export type UpdateProductInput = {
  name?: string;
  slug?: string;
  description?: string;
  price?: number;
  currency?: string;
  image?: string;
  categoryId?: string;
  rating?: number;
  isActive?: boolean;
};

export type ProductFilter = {
  search?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'price' | 'rating' | 'name' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
};

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll(filter: ProductFilter = {}) {
    const {
      search,
      categoryId,
      minPrice,
      maxPrice,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      pageSize = 20,
    } = filter;

    const where: ProductWhereInput = {
      isActive: true,
      ...(categoryId ? { categoryId } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: 'insensitive' } },
              { description: { contains: search, mode: 'insensitive' } },
            ],
          }
        : {}),
      ...(minPrice !== undefined || maxPrice !== undefined
        ? {
            price: {
              ...(minPrice !== undefined ? { gte: minPrice } : {}),
              ...(maxPrice !== undefined ? { lte: maxPrice } : {}),
            },
          }
        : {}),
    };

    const orderBy: ProductOrderByWithRelationInput = { [sortBy]: sortOrder };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.product.findMany({
        where,
        include: { category: true, variants: true },
        orderBy,
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      this.prisma.product.count({ where }),
    ]);

    return { items, total, page, pageSize };
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: { category: true, variants: true },
    });
    if (!product) throw new NotFoundException(`Product #${id} not found`);
    return product;
  }

  async findBySlug(slug: string) {
    const product = await this.prisma.product.findUnique({
      where: { slug },
      include: { category: true, variants: true },
    });
    if (!product) throw new NotFoundException(`Product ${slug} not found`);
    return product;
  }

  async create(data: CreateProductInput) {
    if (!data.name) {
      throw new BadRequestException('Product name is required');
    }
    const baseSlug = (data.slug ?? data.name)
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');
    let slug = baseSlug;
    let counter = 1;
    while (true) {
      const existing = await this.prisma.product.findUnique({
        where: { slug },
      });
      if (!existing) break;
      slug = `${baseSlug}-${counter++}`;
    }
    return this.prisma.product.create({
      data: {
        name: data.name,
        slug,
        description: data.description,
        price: data.price,
        currency: data.currency ?? 'INR',
        image: data.image,
        categoryId: data.categoryId,
        rating: data.rating ?? 0,
        isActive: data.isActive ?? true,
      },
      include: { category: true },
    });
  }

  async update(id: string, data: UpdateProductInput) {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundException(`Product #${id} not found`);
    if (data.slug && data.slug !== product.slug) {
      const existing = await this.prisma.product.findUnique({
        where: { slug: data.slug },
      });
      if (existing) throw new ConflictException('Slug already in use');
    }
    return this.prisma.product.update({
      where: { id },
      data,
      include: { category: true },
    });
  }

  async remove(id: string) {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundException(`Product #${id} not found`);
    return this.prisma.product.delete({ where: { id } });
  }
}
