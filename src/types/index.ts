// Хэрэглэгчийн төрөл
export interface User {
  id: string;
  email: string;
  displayName: string;
  role: 'customer' | 'admin';
}

// Бүргерийн орц
export interface Ingredient {
  id: string;
  name: string;
  price: number;
  category: 'bread' | 'meat' | 'cheese' | 'vegetable' | 'sauce';
  image?: string;
}

// Бүргерийн рецепт
export interface Burger {
  id: string;
  name: string;
  ingredients: string[]; // ingredient ID-ууд
  totalPrice: number;
  image?: string;
}

// Захиалгын төлөв
export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered';

// Захиалга
export interface Order {
  id: string;
  userId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  burgers: {
    burger: Burger;
    quantity: number;
  }[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
  notes?: string;
}

// Сагсны item
export interface CartItem {
  burger: Burger;
  quantity: number;
}
