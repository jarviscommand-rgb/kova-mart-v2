'use client'

import Link from 'next/link'
import { ShoppingBag, Phone, Mail, MapPin } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-red-600">
                <ShoppingBag className="size-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Kova<span className="text-red-600">Mart</span></span>
            </div>
            <p className="mt-3 text-sm text-gray-500">
              Platform belanja untuk penerima bantuan sosial pemerintah Indonesia. Belanja mudah dengan Kartu KKS.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-900">Link Cepat</h3>
            <ul className="space-y-2">
              <li><Link href="/produk" className="text-sm text-gray-500 hover:text-red-600">{t('nav.products')}</Link></li>
              <li><Link href="/cara-kerja" className="text-sm text-gray-500 hover:text-red-600">{t('nav.howItWorks')}</Link></li>
              <li><Link href="/koperasi" className="text-sm text-gray-500 hover:text-red-600">{t('nav.cooperatives')}</Link></li>
              <li><Link href="/masuk" className="text-sm text-gray-500 hover:text-red-600">{t('nav.login')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-900">Legal</h3>
            <ul className="space-y-2">
              <li><span className="text-sm text-gray-500">Syarat & Ketentuan</span></li>
              <li><span className="text-sm text-gray-500">Kebijakan Privasi</span></li>
              <li><span className="text-sm text-gray-500">Kebijakan Pengembalian</span></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-900">Kontak</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-gray-500">
                <Phone className="size-4" /> (021) 1234-5678
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-500">
                <Mail className="size-4" /> info@kovamart.id
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin className="size-4" /> Jakarta, Indonesia
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-8 sm:flex-row">
          <p className="text-sm text-gray-400">&copy; 2024 PT KovaMart Indonesia. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span className="text-sm text-gray-400">Made with</span>
            <span className="text-red-600">&#10084;</span>
            <span className="text-sm text-gray-400">in Indonesia</span>
            <span className="ml-1">🇮🇩</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
