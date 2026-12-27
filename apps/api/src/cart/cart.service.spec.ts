import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { CartService } from './cart.service';
import { PrismaService } from '../prisma/prisma.service';

describe('CartService', () => {
  let service: CartService;
  const prisma: any = {
    cart: { findUnique: jest.fn(), create: jest.fn() },
    product: { findUnique: jest.fn() },
    productVariant: { findUnique: jest.fn() },
    cartItem: { findFirst: jest.fn(), update: jest.fn(), create: jest.fn(), delete: jest.fn(), deleteMany: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CartService, { provide: PrismaService, useValue: prisma }],
    }).compile();
    service = module.get<CartService>(CartService);
    jest.clearAllMocks();
  });

  it('should be defined', () => expect(service).toBeDefined());

  it('getOrCreateCart returns existing cart', async () => {
    prisma.cart.findUnique.mockResolvedValue({ id: 'c1', items: [] });
    const res = await service.getOrCreateCart('u1');
    expect(res.id).toBe('c1');
  });

  it('getOrCreateCart creates cart when missing', async () => {
    prisma.cart.findUnique.mockResolvedValue(null);
    prisma.cart.create.mockResolvedValue({ id: 'c2', items: [] });
    const res = await service.getOrCreateCart('u1');
    expect(res.id).toBe('c2');
  });

  it('addItem throws NotFoundException for missing product', async () => {
    prisma.product.findUnique.mockResolvedValue(null);
    await expect(service.addItem({ userId: 'u1', productId: 'p1' })).rejects.toThrow(NotFoundException);
  });

  it('addItem throws NotFoundException for missing variant', async () => {
    prisma.product.findUnique.mockResolvedValue({ id: 'p1', isActive: true, variants: [] });
    prisma.productVariant.findUnique.mockResolvedValue(null);
    await expect(service.addItem({ userId: 'u1', productId: 'p1', variantId: 'v1' })).rejects.toThrow(NotFoundException);
  });

  it('addItem throws BadRequestException for insufficient stock', async () => {
    prisma.product.findUnique.mockResolvedValue({ id: 'p1', isActive: true, variants: [] });
    prisma.productVariant.findUnique.mockResolvedValue({ id: 'v1', productId: 'p1', stock: 0 });
    await expect(service.addItem({ userId: 'u1', productId: 'p1', variantId: 'v1', quantity: 2 })).rejects.toThrow(BadRequestException);
  });

  it('addItem throws BadRequestException when variant required', async () => {
    prisma.product.findUnique.mockResolvedValue({ id: 'p1', isActive: true, variants: [{ id: 'v1' }] });
    await expect(service.addItem({ userId: 'u1', productId: 'p1' })).rejects.toThrow(BadRequestException);
  });

  it('removeItem throws NotFoundException when cart missing', async () => {
    prisma.cart.findUnique.mockResolvedValue(null);
    await expect(service.removeItem('u1', 'i1')).rejects.toThrow(NotFoundException);
  });

  it('clearCart throws NotFoundException when cart missing', async () => {
    prisma.cart.findUnique.mockResolvedValue(null);
    await expect(service.clearCart('u1')).rejects.toThrow(NotFoundException);
  });
});