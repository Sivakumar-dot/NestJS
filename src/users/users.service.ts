import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

export type AuthUser = {
  id: number;
  username: string;
  password: string;
};

@Injectable()
export class UsersService {
  private readonly authUsers: AuthUser[] = [
    {
      id: 1,
      username: 'admin',
      password: 'Computer@123',
    },
  ];

  private readonly users: User[] = [];
  private nextId = 1;

  findAll(): User[] {
    return this.users;
  }

  create(dto: CreateUserDto): User {
    this.ensureEmailUnique(dto.email);

    const user: User = {
      id: this.nextId++,
      firstName: dto.firstName,
      lastName: dto.lastName,
      email: dto.email,
      mobile: dto.mobile,
      roleId: dto.roleId,
    };

    this.users.push(user);
    return user;
  }

  update(id: number, dto: UpdateUserDto): User {
    const user = this.findById(id);

    if (dto.email && dto.email !== user.email) {
      this.ensureEmailUnique(dto.email, id);
      user.email = dto.email;
    }

    if (dto.firstName !== undefined) {
      user.firstName = dto.firstName;
    }

    if (dto.lastName !== undefined) {
      user.lastName = dto.lastName;
    }

    if (dto.mobile !== undefined) {
      user.mobile = dto.mobile;
    }

    if (dto.roleId !== undefined) {
      user.roleId = dto.roleId;
    }

    return user;
  }

  remove(id: number): void {
    const index = this.users.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException('User not found');
    }

    this.users.splice(index, 1);
  }

  async findByUsername(username: string): Promise<AuthUser | undefined> {
    return this.authUsers.find((user) => user.username === username);
  }

  private findById(id: number): User {
    const user = this.users.find((item) => item.id === id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  private ensureEmailUnique(email: string, ignoreId?: number): void {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = this.users.some(
      (user) =>
        user.email.trim().toLowerCase() === normalizedEmail &&
        user.id !== ignoreId,
    );

    if (exists) {
      throw new BadRequestException('Email already exists');
    }
  }
}
