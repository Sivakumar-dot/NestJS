import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
export type AuthUser = {
    id: number;
    username: string;
    password: string;
};
export declare class UsersService {
    private readonly authUsers;
    private readonly users;
    private nextId;
    findAll(): User[];
    create(dto: CreateUserDto): User;
    update(id: number, dto: UpdateUserDto): User;
    remove(id: number): void;
    findByUsername(username: string): Promise<AuthUser | undefined>;
    private findById;
    private ensureEmailUnique;
}
