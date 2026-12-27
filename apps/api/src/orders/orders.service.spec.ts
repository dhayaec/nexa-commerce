import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { PrismaService } from '../prisma/prisma.service';
import { CartService } from '../cart/cart.service';

describe('OrdersService', () => {
  let service: OrdersService;
  const prisma: any = {
    cart: { findUnique: jest.fn() },
    $transaction: jest.fn(),
    order: { findMany: jest.fn(), findUnique: jest.fn() },
  };
  const cartService = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OrdersService, { provide: PrismaService, useValue: prisma }, { provide: CartService, useValue: cartService }],
    }).compile();
    service = module.get<OrdersService>(OrdersService);
    jest.clearAllMocks();
  });

  it('should be defined', () => expect(service).toBeDefined());

  it('checkout throws BadRequestException on empty cart', async () => {
    prisma.cart.findUnique.mockResolvedValue({ id: 'c1', items: [] });
    await expect(service.checkout({ userId: 'u1' })).rejects.toThrow(BadRequestException);
  });

  it('checkout throws BadRequestException when no cart', async () => {
    prisma.cart.findUnique.mockResolvedValue(null);
    await expect(service.checkout({ userId: 'u1' })).rejects.toThrow(BadRequestException);
  });

  it('findMyOrders returns orders', async () => {
    prisma.order.findMany.mockResolvedValue([{ id: 'o1' }]);
    const res = await service.findMyOrders('u1');
    expect(res).toHaveLength(1);
  });

  it('findOne throws NotFoundException when missing', async () => {
    prisma.order.findUnique.mockResolvedValue(null);
    await expect(service.findOne('o1', 'u1')).rejects.toThrow(NotFoundException);
  });

  it('findOne throws NotFoundException when user mismatch', async () => {
    prisma.order.findUnique.mockResolvedValue({ id: 'o1', userId: 'other' });
    await expect(service.findOne('o1', 'u1')).rejects.toThrow(NotFoundException);
  });

  it('findOne returns order', async () => {
    prisma.order.findUnique.mockResolvedValue({ id: 'o1', userId: 'u1' });
    const res = await service.findOne('o1', 'u1');
    expect(res.id).toBe('o1');
  });
});