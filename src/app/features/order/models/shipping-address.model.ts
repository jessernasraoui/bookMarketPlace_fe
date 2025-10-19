export interface ShippingAddress {
  id: number;
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
}

// Legacy interface for backward compatibility
export interface LegacyShippingAddress {
  id: number;
  postalCode: string;
  city: string;
  country: string;
  street: string;
  orders?: any[]; // Will be replaced with proper Order type
}
