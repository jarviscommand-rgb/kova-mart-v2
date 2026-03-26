'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Package, ShoppingCart, User } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'
import { useCart } from '@/lib/cart-store'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/', icon: Home, labelKey: 'mobileNav.home' },
  { href: '/produk', icon: Package, labelKey: 'mobileNav.products' },
  { href: '/keranjang', icon: ShoppingCart, labelKey: 'mobileNav.cart', showBadge: true },
  { href: '/masuk', icon: User, labelKey: 'mobileNav.account', authHref: '/dashboard' },
]

export function MobileBottomNav() {
  const { t } = useTranslation()
  const { totalItems } = useCart()
  const pathname = usePathname()

  // Don't show on admin pages
  if (pathname.startsWith('/admin')) return null

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="flex h-16 items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = item.href === '/'
            ? pathname === '/'
            : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-0.5 px-3 py-1 text-[10px]',
                isActive ? 'text-red-600' : 'text-gray-500'
              )}
            >
              <div className="relative">
                <Icon className="size-5" />
                {item.showBadge && totalItems > 0 && (
                  <Badge className="absolute -top-2 -right-2 flex size-4 items-center justify-center rounded-full bg-red-600 p-0 text-[8px] text-white">
                    {totalItems}
                  </Badge>
                )}
              </div>
              <span>{t(item.labelKey)}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
