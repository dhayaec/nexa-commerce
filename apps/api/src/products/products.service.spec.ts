import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service';
import { PrismaService } from '../prisma/prisma.service';

describe('ProductsService', () => {
  let service: ProductsService;
  const prisma = {
    $transaction: jest.fn(),
    product: { findUnique: jest.fn(), count: jest.fn(), findMany: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService, { provide: PrismaService, useValue: prisma }],
    }).compile();
    service = module.get<ProductsService>(ProductsService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll returns items/total/page/pageSize', async () => {
    prisma.$transaction.mockResolvedValue([[{ id: '1' }], 1]);
    const res = await service.findAll({ page: 1, pageSize: 20 });
    expect(res.items).toHaveLength(1);
    expect(res.total).toBe(1);
    expect(res.page).toBe(1);
    expect(res.pageSize).toBe(20);
  });

  it('findOne throws NotFoundException when missing', async () => {
    prisma.product.findUnique.mockResolvedValue(null);
    await expect(service.findOne('x')).rejects.toThrow(NotFoundException);
  });

  it('findOne returns product', async () => {
    prisma.product.findUnique.mockResolvedValue({ id: '1' });
    const res = await service.findOne('1');
    expect(res.id).toBe('1');
  });

  it('findBySlug throws NotFoundException when missing', async () => {
    prisma.product.findUnique.mockResolvedValue(null);
    await expect(service.findBySlug('x')).rejects.toThrow(NotFoundException);
  });

  it('findBySlug returns product', async () => {
    prisma.product.findUnique.mockResolvedValue({ slug: 'x' });
    const res = await service.findBySlug('x');
    expect(res.slug).toBe('x');
  });
});