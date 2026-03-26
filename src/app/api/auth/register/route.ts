import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'
import { createBrowserClient } from '@supabase/ssr'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    if (!body.email || !body.password) {
      return NextResponse.json({ message: 'Email dan password wajib diisi' }, { status: 400 })
    }

    const supabaseAuth = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    const { data: authData, error: authError } = await supabaseAuth.auth.signUp({
      email: body.email,
      password: body.password,
    })

    if (authError) {
      if (authError.message.includes('already registered')) {
        return NextResponse.json({ message: 'Email sudah terdaftar' }, { status: 409 })
      }
      return NextResponse.json({ message: 'Gagal mendaftar. Silakan coba lagi.' }, { status: 400 })
    }

    if (!authData.user) {
      return NextResponse.json({ message: 'Gagal membuat akun' }, { status: 400 })
    }

    const supabase = createClient()
    const { data: user, error } = await supabase
      .from('users')
      .insert({
        id: authData.user.id,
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
      return NextResponse.json({ message: 'Gagal menyimpan profil pengguna' }, { status: 400 })
    }

    return NextResponse.json({
      user,
      session: {
        access_token: authData.session?.access_token,
        refresh_token: authData.session?.refresh_token,
      },
    })
  } catch {
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 })
  }
}
