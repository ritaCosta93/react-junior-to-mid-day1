type Product = {
  id: number;
  name: string;
  category: 'Tech' | 'Food' | 'Clothing';
  price: number;
  stock: number;
};

export const initialProducts: Product[] = [
  { id: 1, name: 'Laptop', category: 'Tech', price: 1200, stock: 5 },
  { id: 2, name: 'T-Shirt', category: 'Clothing', price: 20, stock: 50 },
  { id: 3, name: 'Phone', category: 'Tech', price: 900, stock: 10 },
  { id: 4, name: 'Bread', category: 'Food', price: 2, stock: 100 },
  { id: 5, name: 'Shoes', category: 'Clothing', price: 60, stock: 15 },
  { id: 6, name: 'Cheese', category: 'Food', price: 5, stock: 30 },
  { id: 7, name: 'Tablet', category: 'Tech', price: 500, stock: 8 },
  { id: 8, name: 'Jacket', category: 'Clothing', price: 120, stock: 12 },
];
