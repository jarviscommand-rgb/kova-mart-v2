'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { useTranslation } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Building2,
  Menu,
  LogOut,
  Loader2,
  Shield,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/admin', icon: LayoutDashboard, labelKey: 'admin.dashboard' },
  { href: '/admin/produk', icon: Package, labelKey: 'admin.products' },
  { href: '/admin/pesanan', icon: ShoppingCart, labelKey: 'admin.orders' },
  { href: '/admin/pengguna', icon: Users, labelKey: 'admin.users' },
  { href: '/admin/koperasi', icon: Building2, labelKey: 'admin.cooperatives' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAdmin, isAuthenticated, loading, logout, user } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const { t } = useTranslation()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!loading && (!isAuthenticated || !isAdmin)) {
      router.push('/masuk')
    }
  }, [isAdmin, isAuthenticated, loading, router])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="size-8 animate-spin text-red-600" />
      </div>
    )
  }

  if (!isAuthenticated || !isAdmin) return null

  const isActive = (href: string) =>
    href === '/admin' ? pathname === '/admin' : pathname.startsWith(href)

  const NavLinks = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => {
        const Icon = item.icon
        const active = isActive(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              active
                ? 'bg-red-50 text-red-700'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            )}
          >
            <Icon className="size-5" />
            {t(item.labelKey)}
          </Link>
        )
      })}
    </nav>
  )

  const UserInfo = () => (
    <div className="border-t p-3">
      <div className="mb-3 flex items-center gap-3 rounded-lg bg-gray-50 px-3 py-2.5">
        <div className="flex size-9 items-center justify-center rounded-full bg-red-100 text-red-700">
          <Shield className="size-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-gray-900">
            {user?.fullName || 'Admin'}
          </p>
          <p className="truncate text-xs text-gray-500">
            {user?.email || ''}
          </p>
        </div>
      </div>
      <Button
        variant="ghost"
        className="w-full justify-start gap-3 text-gray-600"
        onClick={() => { logout(); router.push('/') }}
      >
        <LogOut className="size-5" />
        {t('nav.logout')}
      </Button>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="hidden w-64 shrink-0 flex-col border-r bg-white lg:flex">
        <div className="flex h-14 items-center gap-2 px-4">
          <Package className="size-6 text-red-600" />
          <span className="text-lg font-bold text-gray-900">KovaMart</span>
          <span className="ml-1 rounded bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-700">
            Admin
          </span>
        </div>
        <Separator />
        <div className="flex-1 p-3">
          <NavLinks />
        </div>
        <UserInfo />
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center gap-3 border-b bg-white px-4 lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" />}
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>KovaMart Admin</SheetTitle>
              </SheetHeader>
              <div className="flex h-full flex-col">
                <div className="flex-1 p-3">
                  <NavLinks onNavigate={() => setMobileOpen(false)} />
                </div>
                <UserInfo />
              </div>
            </SheetContent>
          </Sheet>
          <span className="text-lg font-bold text-gray-900">KovaMart Admin</span>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">{children}</main>
      </div>
    </div>
  )
}
