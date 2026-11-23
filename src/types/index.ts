export type PetSpecies = 
  | 'cat' 
  | 'dog' 
  | 'rabbit' 
  | 'monkey' 
  | 'Cat' 
  | 'Dog' 
  | 'Rabbit' 
  | 'Monkey' 
  | string;

export interface Pet {
  id: string;
  ownerId?: string;
  name: string;
  species: PetSpecies;
  breed: string;
  age: string;
  weightKg: number;
  temperament: 'Sangat Ramah' | 'Pemalu / Takut' | 'Sensitif / Agresif' | 'Enerjik';
  allergies?: string;
  notes?: string;
  avatarUrl: string;
}

export interface GroomingPackage {
  id: string;
  name: string;
  subtitle: string;
  tag: string;
  price: number;
  durationMinutes: number;
  description: string;
  inclusions: string[];
  speciesAllowed: PetSpecies[];
  accentColor: 'pink' | 'matcha' | 'berry' | 'butter';
  popular?: boolean;
}

export interface TimeSlot {
  id: string;
  time: string; // "09:00", "10:00", etc.
  quota: number; // max slots
  booked: number; // already booked
  isLockedByMe?: boolean;
  lockedExpiresAt?: number; // timestamp
}

export type GroomingStatus = 'QUEUE' | 'IN_PROGRESS' | 'READY_FOR_PICKUP' | 'COMPLETED' | 'CANCELLED';

export interface GroomingStep {
  id: string;
  title: string;
  description: string;
  timestamp?: string;
  done: boolean;
  inProgress?: boolean;
}

export type PaymentMethodType = 'qris' | 'va' | 'dana' | 'gopay' | 'shopeepay' | 'credit_card';

export interface PaymentDetails {
  method: PaymentMethodType;
  methodLabel: string;
  transactionId?: string;
  vaNumber?: string;
  vaBank?: 'BCA' | 'Mandiri' | 'BNI' | 'BRI';
  ewalletNumber?: string;
  cardLast4?: string;
  paidAt?: string;
}

export interface Booking {
  id: string;
  customerId?: string;
  customerName?: string;
  customerPhone?: string;
  bookingCode: string;
  petId: string;
  petName: string;
  petSpecies: PetSpecies;
  petBreed: string;
  petAvatar: string;
  specialNotes?: string;
  packageId: string;
  packageName: string;
  packagePrice: number;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "10:00"
  status: GroomingStatus;
  paymentStatus: 'UNPAID' | 'VERIFIED' | 'REFUNDED';
  paymentMethod?: PaymentMethodType;
  paymentDetails?: PaymentDetails;
  groomerName: string;
  groomerNotes?: string;
  steps: GroomingStep[];
  createdAt: string;
  qrisCodeUrl?: string;
  paymentProofUploaded?: boolean;
  rescheduledAt?: string;
  cancelledAt?: string;
  cancelReason?: string;
  refundAmount?: number;
  refundMethod?: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Pakan' | 'Snack & Vitamin' | 'Aksesoris & Mainan' | 'Shampo & Care';
  price: number;
  stock: number;
  rating: number;
  soldCount: number;
  imageUrl: string;
  description: string;
  isBestSeller?: boolean;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface StoreOrder {
  id: string;
  orderCode: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  pickupType: 'PICKUP_WITH_GROOMING' | 'STORE_TAKEOUT' | 'HOME_DELIVERY';
  customerName: string;
  customerPhone: string;
  deliveryAddress?: string;
  paymentMethod: 'QRIS' | 'TRANSFER' | 'CASH';
  paymentStatus: 'PAID' | 'PENDING';
  createdAt: string;
}

export type AppRole = 'CUSTOMER' | 'GROOMER' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: AppRole;
  avatarUrl?: string;
  stationName?: string;
}

