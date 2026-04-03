import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from './entities/role.entity';

@Injectable()
export class RolesService {
  private readonly roles: Role[] = [];
  private nextId = 1;

  findAll(): Role[] {
    return this.roles;
  }

  create(dto: CreateRoleDto): Role {
    this.ensureNameUnique(dto.name);

    const role: Role = {
      id: this.nextId++,
      name: dto.name,
      description: dto.description,
    };

    this.roles.push(role);
    return role;
  }

  update(id: number, dto: UpdateRoleDto): Role {
    const role = this.findById(id);

    if (dto.name && dto.name !== role.name) {
      this.ensureNameUnique(dto.name, id);
      role.name = dto.name;
    }

    if (dto.description !== undefined) {
      role.description = dto.description;
    }

    return role;
  }

  remove(id: number): void {
    const index = this.roles.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException('Role not found');
    }

    this.roles.splice(index, 1);
  }

  private findById(id: number): Role {
    const role = this.roles.find((item) => item.id === id);
    if (!role) {
      throw new NotFoundException('Role not found');
    }
    return role;
  }

  private ensureNameUnique(name: string, ignoreId?: number): void {
    const normalizedName = name.trim().toLowerCase();
    const exists = this.roles.some(
      (role) =>
        role.name.trim().toLowerCase() === normalizedName &&
        role.id !== ignoreId,
    );

    if (exists) {
      throw new BadRequestException('Role name already exists');
    }
  }
}
