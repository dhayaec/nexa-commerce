import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Orders cancel (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let token: string;
  let otherToken: string;
  let orderId: string;
  let variantId: string;
  let stockBefore: number;
  const email = `cancel-${Date.now()}@test.local`;
  const otherEmail = `other-${Date.now()}@test.local`;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    prisma = app.get(PrismaService);
    await app.init();

    // Fresh user to own an order
    const register = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email, password: 'password123', name: 'Cancel Test' })
      .expect(201);
    token = register.body.token;

    const otherRegister = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: otherEmail, password: 'password123', name: 'Other User' })
      .expect(201);
    otherToken = otherRegister.body.token;

    // Seeded product with a known variant and stock
    const product = await prisma.product.findUnique({
      where: { slug: 'probook-x14' },
      include: { variants: true },
    });
    expect(product).not.toBeNull();
    variantId = product!.variants[0].id;
    stockBefore = product!.variants[0].stock;

    // Add to cart and checkout
    await request(app.getHttpServer())
      .post('/cart/items')
      .set('Authorization', `Bearer ${token}`)
      .send({ productId: product!.id, variantId, quantity: 2 })
      .expect(201);

    const checkout = await request(app.getHttpServer())
      .post('/orders/checkout')
      .set('Authorization', `Bearer ${token}`)
      .expect(201);
    orderId = checkout.body.id;
    expect(checkout.body.status).toBe('PENDING');
  });

  afterAll(async () => {
    await prisma.$disconnect();
    await app.close();
  });

  it('cancels a PENDING order and returns it to CANCELLED', async () => {
    const res = await request(app.getHttpServer())
      .patch(`/orders/${orderId}/cancel`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(res.body.status).toBe('CANCELLED');
  });

  it('restocks the cancelled order variants', async () => {
    const variant = await prisma.productVariant.findUnique({
      where: { id: variantId },
    });
    // checkout decremented by 2 (12 -> 10); cancel restores it to the pre-checkout value
    expect(variant!.stock).toBe(stockBefore);
  });

  it('rejects cancelling an already CANCELLED order', async () => {
    await request(app.getHttpServer())
      .patch(`/orders/${orderId}/cancel`)
      .set('Authorization', `Bearer ${token}`)
      .expect(400);
  });

  it("rejects cancelling another user's order", async () => {
    const otherRegister = await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        email: `other2-${Date.now()}@test.local`,
        password: 'password123',
      })
      .expect(201);
    const otherToken2 = otherRegister.body.token;

    // Create a second order for the original user
    const product = await prisma.product.findUnique({
      where: { slug: 'mechtype-pro' },
      include: { variants: true },
    });
    await request(app.getHttpServer())
      .post('/cart/items')
      .set('Authorization', `Bearer ${token}`)
      .send({
        productId: product!.id,
        variantId: product!.variants[0].id,
        quantity: 1,
      })
      .expect(201);
    const second = await request(app.getHttpServer())
      .post('/orders/checkout')
      .set('Authorization', `Bearer ${token}`)
      .expect(201);

    await request(app.getHttpServer())
      .patch(`/orders/${second.body.id}/cancel`)
      .set('Authorization', `Bearer ${otherToken2}`)
      .expect(404);

    // Cleanup: restore that order's stock by cancelling it as owner
    await request(app.getHttpServer())
      .patch(`/orders/${second.body.id}/cancel`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
  });

  it('returns 401 when unauthenticated', async () => {
    await request(app.getHttpServer())
      .patch(`/orders/${orderId}/cancel`)
      .expect(401);
  });
});
