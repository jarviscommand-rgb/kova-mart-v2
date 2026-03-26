import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'
import { createBrowserClient } from '@supabase/ssr'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ message: 'Email dan password wajib diisi' }, { status: 400 })
    }

    const supabaseAuth = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    const { data: authData, error: authError } = await supabaseAuth.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      if (authError.message.includes('Invalid login credentials')) {
        return NextResponse.json({ message: 'Email atau password salah' }, { status: 401 })
      }
      return NextResponse.json({ message: 'Gagal masuk. Silakan coba lagi.' }, { status: 401 })
    }

    if (!authData.user) {
      return NextResponse.json({ message: 'Gagal masuk' }, { status: 401 })
    }

    const supabase = createClient()
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', authData.user.id)
      .single()

    if (userError || !user) {
      return NextResponse.json({ message: 'Profil pengguna tidak ditemukan' }, { status: 404 })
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
