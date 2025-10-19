import { Role } from '../../../shared/models/shared.model';

export interface UserProfile {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth: Date;
  avatar: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Legacy interface for backward compatibility
export interface User {
  fullName: string; 
  email: string; 
  password: string; 
  phone?: string; 
  role: Role; 
  books?: any[]; // Will be replaced with proper Book type
  orders?: any[]; // Will be replaced with proper Order type
}

export interface UpdateProfileRequest {
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth: Date;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface UserPreferences {
  id: number;
  userId: number;
  emailNotifications: boolean;
  smsNotifications: boolean;
  newsletter: boolean;
  language: string;
  currency: string;
  timezone: string;
}
