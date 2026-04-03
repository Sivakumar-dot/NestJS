"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
let UsersService = class UsersService {
    authUsers = [
        {
            id: 1,
            username: 'admin',
            password: 'Computer@123',
        },
    ];
    users = [];
    nextId = 1;
    findAll() {
        return this.users;
    }
    create(dto) {
        this.ensureEmailUnique(dto.email);
        const user = {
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
    update(id, dto) {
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
    remove(id) {
        const index = this.users.findIndex((item) => item.id === id);
        if (index === -1) {
            throw new common_1.NotFoundException('User not found');
        }
        this.users.splice(index, 1);
    }
    async findByUsername(username) {
        return this.authUsers.find((user) => user.username === username);
    }
    findById(id) {
        const user = this.users.find((item) => item.id === id);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        return user;
    }
    ensureEmailUnique(email, ignoreId) {
        const normalizedEmail = email.trim().toLowerCase();
        const exists = this.users.some((user) => user.email.trim().toLowerCase() === normalizedEmail &&
            user.id !== ignoreId);
        if (exists) {
            throw new common_1.BadRequestException('Email already exists');
        }
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)()
], UsersService);
//# sourceMappingURL=users.service.js.map