import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const supabase = createClient()

    const { data: existing } = await supabase
      .from('users')
      .select('id')
      .eq('email', body.email)
      .single()

    if (existing) {
      return NextResponse.json({ message: 'Email sudah terdaftar' }, { status: 409 })
    }

    const { data: user, error } = await supabase
      .from('users')
      .insert({
        fullName: body.fullName || body.fullname,
        email: body.email,
        phoneNumber: body.phoneNumber || body.phone,
        nik: body.nik || '',
        address: body.address || '',
        kksCardNumber: body.kksCardNumber || '',
        status: 'PENDING',
        role: 'USER',
        isPhoneVerified: false,
        isIdentityVerified: false,
        isKksVerified: false,
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 })
    }

    return NextResponse.json({ user })
  } catch {
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 })
  }
}
