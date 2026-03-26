'use client'

import { LanguageProvider } from '@/lib/i18n'
import { CartProvider } from '@/lib/cart-store'
import { AuthProvider } from '@/lib/auth-context'
import { Toaster } from 'sonner'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <AuthProvider>
        <CartProvider>
          {children}
          <Toaster richColors position="top-right" />
        </CartProvider>
      </AuthProvider>
    </LanguageProvider>
  )
}
