import { Book } from '../../book/models/book.model';

export interface CartItem {
  id: number;
  book: Book;
  quantity: number;
  price: number;
  addedAt: Date;
}

export interface Cart {
  id: number;
  userId: number;
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  createdAt: Date;
  updatedAt: Date;
}

// Legacy interface for backward compatibility
export interface LegacyCart {
  id: string;
  title: string;
  unitPrice: number; 
  quantity: number;
  totalPrice: number; 
  books: Book;
}

export interface AddToCartRequest {
  bookId: number;
  quantity: number;
}

export interface UpdateCartItemRequest {
  cartItemId: number;
  quantity: number;
}
