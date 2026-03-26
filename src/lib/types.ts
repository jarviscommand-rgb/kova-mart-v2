export type UserStatus = 'PENDING' | 'VERIFIED' | 'ACTIVE' | 'SUSPENDED' | 'BLOCKED'
export type UserRole = 'USER' | 'COOP_STAFF' | 'MANUFACTURER' | 'ADMIN' | 'SUPER_ADMIN'
export type ProductCategory = 'ELECTRONICS' | 'APPLIANCES' | 'KITCHEN' | 'PHONES_TABLETS'
export type PaymentMethod = 'KKS_CREDIT' | 'CASH' | 'BANK_TRANSFER' | 'MIXED'
export type OrderStatus = 'INITIATED' | 'ACCEPTED' | 'PROCESSED' | 'READY_FOR_PICKUP' | 'PICKED_UP' | 'CANCELLED' | 'EXPIRED'
export type CreditStatus = 'ELIGIBLE' | 'APPROVED' | 'SUSPENDED' | 'BLOCKED'
export type CooperativeStatus = 'ACTIVE' | 'SUSPENDED' | 'INACTIVE' | 'PENDING'
export type RepaymentStatus = 'PENDING' | 'PAID' | 'OVERDUE' | 'PARTIAL' | 'CANCELLED'

export interface User {
  id: string
  nik: string
  fullName: string
  phoneNumber: string
  email: string
  address: string
  kksCardNumber: string
  status: UserStatus
  role: UserRole
  isPhoneVerified: boolean
  isIdentityVerified: boolean
  isKksVerified: boolean
  cooperativeId: string | null
  languagePreference: string
  province: string | null
  regency: string | null
  district: string | null
  village: string | null
  createdAt: string
  updatedAt: string
}

export interface Product {
  id: string
  name: string
  nameEn: string | null
  description: string | null
  descriptionEn: string | null
  sku: string
  category: ProductCategory
  brand: string
  price: number
  discountPrice: number | null
  stockQuantity: number
  images: string[]
  isFeatured: boolean
  isActive: boolean
  manufacturerId: string
  estimatedDeliveryWeeks: number | null
  halalCertified: boolean
  bpomCertified: boolean
  sniCertified: boolean
  createdAt: string
  updatedAt: string
}

export interface Cooperative {
  id: string
  name: string
  code: string
  type: string
  address: string
  village: string | null
  district: string | null
  regency: string | null
  province: string | null
  gpsLat: number | null
  gpsLng: number | null
  phoneNumber: string | null
  whatsappNumber: string | null
  email: string | null
  isActive: boolean
  status: CooperativeStatus
  managerName: string | null
  managerPhone: string | null
  staffCount: number
  createdAt: string
  updatedAt: string
}

export interface Manufacturer {
  id: string
  companyName: string
  brandName: string
  country: string
  isActive: boolean
  isVerified: boolean
  createdAt: string
  updatedAt: string
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  customerName: string
  customerPhone: string
  customerNik: string
  totalAmount: number
  discountAmount: number
  finalAmount: number
  itemCount: number
  totalQuantity: number
  paymentMethod: PaymentMethod
  creditAmount: number
  cashAmount: number
  isOnCredit: boolean
  creditTermWeeks: number | null
  installmentAmount: number | null
  cooperativeId: string
  cooperativeName: string
  pickupAuthCode: string
  status: OrderStatus
  createdAt: string
  updatedAt: string
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  productName: string
  productSku: string
  productImage: string | null
  unitPrice: number
  quantity: number
  totalPrice: number
  discountAmount: number
  finalPrice: number
  manufacturerId: string
  manufacturerName: string
  status: string
}

export interface CreditProfile {
  id: string
  userId: string
  monthlyAllocation: number
  availableCredit: number
  totalCreditLimit: number
  usedCredit: number
  status: CreditStatus
  totalOrders: number
  completedOrders: number
  overduePayments: number
  createdAt: string
}

export interface RepaymentPlan {
  id: string
  creditProfileId: string
  orderId: string
  totalAmount: number
  paidAmount: number
  remainingAmount: number
  installments: number
  installmentAmount: number
  frequency: string
  status: string
  startDate: string
  endDate: string
  createdAt: string
}

export interface RepaymentRecord {
  id: string
  userId: string
  repaymentPlanId: string
  amount: number
  paymentMethod: string
  paidAt: string | null
  dueDate: string
  status: RepaymentStatus
}

export interface AuditLog {
  id: string
  action: string
  entity: string
  entityId: string
  userId: string | null
  ipAddress: string | null
  userAgent: string | null
  description: string | null
  oldValues: Record<string, unknown> | null
  newValues: Record<string, unknown> | null
  metadata: Record<string, unknown> | null
  riskLevel: string | null
  flagged: boolean
  createdAt: string
}

export interface Review {
  id: string
  userId: string
  productId: string
  orderId: string | null
  rating: number
  title: string | null
  comment: string | null
  images: string[] | null
  isVerified: boolean
  isApproved: boolean
  helpfulCount: number
  createdAt: string
}

export interface Notification {
  id: string
  userId: string
  type: string
  title: string
  message: string
  data: Record<string, unknown> | null
  isRead: boolean
  createdAt: string
}

export interface Wishlist {
  id: string
  userId: string
  productId: string
  createdAt: string
}

export interface CartItem {
  product: Product
  quantity: number
}
