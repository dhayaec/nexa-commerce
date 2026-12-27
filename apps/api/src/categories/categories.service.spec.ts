import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { PrismaService } from '../prisma/prisma.service';

describe('CategoriesService', () => {
  let service: CategoriesService;
  const prisma = {
    category: { findMany: jest.fn(), findUnique: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CategoriesService, { provide: PrismaService, useValue: prisma }],
    }).compile();
    service = module.get<CategoriesService>(CategoriesService);
    jest.clearAllMocks();
  });

  it('should be defined', () => expect(service).toBeDefined());

  it('findAll returns categories', async () => {
    prisma.category.findMany.mockResolvedValue([{ id: '1', name: 'Cat' }]);
    const res = await service.findAll();
    expect(res).toHaveLength(1);
  });

  it('findOne throws NotFoundException when missing', async () => {
    prisma.category.findUnique.mockResolvedValue(null);
    await expect(service.findOne('x')).rejects.toThrow(NotFoundException);
  });

  it('findOne returns category', async () => {
    prisma.category.findUnique.mockResolvedValue({ id: '1' });
    const res = await service.findOne('1');
    expect(res.id).toBe('1');
  });
});