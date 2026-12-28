import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export type CreateCategoryInput = {
  name: string;
  slug?: string;
};

export type UpdateCategoryInput = {
  name?: string;
  slug?: string;
};

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.category.findMany({
      include: { _count: { select: { products: true } } },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    const category = await this.prisma.category.findUnique({
      where: { id },
      include: { products: true },
    });
    if (!category) throw new NotFoundException(`Category #${id} not found`);
    return category;
  }

  async create(data: CreateCategoryInput) {
    if (!data.name) {
      throw new BadRequestException('Category name is required');
    }
    const baseSlug = (data.slug ?? data.name)
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');
    let slug = baseSlug;
    let counter = 1;
    while (true) {
      const existing = await this.prisma.category.findUnique({
        where: { slug },
      });
      if (!existing) break;
      slug = `${baseSlug}-${counter++}`;
    }
    return this.prisma.category.create({
      data: { name: data.name, slug },
      include: { _count: { select: { products: true } } },
    });
  }

  async update(id: string, data: UpdateCategoryInput) {
    const category = await this.prisma.category.findUnique({ where: { id } });
    if (!category) throw new NotFoundException(`Category #${id} not found`);
    if (data.slug && data.slug !== category.slug) {
      const existing = await this.prisma.category.findUnique({
        where: { slug: data.slug },
      });
      if (existing) throw new ConflictException('Slug already in use');
    }
    return this.prisma.category.update({
      where: { id },
      data,
      include: { _count: { select: { products: true } } },
    });
  }

  async remove(id: string) {
    const category = await this.prisma.category.findUnique({
      where: { id },
      include: { _count: { select: { products: true } } },
    });
    if (!category) throw new NotFoundException(`Category #${id} not found`);
    if (category._count.products > 0) {
      throw new BadRequestException(
        'Cannot delete category with existing products',
      );
    }
    return this.prisma.category.delete({ where: { id } });
  }
}
