export type Product = {
    id: number;
    name: string;
    price: number;
    category: string;
};
export declare class ProductsService {
    private readonly products;
    findAll(): Promise<Product[]>;
}
