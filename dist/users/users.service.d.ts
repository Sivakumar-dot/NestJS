export type User = {
    id: number;
    username: string;
    password: string;
};
export declare class UsersService {
    private readonly users;
    findByUsername(username: string): Promise<User | undefined>;
}
