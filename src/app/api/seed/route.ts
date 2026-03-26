import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'
import { randomUUID } from 'crypto'

const MANUFACTURER_IDS = {
  Samsung: '40b966bb-07d5-4902-a492-6f1033048b62',
  Xiaomi: '5a1b3093-3126-42d9-93a7-caed7cace104',
  Miyako: '6ccc39d5-938a-4d2a-84f3-c510e1345090',
} as const

const SEED_MANUFACTURERS = [
  {
    id: MANUFACTURER_IDS.Samsung,
    companyName: 'Samsung Electronics Indonesia',
    brandName: 'Samsung',
    country: 'Indonesia',
    isActive: true,
    isVerified: true,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: MANUFACTURER_IDS.Xiaomi,
    companyName: 'Xiaomi Indonesia',
    brandName: 'Xiaomi',
    country: 'Indonesia',
    isActive: true,
    isVerified: true,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: MANUFACTURER_IDS.Miyako,
    companyName: 'Miyako',
    brandName: 'Miyako',
    country: 'Indonesia',
    isActive: true,
    isVerified: true,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
]

const SEED_COOPERATIVES = [
  {
    id: randomUUID(),
    name: 'Koperasi Sejahtera Mandiri',
    code: 'KSM',
    type: 'MULTI',
    address: 'Jl. Merpati No. 12, Tebet, Jakarta Selatan 12810',
    province: 'DKI Jakarta',
    regency: 'Jakarta Selatan',
    phoneNumber: '021-8310456',
    whatsappNumber: '081234567001',
    email: 'info@kopsejahtera.id',
    isActive: true,
    status: 'ACTIVE',
    managerName: 'Budi Santoso',
    managerPhone: '081234567001',
    staffCount: 12,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: 'Koperasi Harapan Bangsa',
    code: 'KHB',
    type: 'MULTI',
    address: 'Jl. Braga No. 45, Sumur Bandung, Bandung 40111',
    province: 'Jawa Barat',
    regency: 'Bandung',
    phoneNumber: '022-4231890',
    whatsappNumber: '081234567002',
    email: 'info@kopharapan.id',
    isActive: true,
    status: 'ACTIVE',
    managerName: 'Siti Rahayu',
    managerPhone: '081234567002',
    staffCount: 8,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: 'Koperasi Maju Bersama',
    code: 'KMB',
    type: 'MULTI',
    address: 'Jl. Tunjungan No. 78, Genteng, Surabaya 60275',
    province: 'Jawa Timur',
    regency: 'Surabaya',
    phoneNumber: '031-5321890',
    whatsappNumber: '081234567003',
    email: 'info@kopmaju.id',
    isActive: true,
    status: 'ACTIVE',
    managerName: 'Ahmad Fauzi',
    managerPhone: '081234567003',
    staffCount: 15,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: 'Koperasi Berkah Bersama',
    code: 'KBB',
    type: 'MULTI',
    address: 'Jl. Pandanaran No. 33, Semarang Tengah, Semarang 50134',
    province: 'Jawa Tengah',
    regency: 'Semarang',
    phoneNumber: '024-3541290',
    whatsappNumber: '081234567004',
    email: 'info@kopberkah.id',
    isActive: true,
    status: 'ACTIVE',
    managerName: 'Dewi Lestari',
    managerPhone: '081234567004',
    staffCount: 10,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: 'Koperasi Gotong Royong',
    code: 'KGR',
    type: 'MULTI',
    address: 'Jl. Malioboro No. 56, Gedongtengen, Yogyakarta 55271',
    province: 'DI Yogyakarta',
    regency: 'Yogyakarta',
    phoneNumber: '0274-561234',
    whatsappNumber: '081234567005',
    email: 'info@kopgotong.id',
    isActive: true,
    status: 'ACTIVE',
    managerName: 'Hendra Wijaya',
    managerPhone: '081234567005',
    staffCount: 9,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
]

const SEED_PRODUCTS = [
  {
    name: 'Samsung Galaxy A15',
    nameEn: 'Samsung Galaxy A15',
    description: 'Smartphone Samsung Galaxy A15 dengan layar Super AMOLED 6.5", RAM 6GB, penyimpanan 128GB, dan kamera 50MP.',
    descriptionEn: 'Samsung Galaxy A15 smartphone with 6.5" Super AMOLED display, 6GB RAM, 128GB storage, and 50MP camera.',
    sku: 'SAM-A15-001',
    category: 'PHONES_TABLETS',
    brand: 'Samsung',
    price: 2499000,
    discountPrice: 2249000,
    stockQuantity: 120,
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&h=800&fit=crop&crop=left',
      'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&h=800&fit=crop',
    ],
    isFeatured: true,
    isActive: true,
    manufacturerId: MANUFACTURER_IDS.Samsung,
    estimatedDeliveryWeeks: 1,
    halalCertified: false,
    bpomCertified: false,
    sniCertified: true,
    status: 'APPROVED',
    minStockLevel: 5,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Xiaomi Redmi Note 13',
    nameEn: 'Xiaomi Redmi Note 13',
    description: 'Xiaomi Redmi Note 13 dengan layar AMOLED 6.67", Snapdragon 685, RAM 8GB, dan kamera 108MP.',
    descriptionEn: 'Xiaomi Redmi Note 13 with 6.67" AMOLED display, Snapdragon 685, 8GB RAM, and 108MP camera.',
    sku: 'XIA-RN13-001',
    category: 'PHONES_TABLETS',
    brand: 'Xiaomi',
    price: 2299000,
    discountPrice: 2069000,
    stockQuantity: 150,
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=800&fit=crop&crop=top',
      'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&h=800&fit=crop',
    ],
    isFeatured: true,
    isActive: true,
    manufacturerId: MANUFACTURER_IDS.Xiaomi,
    estimatedDeliveryWeeks: 1,
    halalCertified: false,
    bpomCertified: false,
    sniCertified: true,
    status: 'APPROVED',
    minStockLevel: 5,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Samsung LED TV 32"',
    nameEn: 'Samsung 32" LED TV',
    description: 'TV LED Samsung 32 inci dengan resolusi HD, teknologi Clean View, dan ConnectShare Movie.',
    descriptionEn: 'Samsung 32-inch LED TV with HD resolution, Clean View technology, and ConnectShare Movie.',
    sku: 'SAM-TV32-001',
    category: 'ELECTRONICS',
    brand: 'Samsung',
    price: 2899000,
    discountPrice: null,
    stockQuantity: 75,
    images: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&h=800&fit=crop&crop=left',
      'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=800&h=800&fit=crop',
    ],
    isFeatured: false,
    isActive: true,
    manufacturerId: MANUFACTURER_IDS.Samsung,
    estimatedDeliveryWeeks: 2,
    halalCertified: false,
    bpomCertified: false,
    sniCertified: true,
    status: 'APPROVED',
    minStockLevel: 5,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Xiaomi Mi TV 43"',
    nameEn: 'Xiaomi Mi TV 43"',
    description: 'Smart TV Xiaomi 43 inci dengan resolusi 4K UHD, Android TV, dan Dolby Audio.',
    descriptionEn: 'Xiaomi 43-inch Smart TV with 4K UHD resolution, Android TV, and Dolby Audio.',
    sku: 'XIA-TV43-001',
    category: 'ELECTRONICS',
    brand: 'Xiaomi',
    price: 3499000,
    discountPrice: 3149000,
    stockQuantity: 60,
    images: [
      'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800&h=800&fit=crop&crop=top',
      'https://images.unsplash.com/photo-1558888401-3cc1de77652d?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=800&h=800&fit=crop',
    ],
    isFeatured: true,
    isActive: true,
    manufacturerId: MANUFACTURER_IDS.Xiaomi,
    estimatedDeliveryWeeks: 2,
    halalCertified: false,
    bpomCertified: false,
    sniCertified: true,
    status: 'APPROVED',
    minStockLevel: 5,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Miyako Rice Cooker MCM-509',
    nameEn: 'Miyako Rice Cooker MCM-509',
    description: 'Rice cooker Miyako MCM-509 kapasitas 1.8 liter dengan 3-in-1 fungsi: memasak, menghangatkan, dan mengukus.',
    descriptionEn: 'Miyako MCM-509 rice cooker with 1.8L capacity and 3-in-1 function: cook, warm, and steam.',
    sku: 'MIY-RC509-001',
    category: 'KITCHEN',
    brand: 'Miyako',
    price: 389000,
    discountPrice: null,
    stockQuantity: 200,
    images: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=800&fit=crop&crop=top',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&h=800&fit=crop',
    ],
    isFeatured: false,
    isActive: true,
    manufacturerId: MANUFACTURER_IDS.Miyako,
    estimatedDeliveryWeeks: 1,
    halalCertified: false,
    bpomCertified: false,
    sniCertified: true,
    status: 'APPROVED',
    minStockLevel: 5,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Miyako Blender BL-152',
    nameEn: 'Miyako Blender BL-152',
    description: 'Blender Miyako BL-152 dengan kapasitas 1.5 liter, pisau stainless steel, dan 3 kecepatan.',
    descriptionEn: 'Miyako BL-152 blender with 1.5L capacity, stainless steel blade, and 3 speed settings.',
    sku: 'MIY-BL152-001',
    category: 'KITCHEN',
    brand: 'Miyako',
    price: 299000,
    discountPrice: 269000,
    stockQuantity: 180,
    images: [
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&h=800&fit=crop&crop=left',
      'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1525373698358-041e3a460346?w=800&h=800&fit=crop',
    ],
    isFeatured: false,
    isActive: true,
    manufacturerId: MANUFACTURER_IDS.Miyako,
    estimatedDeliveryWeeks: 1,
    halalCertified: false,
    bpomCertified: false,
    sniCertified: true,
    status: 'APPROVED',
    minStockLevel: 5,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Samsung Kulkas 2 Pintu RT20',
    nameEn: 'Samsung 2-Door Refrigerator RT20',
    description: 'Kulkas Samsung 2 pintu RT20 kapasitas 203 liter dengan Digital Inverter, All-Around Cooling, dan Power Cool.',
    descriptionEn: 'Samsung RT20 2-door refrigerator with 203L capacity, Digital Inverter, All-Around Cooling, and Power Cool.',
    sku: 'SAM-RT20-001',
    category: 'APPLIANCES',
    brand: 'Samsung',
    price: 4299000,
    discountPrice: null,
    stockQuantity: 50,
    images: [
      'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&h=800&fit=crop&crop=top',
      'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1536353284924-9220c464e262?w=800&h=800&fit=crop',
    ],
    isFeatured: true,
    isActive: true,
    manufacturerId: MANUFACTURER_IDS.Samsung,
    estimatedDeliveryWeeks: 3,
    halalCertified: false,
    bpomCertified: false,
    sniCertified: true,
    status: 'APPROVED',
    minStockLevel: 5,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Xiaomi Mi Smart Fan 2',
    nameEn: 'Xiaomi Mi Smart Fan 2',
    description: 'Kipas angin pintar Xiaomi Mi Smart Fan 2 dengan kontrol via aplikasi, 4 kecepatan, dan konsumsi daya rendah.',
    descriptionEn: 'Xiaomi Mi Smart Fan 2 with app control, 4 speed settings, and low power consumption.',
    sku: 'XIA-FAN2-001',
    category: 'APPLIANCES',
    brand: 'Xiaomi',
    price: 599000,
    discountPrice: null,
    stockQuantity: 100,
    images: [
      'https://images.unsplash.com/photo-1614574762036-6f1e7e19bbcd?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1614574762036-6f1e7e19bbcd?w=800&h=800&fit=crop&crop=left',
      'https://images.unsplash.com/photo-1560448205-4d9b3e6bb6db?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1617375407361-9815dedd9915?w=800&h=800&fit=crop',
    ],
    isFeatured: false,
    isActive: true,
    manufacturerId: MANUFACTURER_IDS.Xiaomi,
    estimatedDeliveryWeeks: 1,
    halalCertified: false,
    bpomCertified: false,
    sniCertified: true,
    status: 'APPROVED',
    minStockLevel: 5,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Miyako Dispenser WD-190',
    nameEn: 'Miyako Water Dispenser WD-190',
    description: 'Dispenser air Miyako WD-190 dengan fungsi panas dan normal, desain kompak untuk meja.',
    descriptionEn: 'Miyako WD-190 water dispenser with hot and normal functions, compact tabletop design.',
    sku: 'MIY-WD190-001',
    category: 'KITCHEN',
    brand: 'Miyako',
    price: 459000,
    discountPrice: null,
    stockQuantity: 130,
    images: [
      'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&h=800&fit=crop&crop=top',
      'https://images.unsplash.com/photo-1563351672-62b74891a28a?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1564419320461-6262a0a37442?w=800&h=800&fit=crop',
    ],
    isFeatured: false,
    isActive: true,
    manufacturerId: MANUFACTURER_IDS.Miyako,
    estimatedDeliveryWeeks: 1,
    halalCertified: false,
    bpomCertified: false,
    sniCertified: true,
    status: 'APPROVED',
    minStockLevel: 5,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Samsung Mesin Cuci 8KG',
    nameEn: 'Samsung 8KG Washing Machine',
    description: 'Mesin cuci Samsung 8KG top loading dengan Wobble Technology, Magic Filter, dan Diamond Drum.',
    descriptionEn: 'Samsung 8KG top-loading washing machine with Wobble Technology, Magic Filter, and Diamond Drum.',
    sku: 'SAM-WM8K-001',
    category: 'APPLIANCES',
    brand: 'Samsung',
    price: 3899000,
    discountPrice: 3499000,
    stockQuantity: 55,
    images: [
      'https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?w=800&h=800&fit=crop&crop=top',
      'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=800&h=800&fit=crop',
    ],
    isFeatured: true,
    isActive: true,
    manufacturerId: MANUFACTURER_IDS.Samsung,
    estimatedDeliveryWeeks: 3,
    halalCertified: false,
    bpomCertified: false,
    sniCertified: true,
    status: 'APPROVED',
    minStockLevel: 5,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
]

