import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'
import { orderStatusSchema } from '@/lib/validations'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const parsed = orderStatusSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Status pesanan tidak valid' },
        { status: 400 }
      )
    }

    const supabase = createClient()
    const { data, error } = await supabase
      .from('orders')
      .update({ status: parsed.data.status })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      return NextResponse.json({ message: 'Gagal memperbarui status pesanan' }, { status: 500 })
    }

    return NextResponse.json({ order: data })
  } catch {
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 })
  }
}
