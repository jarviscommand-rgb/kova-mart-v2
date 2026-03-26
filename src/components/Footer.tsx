'use client'

import Link from 'next/link'
import { ShoppingBag, Phone, Mail, MapPin } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-gray-900 pb-20 text-gray-300 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Branding */}
          <div>
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-red-600">
                <ShoppingBag className="size-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Kova<span className="text-red-500">Mart</span></span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              Platform belanja untuk penerima bantuan sosial pemerintah Indonesia. Belanja mudah dengan Kartu KKS dan cicilan 0% bunga.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Navigasi</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-gray-400 transition-colors hover:text-red-400">{t('nav.home')}</Link></li>
              <li><Link href="/produk" className="text-sm text-gray-400 transition-colors hover:text-red-400">{t('nav.products')}</Link></li>
              <li><Link href="/cara-kerja" className="text-sm text-gray-400 transition-colors hover:text-red-400">{t('nav.howItWorks')}</Link></li>
              <li><Link href="/koperasi" className="text-sm text-gray-400 transition-colors hover:text-red-400">{t('nav.cooperatives')}</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Legal</h3>
            <ul className="space-y-2">
              <li><span className="text-sm text-gray-400">Syarat & Ketentuan</span></li>
              <li><span className="text-sm text-gray-400">Kebijakan Privasi</span></li>
              <li><span className="text-sm text-gray-400">Kebijakan Pengembalian</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Kontak</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="size-4 shrink-0" /> (021) 1234-5678
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="size-4 shrink-0" /> info@kovamart.id
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin className="size-4 shrink-0" /> Jakarta, Indonesia
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-gray-800 pt-8 sm:flex-row">
          <p className="text-xs text-gray-500">&copy; 2024 PT KovaMart Indonesia. All rights reserved.</p>
          <p className="text-xs text-gray-500">
            Powered by <span className="font-semibold text-gray-400">BeliPlus</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
