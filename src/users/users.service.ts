import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly repo: Repository<User>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.repo.findOne({ where: { email } });
  }

  async findById(id: number): Promise<User | null> {
    return this.repo.findOne({ where: { id } });
  }

  async create(name: string, email: string, plainPassword: string): Promise<User> {
    const exists = await this.findByEmail(email);
    if (exists) {
      throw new ConflictException('Email already in use');
    }
    const saltRounds = 10;
    const password = await bcrypt.hash(plainPassword, saltRounds);

    const user = this.repo.create({ name, email, password });
    // need to use save with select: false password, so we set password explicitly
    return this.repo.save(user);
  }

  async validateCredentials(email: string, password: string): Promise<User | null> {
    const user = await this.repo
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email })
      .getOne();

    if (!user) return null;

    const match = await bcrypt.compare(password, user.password);
    if (!match) return null;

    // remove password field before returning
    delete (user as any).password;
    return user;
  }
}
