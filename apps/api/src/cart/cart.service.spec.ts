import { Test, TestingModule } from '@nestjs/testing';
import { CartService } from './cart.service';
import { PrismaService } from '../prisma/prisma.service';

describe('CartService', () => {
  let service: CartService;
  const prisma: any = {
    cart: { findUnique: jest.fn(), create: jest.fn() },
    product: { findUnique: jest.fn() },
    productVariant: { findUnique: jest.fn() },
    cartItem: { findFirst: jest.fn(), create: jest.fn(), update: jest.fn(), delete: jest.fn(), deleteMany: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CartService, { provide: PrismaService, useValue: prisma }],
    }).compile();
    service = module.get<CartService>(CartService);
    jest.clearAllMocks();
  });

  it('should be defined', () => expect(service).toBeDefined());

  it('getOrCreateCart creates when missing', async () => {
    prisma.cart.findUnique.mockResolvedValue(null);
    prisma.cart.create.mockResolvedValue({ id: 'c1', userId: 'u1', items: [] });
    const cart = await service.getOrCreateCart('u1');
    expect(cart.id).toBe('c1');
    expect(prisma.cart.create).toHaveBeenCalled();
  });

  it('getCart returns existing cart', async () => {
    prisma.cart.findUnique.mockResolvedValue({ id: 'c1', userId: 'u1', items: [] });
    const cart = await service.getCart('u1');
    expect(cart.id).toBe('c1');
  });

  it('addItem throws when product not found', async () => {
    prisma.product.findUnique.mockResolvedValue(null);
    await expect(service.addItem({ userId: 'u1', productId: 'p1', quantity: 1 })).rejects.toThrow();
  });

  it('addItem throws when variant required', async () => {
    prisma.product.findUnique.mockResolvedValue({ id: 'p1', isActive: true, variants: [{ id: 'v1' }] });
    await expect(service.addItem({ userId: 'u1', productId: 'p1', quantity: 1 })).rejects.toThrow();
  });
});
