import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

describe('AuthService', () => {
  let service: AuthService;
  const usersService = {
    findByEmail: jest.fn(),
    create: jest.fn(),
  };
  const jwtService = { sign: jest.fn().mockReturnValue('token') };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersService },
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile();
    service = module.get<AuthService>(AuthService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('registers a new user', async () => {
    usersService.findByEmail.mockResolvedValue(null);
    usersService.create.mockResolvedValue({ id: '1', email: 'a@b.com', name: null, role: 'CUSTOMER', createdAt: new Date(), updatedAt: new Date(), passwordHash: 'h' });
    const res = await service.register({ email: 'a@b.com', password: 'pw' });
    expect(res.token).toBe('token');
    expect(res.user.email).toBe('a@b.com');
  });

  it('throws on duplicate email', async () => {
    usersService.findByEmail.mockResolvedValue({ id: '1' });
    await expect(service.register({ email: 'a@b.com', password: 'pw' })).rejects.toThrow();
  });

  it('logs in valid user', async () => {
    const bcrypt = require('bcryptjs');
    jest.spyOn(bcrypt, 'compare').mockResolvedValue(true);
    usersService.findByEmail.mockResolvedValue({ id: '1', email: 'a@b.com', name: null, role: 'CUSTOMER', passwordHash: 'h', createdAt: new Date(), updatedAt: new Date() });
    const res = await service.login({ email: 'a@b.com', password: 'pw' });
    expect(res.token).toBe('token');
  });

  it('throws on invalid credentials', async () => {
    usersService.findByEmail.mockResolvedValue(null);
    await expect(service.login({ email: 'a@b.com', password: 'pw' })).rejects.toThrow();
  });
});
