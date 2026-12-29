import { BadRequestException, NotFoundException } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { PrismaService } from '../prisma/prisma.service';
import { CartService } from '../cart/cart.service';

jest.mock('../prisma/prisma.service', () => ({
  PrismaService: class {},
}));

jest.mock('../cart/cart.service', () => ({
  CartService: class {},
}));

const ORDER_ID = '11111111-1111-4111-8111-111111111111';
const OTHER_USER_ID = '22222222-2222-4222-8222-222222222222';

function makeOrder(overrides: Partial<Record<string, unknown>> = {}) {
  return {
    id: ORDER_ID,
    userId: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    status: 'PENDING',
    total: 1000,
    items: [
      { id: 'item-1', productId: 'p1', variantId: 'v1', quantity: 2 },
      { id: 'item-2', productId: 'p2', variantId: null, quantity: 1 },
    ],
    ...overrides,
  };
}

function setup(order: ReturnType<typeof makeOrder> | null) {
  const findUnique = jest.fn<
    Promise<ReturnType<typeof makeOrder> | null>,
    [any]
  >();
  const variantUpdate = jest.fn<Promise<unknown>, [any]>();
  const tx = {
    order: { update: jest.fn<Promise<unknown>, [any]>() },
    productVariant: { update: variantUpdate },
  };
  const prisma = {
    order: { findUnique },
    productVariant: { update: variantUpdate },
    $transaction: jest.fn(async (fn: (t: typeof tx) => Promise<unknown>) =>
      fn(tx),
    ),
  };
  findUnique.mockResolvedValue(order);
  const ordersService = new OrdersService(
    prisma as unknown as PrismaService,
    {} as CartService,
  );
  return { ordersService, tx, variantUpdate };
}

describe('OrdersService.cancel', () => {
  const OWN_USER_ID = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';

  it('marks the order CANCELLED and restocks variants', async () => {
    const { ordersService, tx, variantUpdate } = setup(makeOrder());

    await expect(
      ordersService.cancel(ORDER_ID, OWN_USER_ID),
    ).resolves.toBeDefined();

    expect(tx.order.update).toHaveBeenCalledWith({
      where: { id: ORDER_ID },
      data: { status: 'CANCELLED' },
    });
    expect(variantUpdate).toHaveBeenCalledTimes(1);
    expect(variantUpdate).toHaveBeenCalledWith({
      where: { id: 'v1' },
      data: { stock: { increment: 2 } },
    });
  });

  it('does not restock items without a variant', async () => {
    const { variantUpdate, ordersService } = setup(makeOrder());

    await ordersService.cancel(ORDER_ID, OWN_USER_ID);

    expect(variantUpdate).toHaveBeenCalledTimes(1);
    expect(variantUpdate).toHaveBeenCalledWith({
      where: { id: 'v1' },
      data: { stock: { increment: 2 } },
    });
  });

  it('throws NotFoundException for a missing order', async () => {
    const { ordersService } = setup(null);

    await expect(
      ordersService.cancel(ORDER_ID, OWN_USER_ID),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it("throws NotFoundException for someone else's order", async () => {
    const { ordersService, tx } = setup(makeOrder());

    await expect(
      ordersService.cancel(ORDER_ID, OTHER_USER_ID),
    ).rejects.toBeInstanceOf(NotFoundException);

    expect(tx.order.update).not.toHaveBeenCalled();
  });

  it('rejects cancellation of an order that is not PENDING/CONFIRMED', async () => {
    const { ordersService, tx } = setup(makeOrder({ status: 'SHIPPED' }));

    await expect(
      ordersService.cancel(ORDER_ID, OWN_USER_ID),
    ).rejects.toBeInstanceOf(BadRequestException);

    expect(tx.order.update).not.toHaveBeenCalled();
  });
});
