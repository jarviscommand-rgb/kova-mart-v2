import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'
import { generatePickupCode } from '@/lib/utils'

function generateOrderNumber(): string {
  const now = new Date()
  const date = now.toISOString().slice(0, 10).replace(/-/g, '')
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `KVM-${date}-${random}`
}

export async function GET(request: NextRequest) {
  try {
    const supabase = createClient()
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    let query = supabase
      .from('orders')
      .select('*')
      .order('createdAt', { ascending: false })

    if (userId) {
      query = query.eq('userId', userId)
    }

    const { data: orders, error } = await query

    if (error) {
      return NextResponse.json(
        { error: 'Failed to fetch orders', details: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ orders: orders ?? [] })
  } catch (err) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient()
    const body = await request.json()

    const {
      userId,
      customerName,
      customerPhone,
      customerNik,
      items,
      cooperativeId,
      cooperativeName,
      paymentMethod,
      creditAmount,
      cashAmount,
      isOnCredit,
      creditTermWeeks,
    } = body

    if (!userId || !customerName || !customerPhone || !items?.length || !cooperativeId) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, customerName, customerPhone, items, cooperativeId' },
        { status: 400 }
      )
    }

    // Fetch product details for all items
    const productIds = items.map((item: { productId: string }) => item.productId)
    const { data: products, error: productsError } = await supabase
      .from('products')
      .select('*')
      .in('id', productIds)

    if (productsError || !products) {
      return NextResponse.json(
        { error: 'Failed to fetch product details', details: productsError?.message },
        { status: 500 }
      )
    }

    const productMap = new Map(products.map((p) => [p.id, p]))

    // Calculate totals
    let totalAmount = 0
    let discountAmount = 0
    let totalQuantity = 0
    const orderItems: Array<{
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
    }> = []

    for (const item of items as Array<{ productId: string; quantity: number }>) {
      const product = productMap.get(item.productId)
      if (!product) {
        return NextResponse.json(
          { error: `Product not found: ${item.productId}` },
          { status: 400 }
        )
      }

      const unitPrice = product.price
      const itemTotal = unitPrice * item.quantity
      const itemDiscount = product.discountPrice
        ? (unitPrice - product.discountPrice) * item.quantity
        : 0
      const itemFinal = itemTotal - itemDiscount

      totalAmount += itemTotal
      discountAmount += itemDiscount
      totalQuantity += item.quantity

      orderItems.push({
        productId: product.id,
        productName: product.name,
        productSku: product.sku,
        productImage: product.images?.[0] ?? null,
        unitPrice,
        quantity: item.quantity,
        totalPrice: itemTotal,
        discountAmount: itemDiscount,
        finalPrice: itemFinal,
        manufacturerId: product.manufacturerId,
        manufacturerName: product.brand,
        status: 'INITIATED',
      })
    }

    const finalAmount = totalAmount - discountAmount
    const installmentAmount =
      isOnCredit && creditTermWeeks ? Math.ceil(finalAmount / creditTermWeeks) : null

    const orderNumber = generateOrderNumber()
    const pickupAuthCode = generatePickupCode()

    // Insert the order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        orderNumber,
        userId,
        customerName,
        customerPhone,
        customerNik: customerNik ?? '',
        totalAmount,
        discountAmount,
        finalAmount,
        itemCount: orderItems.length,
        totalQuantity,
        paymentMethod: paymentMethod ?? 'KKS_CREDIT',
        creditAmount: creditAmount ?? 0,
        cashAmount: cashAmount ?? 0,
        isOnCredit: isOnCredit ?? false,
        creditTermWeeks: creditTermWeeks ?? null,
        installmentAmount,
        cooperativeId,
        cooperativeName: cooperativeName ?? '',
        pickupAuthCode,
        status: 'INITIATED',
      })
      .select()
      .single()

    if (orderError || !order) {
      return NextResponse.json(
        { error: 'Failed to create order', details: orderError?.message },
        { status: 500 }
      )
    }

    // Insert order items
    const orderItemsWithOrderId = orderItems.map((item) => ({
      ...item,
      orderId: order.id,
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItemsWithOrderId)

    if (itemsError) {
      return NextResponse.json(
        { error: 'Failed to create order items', details: itemsError.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ order }, { status: 201 })
  } catch (err) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
