import { Book } from '../../book/models/book.model';
import { ShippingAddress } from './shipping-address.model';

export interface OrderItem {
  id?: number;
  bookId: number;
  orderId?: number;
  book?: Book;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  userId: number;
  orderNumber: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  createdAt: Date;
  updatedAt: Date;
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED'
}

export interface CreateOrderRequest {
  shippingAddressId: number;
  paymentMethod: string;
}

export interface UpdateOrderStatusRequest {
  status: OrderStatus;
}
