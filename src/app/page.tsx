'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ShoppingBag, Users, Percent, CreditCard, UserPlus, Package, Building2, Calendar, Tv, Smartphone, Home as HomeIcon, ChefHat, Shield, MapPin } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ProductCard } from '@/components/ProductCard'
import { SkeletonCard } from '@/components/SkeletonCard'
import { useTranslation } from '@/lib/i18n'
import { createBrowserClient } from '@/lib/supabase'
import type { Product } from '@/lib/types'

export default function Home() {
  const { t } = useTranslation()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const supabase = createBrowserClient()
        const { data } = await supabase
          .from('products')
          .select('*')
          .eq('isActive', true)
          .eq('isFeatured', true)
          .limit(4)
        setProducts(data || [])
      } catch {
        toast.error('Gagal memuat data')
      } finally {
        setLoading(false)
      }
    }
    fetchFeatured()
  }, [])

  const stats = [
    { icon: Users, label: t('home.statsUsers') },
    { icon: Building2, label: t('home.statsCoops') },
    { icon: Percent, label: t('home.statsInterest') },
    { icon: CreditCard, label: t('home.statsCredit') },
  ]

  const steps = [
    { icon: UserPlus, title: t('home.step1Title'), desc: t('home.step1Desc') },
    { icon: Package, title: t('home.step2Title'), desc: t('home.step2Desc') },
    { icon: Building2, title: t('home.step3Title'), desc: t('home.step3Desc') },
    { icon: Calendar, title: t('home.step4Title'), desc: t('home.step4Desc') },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-white/20">
            <ShoppingBag className="size-8" />
          </div>
          <h1 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">{t('home.heroTitle')}</h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-red-100">{t('home.heroSubtitle')}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/produk">
              <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100">{t('home.cta')}</Button>
            </Link>
            <Link href="/cara-kerja">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">{t('home.howItWorks')}</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="-mt-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Card key={i} className="border-0 shadow-lg">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-100">
                  <stat.icon className="size-5 text-red-600" />
                </div>
                <span className="text-sm font-semibold text-gray-900">{stat.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Category Grid */}
      <section className="px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { icon: Tv, label: 'Elektronik', key: 'ELECTRONICS', color: 'bg-blue-100 text-blue-600' },
              { icon: Smartphone, label: 'HP & Tablet', key: 'PHONES_TABLETS', color: 'bg-purple-100 text-purple-600' },
              { icon: HomeIcon, label: 'Peralatan Rumah', key: 'APPLIANCES', color: 'bg-orange-100 text-orange-600' },
              { icon: ChefHat, label: 'Dapur', key: 'KITCHEN', color: 'bg-emerald-100 text-emerald-600' },
            ].map((cat) => (
              <Link key={cat.key} href={`/produk?category=${cat.key}`}>
                <Card className="group cursor-pointer border-0 shadow-md transition-shadow hover:shadow-lg">
                  <CardContent className="flex flex-col items-center gap-3 p-6">
                    <div className={`flex size-12 items-center justify-center rounded-xl ${cat.color} transition-transform group-hover:scale-110`}>
                      <cat.icon className="size-6" />
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{cat.label}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">{t('home.featuredProducts')}</h2>
            <Link href="/produk" className="text-sm font-medium text-red-600 hover:text-red-700">
              {t('home.viewAll')} &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
              : products.map(product => <ProductCard key={product.id} product={product} />)
            }
          </div>
        </div>
      </section>

      {/* Trust / Benefits */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: Percent, title: 'Cicilan 0% Bunga', desc: 'Bayar dengan cicilan mingguan tanpa bunga dari alokasi KKS Anda' },
              { icon: Shield, title: 'Produk Bersertifikat SNI', desc: 'Semua produk telah memenuhi standar nasional Indonesia' },
              { icon: MapPin, title: 'Ambil di Koperasi Terdekat', desc: 'Pickup pesanan di koperasi mitra terdekat dari rumah Anda' },
            ].map((item) => (
              <Card key={item.title} className="border-0 bg-gray-50">
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-100">
                    <item.icon className="size-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{item.title}</h3>
                    <p className="mt-1 text-xs text-gray-500">{item.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-center text-2xl font-bold text-gray-900">{t('home.howItWorks')}</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div key={i} className="text-center">
                <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-red-100">
                  <step.icon className="size-7 text-red-600" />
                </div>
                <h3 className="mb-2 font-semibold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-2xl font-bold text-gray-900">{t('home.cta')}</h2>
          <p className="mb-8 text-gray-600">{t('home.ctaSubtitle')}</p>
          <Link href="/daftar">
            <Button size="lg" className="bg-red-600 text-white hover:bg-red-700">{t('nav.register')}</Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
