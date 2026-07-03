export enum UserRole {
  ADMIN = 'ADMIN',
  AGENT = 'AGENT',
  OWNER = 'OWNER',
  BUYER = 'BUYER',
  TENANT = 'TENANT'
}

export enum PropertyStatus {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  LIVE = 'LIVE',
  REJECTED = 'REJECTED',
  AVAILABLE = 'AVAILABLE',
  SOLD = 'SOLD',
  RENTED = 'RENTED',
  FEATURED = 'FEATURED'
}

export enum PropertyPurpose {
  SALE = 'SALE',
  RENT = 'RENT'
}

export enum BookingStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED'
}

export enum ChatMessageType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  PDF = 'PDF',
  VOICE = 'VOICE'
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export enum PaymentType {
  BOOKING = 'BOOKING',
  DEPOSIT = 'DEPOSIT',
  MEMBERSHIP = 'MEMBERSHIP'
}

export enum NotificationType {
  BOOKING = 'BOOKING',
  CHAT = 'CHAT',
  LISTING = 'LISTING',
  PRICE = 'PRICE',
  OFFER = 'OFFER',
  NEWS = 'NEWS',
  SYSTEM = 'SYSTEM'
}
