import {
  UserRole,
  PropertyStatus,
  PropertyPurpose,
  BookingStatus,
  ChatMessageType,
  PaymentStatus,
  PaymentType,
  NotificationType
} from './enums';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  profileImage?: string;
  isVerified: boolean;
  createdAt: Date | string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  address: string;
  latitude: number;
  longitude: number;
  type: string; // e.g. Apartment, House, Condo
  purpose: PropertyPurpose;
  category?: string | null;
  city?: string | null;
  area?: string | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  areaSize?: number | null;
  featured?: boolean;
  readyForPossession?: boolean;
  amenities: string[];
  images: string[];
  videos: string[];
  tourUrl?: string | null;
  ownerId?: string | null;
  owner?: User | null;
  agentId?: string | null;
  agent?: User | null;
  status: PropertyStatus;
  createdAt: Date | string;
}

export interface Booking {
  id: string;
  propertyId: string;
  userId: string;
  agentId?: string | null;
  date: string; // ISO date string (YYYY-MM-DD)
  time: string; // e.g. "14:00"
  status: BookingStatus;
  createdAt: Date | string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  message: string;
  type: ChatMessageType;
  createdAt: Date | string;
}

export interface Conversation {
  id: string;
  participants: User[];
  lastMessage?: ChatMessage;
  updatedAt: Date | string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  link?: string | null;
  read: boolean;
  createdAt: Date | string;
}

export interface NotificationPreferences {
  pushEnabled: boolean;
  emailBooking: boolean;
  emailChat: boolean;
  emailListing: boolean;
  emailPrice: boolean;
  emailOffer: boolean;
  emailNews: boolean;
}

export interface Review {
  id: string;
  userId: string;
  targetId: string; // property or agent ID
  rating: number; // 1 to 5
  comment: string;
  createdAt: Date | string;
}

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  type: PaymentType;
  status: PaymentStatus;
  createdAt: Date | string;
}
