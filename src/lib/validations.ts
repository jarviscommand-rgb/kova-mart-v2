import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
})

export const registerStep1Schema = z.object({
  phoneNumber: z.string().min(10, 'Nomor telepon minimal 10 digit').max(15),
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Password tidak cocok',
  path: ['confirmPassword'],
})

export const registerStep2Schema = z.object({
  nik: z.string().length(16, 'NIK harus 16 digit'),
  fullName: z.string().min(3, 'Nama lengkap minimal 3 karakter'),
  address: z.string().min(10, 'Alamat minimal 10 karakter'),
})

export const registerStep3Schema = z.object({
  kksCardNumber: z.string().min(10, 'Nomor KKS tidak valid'),
})

export const productSchema = z.object({
  name: z.string().min(3, 'Nama produk minimal 3 karakter'),
  nameEn: z.string().optional(),
  description: z.string().optional(),
  descriptionEn: z.string().optional(),
  sku: z.string().min(3, 'SKU minimal 3 karakter'),
  category: z.enum(['ELECTRONICS', 'APPLIANCES', 'KITCHEN', 'PHONES_TABLETS']),
  brand: z.string().min(1, 'Brand wajib diisi'),
  price: z.number().positive('Harga harus lebih dari 0'),
  discountPrice: z.number().positive().optional().nullable(),
  stockQuantity: z.number().int().min(0),
  images: z.array(z.string()).optional(),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
  manufacturerId: z.string().uuid(),
  estimatedDeliveryWeeks: z.number().int().positive().optional(),
})

export const orderSchema = z.object({
  userId: z.string().uuid(),
  items: z.array(z.object({
    productId: z.string().uuid(),
    quantity: z.number().int().positive(),
  })).min(1, 'Minimal 1 item'),
  cooperativeId: z.string().uuid(),
  paymentMethod: z.enum(['KKS_CREDIT', 'CASH', 'BANK_TRANSFER', 'MIXED']),
  creditTermWeeks: z.number().int().positive().optional(),
})

export const orderStatusSchema = z.object({
  status: z.enum(['INITIATED', 'ACCEPTED', 'PROCESSED', 'READY_FOR_PICKUP', 'PICKED_UP', 'CANCELLED', 'EXPIRED']),
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterStep1Input = z.infer<typeof registerStep1Schema>
export type RegisterStep2Input = z.infer<typeof registerStep2Schema>
export type RegisterStep3Input = z.infer<typeof registerStep3Schema>
export type ProductInput = z.infer<typeof productSchema>
export type OrderInput = z.infer<typeof orderSchema>
