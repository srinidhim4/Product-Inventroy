export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

export interface ProductDto {
  name: string;
  category: string;
  price: number;
  quantity: number;
}
