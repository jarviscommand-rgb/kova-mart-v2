'use client'

import { LanguageProvider } from '@/lib/i18n'
import { CartProvider } from '@/lib/cart-store'
import { AuthProvider } from '@/lib/auth-context'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <AuthProvider>
        <CartProvider>
          {children}
        </CartProvider>
      </AuthProvider>
    </LanguageProvider>
  )
}
