import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'
import { productSchema } from '@/lib/validations'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = productSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Data produk tidak valid', errors: parsed.error.issues },
        { status: 400 }
      )
    }

    const supabase = createClient()
    const { data, error } = await supabase
      .from('products')
      .insert(parsed.data)
      .select()
      .single()

    if (error) {
      return NextResponse.json({ message: 'Gagal menambahkan produk' }, { status: 500 })
    }

    return NextResponse.json({ product: data })
  } catch {
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { id, ...updates } = body

    if (!id) {
      return NextResponse.json({ message: 'ID produk wajib diisi' }, { status: 400 })
    }

    const supabase = createClient()
    const { data, error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      return NextResponse.json({ message: 'Gagal memperbarui produk' }, { status: 500 })
    }

    return NextResponse.json({ product: data })
  } catch {
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ message: 'ID produk wajib diisi' }, { status: 400 })
    }

    const supabase = createClient()
    const { error } = await supabase
      .from('products')
      .update({ isActive: false })
      .eq('id', id)

    if (error) {
      return NextResponse.json({ message: 'Gagal menghapus produk' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 })
  }
}
