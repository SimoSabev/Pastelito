export type Platform = 'gmail' | 'viber' | 'whatsapp' | 'facebook' | 'phone';
export type CustomerType = 'b2b' | 'b2c';
export type OrderStatus = 'new' | 'in-progress' | 'ready' | 'delivered';

export interface Customer {
  id: string;
  name: string;
  type: CustomerType;
  phone: string;
  email?: string;
  company?: string;
}

export interface Order {
  id: string;
  platform: Platform;
  customer: Customer;
  cakeType: string;
  quantity: number;
  price: number;
  deliveryDate: string;
  deliveryMethod: 'pickup' | 'delivery';
  address?: string;
  status: OrderStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}