export async function GET() {
  try {
    const supabase = createClient()

    // 1. Seed manufacturers (upsert by id)
    const { error: mfgError } = await supabase
      .from('manufacturers')
      .upsert(SEED_MANUFACTURERS, { onConflict: 'id' })

    if (mfgError) {
      return NextResponse.json(
        { error: 'Failed to seed manufacturers', details: mfgError.message },
        { status: 500 }
      )
    }

    // 2. Seed cooperatives (upsert by code)
    const { error: coopError } = await supabase
      .from('cooperatives')
      .upsert(SEED_COOPERATIVES, { onConflict: 'code' })

    if (coopError) {
      return NextResponse.json(
        { error: 'Failed to seed cooperatives', details: coopError.message },
        { status: 500 }
      )
    }

    // 3. Seed products (upsert by SKU)
    const productsWithIds = SEED_PRODUCTS.map(p => ({ ...p, id: randomUUID() }))

    const { data: products, error } = await supabase
      .from('products')
      .upsert(productsWithIds, { onConflict: 'sku' })
      .select()

    if (error) {
      return NextResponse.json(
        { error: 'Failed to seed products', details: error.message },
        { status: 500 }
      )
    }

    // 4. Seed demo user
    let demoUserResult = null
    try {
      const { data: authData, error: authError } = await supabase.auth.admin.createUser({
        email: 'demo@kovamart.id',
        password: 'demo123',
        email_confirm: true,
      })

      if (authData?.user) {
        const { error: profileError } = await supabase
          .from('users')
          .upsert({
            id: authData.user.id,
            email: 'demo@kovamart.id',
            fullName: 'Demo User',
            phoneNumber: '081234567890',
            nik: '3201010101010001',
            role: 'ADMIN',
            isActive: true,
            updatedAt: new Date().toISOString(),
            createdAt: new Date().toISOString(),
          }, { onConflict: 'id' })

        const { error: creditError } = await supabase
          .from('credits')
          .upsert({
            id: randomUUID(),
            userId: authData.user.id,
            totalLimit: 200000,
            usedAmount: 0,
            availableAmount: 200000,
            updatedAt: new Date().toISOString(),
            createdAt: new Date().toISOString(),
          }, { onConflict: 'userId' })

        demoUserResult = {
          userId: authData.user.id,
          email: 'demo@kovamart.id',
          profileError: profileError?.message || null,
          creditError: creditError?.message || null,
        }
      } else if (authError) {
        demoUserResult = { error: authError.message, note: 'User may already exist' }
      }
    } catch {
      demoUserResult = { error: 'Failed to create demo user', note: 'User may already exist' }
    }

    // 5. Seed credit profile for demo user (if user exists)
    let creditProfileResult = null
    try {
      // Try to find existing demo user
      const { data: existingUser } = await supabase
        .from('users')
        .select('id')
        .eq('email', 'demo@kovamart.id')
        .single()

      const userId = existingUser?.id || (demoUserResult as unknown as { userId?: string })?.userId

      if (userId) {
        const { error: cpError } = await supabase
          .from('credit_profiles')
          .upsert({
            id: randomUUID(),
            userId,
            totalCreditLimit: 200000,
            usedCredit: 50000,
            availableCredit: 150000,
            monthlyAllocation: 200000,
            isIdentityVerified: true,
            updatedAt: new Date().toISOString(),
            createdAt: new Date().toISOString(),
          }, { onConflict: 'userId' })

        creditProfileResult = cpError
          ? { error: cpError.message }
          : { success: true, userId }
      }
    } catch {
      creditProfileResult = { error: 'Failed to seed credit profile' }
    }

    // 6. Seed demo orders and order items
    let ordersResult = null
    try {
      const { data: existingUser } = await supabase
        .from('users')
        .select('id, fullName')
        .eq('email', 'demo@kovamart.id')
        .single()

      const { data: firstCoop } = await supabase
        .from('cooperatives')
        .select('id, name')
        .eq('code', 'KSM')
        .single()

      const seededProducts = products ?? []

      if (existingUser && firstCoop && seededProducts.length >= 2) {
        const orderId1 = randomUUID()
        const orderId2 = randomUUID()
        const now = new Date()
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

        const demoOrders = [
          {
            id: orderId1,
            orderNumber: 'KVM-20260301-0001',
            userId: existingUser.id,
            customerName: existingUser.fullName || 'Demo User',
            cooperativeId: firstCoop.id,
            cooperativeName: firstCoop.name,
            status: 'READY_FOR_PICKUP',
            totalAmount: seededProducts[0].discountPrice || seededProducts[0].price,
            finalAmount: seededProducts[0].discountPrice || seededProducts[0].price,
            creditAmount: Math.min(200000, seededProducts[0].discountPrice || seededProducts[0].price),
            cashAmount: Math.max(0, (seededProducts[0].discountPrice || seededProducts[0].price) - 200000),
            isOnCredit: true,
            installmentAmount: Math.ceil((seededProducts[0].discountPrice || seededProducts[0].price) / 10),
            creditTermWeeks: 10,
            pickupAuthCode: 'KVM-7842',
            updatedAt: now.toISOString(),
            createdAt: weekAgo.toISOString(),
          },
          {
            id: orderId2,
            orderNumber: 'KVM-20260315-0002',
            userId: existingUser.id,
            customerName: existingUser.fullName || 'Demo User',
            cooperativeId: firstCoop.id,
            cooperativeName: firstCoop.name,
            status: 'INITIATED',
            totalAmount: seededProducts[1].discountPrice || seededProducts[1].price,
            finalAmount: seededProducts[1].discountPrice || seededProducts[1].price,
            creditAmount: Math.min(200000, seededProducts[1].discountPrice || seededProducts[1].price),
            cashAmount: Math.max(0, (seededProducts[1].discountPrice || seededProducts[1].price) - 200000),
            isOnCredit: true,
            installmentAmount: Math.ceil((seededProducts[1].discountPrice || seededProducts[1].price) / 8),
            creditTermWeeks: 8,
            pickupAuthCode: 'KVM-3291',
            updatedAt: now.toISOString(),
            createdAt: now.toISOString(),
          },
        ]

        const { error: orderError } = await supabase
          .from('orders')
          .upsert(demoOrders, { onConflict: 'orderNumber' })

        // Seed order items
        const demoOrderItems = [
          {
            id: randomUUID(),
            orderId: orderId1,
            productId: seededProducts[0].id,
            productName: seededProducts[0].name,
            productImage: seededProducts[0].images?.[0] || null,
            quantity: 1,
            unitPrice: seededProducts[0].price,
            finalPrice: seededProducts[0].discountPrice || seededProducts[0].price,
            totalPrice: seededProducts[0].discountPrice || seededProducts[0].price,
            updatedAt: now.toISOString(),
            createdAt: weekAgo.toISOString(),
          },
          {
            id: randomUUID(),
            orderId: orderId2,
            productId: seededProducts[1].id,
            productName: seededProducts[1].name,
            productImage: seededProducts[1].images?.[0] || null,
            quantity: 1,
            unitPrice: seededProducts[1].price,
            finalPrice: seededProducts[1].discountPrice || seededProducts[1].price,
            totalPrice: seededProducts[1].discountPrice || seededProducts[1].price,
            updatedAt: now.toISOString(),
            createdAt: now.toISOString(),
          },
          {
            id: randomUUID(),
            orderId: orderId2,
            productId: seededProducts[4].id,
            productName: seededProducts[4].name,
            productImage: seededProducts[4].images?.[0] || null,
            quantity: 2,
            unitPrice: seededProducts[4].price,
            finalPrice: seededProducts[4].price * 2,
            totalPrice: seededProducts[4].price * 2,
            updatedAt: now.toISOString(),
            createdAt: now.toISOString(),
          },
        ]

        const { error: itemsError } = await supabase
          .from('order_items')
          .upsert(demoOrderItems, { onConflict: 'id' })

        ordersResult = {
          orders: orderError ? { error: orderError.message } : { count: demoOrders.length },
          orderItems: itemsError ? { error: itemsError.message } : { count: demoOrderItems.length },
        }
      } else {
        ordersResult = { skipped: true, reason: 'Missing user, cooperative, or products' }
      }
    } catch {
      ordersResult = { error: 'Failed to seed orders' }
    }

    // Return summary
    return NextResponse.json({
      message: 'Seed completed',
      summary: {
        manufacturers: SEED_MANUFACTURERS.length,
        cooperatives: SEED_COOPERATIVES.length,
        products: products?.length ?? 0,
        demoUser: demoUserResult,
        creditProfile: creditProfileResult,
        orders: ordersResult,
      },
    })
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
