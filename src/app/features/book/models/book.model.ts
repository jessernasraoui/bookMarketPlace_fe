import { Category } from '../../../shared/models/shared.model';
import { User } from '../../user/models/user-profile.model';
import { OrderItem } from '../../order/models/order.model';
import { AbstractEntity } from '../../../shared/models/shared.model';

export interface Book extends AbstractEntity {
  title: string;
  author: string; 
  price: number; 
  description?: string;
  imageUrl: string; 
  category: Category;  
  orderItem: OrderItem[];
  seller: User; 
  deleted: false;
  quantity: number;
}