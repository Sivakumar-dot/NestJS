import { Injectable } from '@nestjs/common';

export type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
};

@Injectable()
export class ProductsService {
  private readonly products: Product[] = [
    {
      id: 1,
      name: 'Engine Oil',
      price: 500,
      category: 'Engine',
    },
    {
      id: 2,
      name: 'Brake Pads',
      price: 300,
      category: 'Brake',
    },
  ];

  async findAll(): Promise<Product[]> {
    return this.products;
  }
}
