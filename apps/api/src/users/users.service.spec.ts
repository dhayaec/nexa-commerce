import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException } from '@nestjs/common';
import { UsersService } from './users.service';
import { PrismaService } from '../prisma/prisma.service';

describe('UsersService', () => {
  let service: UsersService;
  const prisma = {
    user: { findUnique: jest.fn(), create: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService, { provide: PrismaService, useValue: prisma }],
    }).compile();
    service = module.get<UsersService>(UsersService);
    jest.clearAllMocks();
  });

  it('should be defined', () => expect(service).toBeDefined());

  it('create throws ConflictException on duplicate email', async () => {
    prisma.user.findUnique.mockResolvedValue({ id: '1' });
    await expect(service.create({ email: 'a@b.com', password: 'pw' })).rejects.toThrow(ConflictException);
  });

  it('create creates user', async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    prisma.user.create.mockResolvedValue({ id: '1', email: 'a@b.com' });
    const res = await service.create({ email: 'a@b.com', password: 'pw' });
    expect(res.email).toBe('a@b.com');
  });

  it('findByEmail returns user', async () => {
    prisma.user.findUnique.mockResolvedValue({ id: '1' });
    const res = await service.findByEmail('a@b.com');
    expect(res.id).toBe('1');
  });

  it('findById returns user', async () => {
    prisma.user.findUnique.mockResolvedValue({ id: '1' });
    const res = await service.findById('1');
    expect(res.id).toBe('1');
  });
});