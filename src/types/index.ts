export type Language = 'en' | 'bn';

export interface Category {
  id: string;
  name: string;
  name_bn?: string;
  slug: string;
  icon?: string;
  image?: string;
  sort_order?: number;
  is_featured?: boolean;
  is_popular?: boolean;
}

export interface Product {
  id: string;
  name: string;
  name_bn?: string;
  brand?: string;
  category: string;
  price: number;
  regular_price?: number;
  stock: number;
  sku?: string;
  rating: number;
  reviews_count: number;
  image: string;
  images?: string[];
  description?: string;
  description_bn?: string;
  features?: string[];
  specifications?: Record<string, string>;
  sizes?: string[];
  colors?: string[];
  tags?: string[];
  delivery_info?: string;
  return_policy?: string;
  warranty?: string;
  is_featured?: boolean;
  is_flash_sale?: boolean;
  is_new_arrival?: boolean;
  is_best_seller?: boolean;
  created_date?: string;
  updated_date?: string;
}

export interface CartItem {
  id: string;
  product_id: string;
  name: string;
  name_bn?: string;
  price: number;
  regular_price?: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
  stock: number;
}

export interface OrderItem {
  product_id: string;
  name: string;
  name_bn?: string;
  price: number;
  quantity: number;
  image: string;
  size?: string;
  color?: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'returned';

export type PaymentMethod = 'cod' | 'bkash' | 'nagad' | 'rocket' | 'card';

export interface Order {
  id: string;
  tracking_id: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  address: string;
  district: string;
  upazila?: string;
  area?: string;
  postal_code?: string;
  delivery_method: 'home' | 'express' | 'free';
  payment_method: PaymentMethod;
  transaction_id?: string;
  payment_status: 'paid' | 'unpaid' | 'pending';
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  delivery_charge: number;
  discount: number;
  coupon_code?: string;
  total: number;
  estimated_delivery?: string;
  created_date: string;
  updated_date?: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed' | 'free_delivery';
  value: number;
  min_order?: number;
  max_discount?: number;
  expiry?: string;
  description?: string;
  active: boolean;
}

export interface Review {
  id: string;
  product_id: string;
  author: string;
  rating: number;
  comment: string;
  verified_purchase?: boolean;
  helpful_count?: number;
  created_date: string;
}

export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  address: string;
  district: string;
  upazila?: string;
  area?: string;
  postal_code?: string;
  is_default?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  isSignedIn: boolean;
  addresses: Address[];
}
