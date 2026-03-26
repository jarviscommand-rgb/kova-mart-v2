'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ShoppingBag, ShoppingCart, Menu, Globe, User, LogOut, LayoutDashboard, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { useTranslation } from '@/lib/i18n'
import { useLocale } from '@/lib/i18n'
import { useCart } from '@/lib/cart-store'
import { useAuth } from '@/lib/auth-context'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function Navbar() {
  const { t } = useTranslation()
  const { locale, setLocale } = useLocale()
  const { totalItems } = useCart()
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const [open, setOpen] = useState(false)

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/produk', label: t('nav.products') },
    { href: '/cara-kerja', label: t('nav.howItWorks') },
    { href: '/koperasi', label: t('nav.cooperatives') },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-red-600">
              <ShoppingBag className="size-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Kova<span className="text-red-600">Mart</span></span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className="text-sm font-medium text-gray-600 transition-colors hover:text-red-600">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocale(locale === 'id' ? 'en' : 'id')}
            className="hidden sm:flex"
          >
            <Globe className="mr-1 size-4" />
            {locale === 'id' ? 'EN' : 'ID'}
          </Button>

          <Link href="/keranjang" className="relative">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="size-5" />
            </Button>
            {totalItems > 0 && (
              <Badge className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-red-600 p-0 text-[10px] text-white">
                {totalItems}
              </Badge>
            )}
          </Link>

          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="hidden items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 sm:flex">
                  <User className="mr-1 size-4" />
                  {user?.fullName?.split(' ')[0] || 'User'}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>
                  <Link href="/dashboard" className="flex w-full items-center">
                    <LayoutDashboard className="mr-2 size-4" /> {t('nav.dashboard')}
                  </Link>
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem>
                    <Link href="/admin" className="flex w-full items-center">
                      <Shield className="mr-2 size-4" /> {t('nav.admin')}
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600">
                  <LogOut className="mr-2 size-4" /> {t('nav.logout')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/masuk">
                <Button variant="ghost" size="sm">{t('nav.login')}</Button>
              </Link>
              <Link href="/daftar">
                <Button size="sm" className="bg-red-600 text-white hover:bg-red-700">{t('nav.register')}</Button>
              </Link>
            </div>
          )}

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden">
                <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>
              <div className="flex flex-col gap-4 pt-8">
                {navLinks.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-base font-medium text-gray-700 hover:text-red-600"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <hr className="my-2" />
                <Button variant="ghost" size="sm" onClick={() => setLocale(locale === 'id' ? 'en' : 'id')} className="justify-start">
                  <Globe className="mr-2 size-4" /> {locale === 'id' ? 'English' : 'Indonesia'}
                </Button>
                {isAuthenticated ? (
                  <>
                    <Link href="/dashboard" onClick={() => setOpen(false)}>
                      <Button variant="ghost" size="sm" className="w-full justify-start">
                        <LayoutDashboard className="mr-2 size-4" /> {t('nav.dashboard')}
                      </Button>
                    </Link>
                    {isAdmin && (
                      <Link href="/admin" onClick={() => setOpen(false)}>
                        <Button variant="ghost" size="sm" className="w-full justify-start">
                          <Shield className="mr-2 size-4" /> {t('nav.admin')}
                        </Button>
                      </Link>
                    )}
                    <Button variant="ghost" size="sm" onClick={() => { logout(); setOpen(false) }} className="justify-start text-red-600">
                      <LogOut className="mr-2 size-4" /> {t('nav.logout')}
                    </Button>
                  </>
                ) : (
                  <>
                    <Link href="/masuk" onClick={() => setOpen(false)}>
                      <Button variant="outline" size="sm" className="w-full">{t('nav.login')}</Button>
                    </Link>
                    <Link href="/daftar" onClick={() => setOpen(false)}>
                      <Button size="sm" className="w-full bg-red-600 text-white hover:bg-red-700">{t('nav.register')}</Button>
                    </Link>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
