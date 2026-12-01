export type Role = 'buyer' | 'seller' | 'admin'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  avatar: string
  university?: string
  department?: string
  bio?: string
  skills?: string[]
  verified?: boolean
  joinedAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  icon: string
  serviceCount: number
}

export interface Seller {
  id: string
  name: string
  avatar: string
  university: string
  department: string
  skills: string[]
  rating: number
  reviewsCount: number
  completedOrders: number
  responseTime: string
  level: string
  verified: boolean
  bio: string
  portfolio: string[]
}

export type ServiceStatus = 'approved' | 'pending' | 'rejected'

export interface Service {
  id: string
  title: string
  description: string
  category: string
  categorySlug: string
  price: number
  deliveryDays: number
  revisions: number
  image: string
  sellerId: string
  sellerName: string
  sellerAvatar: string
  rating: number
  reviewsCount: number
  ordersCount: number
  featured: boolean
  status: ServiceStatus
  createdAt: string
}

export type OrderStatus =
  | 'Pending Payment'
  | 'Payment Confirmed'
  | 'Order Accepted'
  | 'In Progress'
  | 'Work Submitted'
  | 'Revision Requested'
  | 'Completed'
  | 'Cancelled'
  | 'Disputed'
  | 'Refunded'

export interface OrderEvent {
  at: string
  label: string
  by: string
}

export interface Order {
  id: string
  ref: string
  serviceId: string
  serviceTitle: string
  serviceImage: string
  buyerId: string
  buyerName: string
  sellerId: string
  sellerName: string
  amount: number
  commission: number
  sellerEarnings: number
  status: OrderStatus
  requirements: string
  deliveryDays: number
  createdAt: string
  history: OrderEvent[]
}

export interface Review {
  id: string
  serviceId: string
  serviceTitle: string
  buyerName: string
  buyerAvatar: string
  rating: number
  comment: string
  createdAt: string
}

export interface Withdrawal {
  id: string
  sellerId: string
  sellerName: string
  amount: number
  method: 'bKash' | 'Nagad' | 'Bank Transfer'
  account: string
  status: 'Pending' | 'Approved' | 'Paid' | 'Rejected'
  createdAt: string
}

export interface Conversation {
  id: string
  withName: string
  withAvatar: string
  orderRef?: string
  lastMessage: string
  lastAt: string
  unread: number
  messages: { from: 'me' | 'them'; text: string; at: string }[]
}

export interface PlatformSettings {
  commissionRate: number
  featuredPrice: number
  featuredDurationDays: number
  premiumPrice: number
  currency: string
}
