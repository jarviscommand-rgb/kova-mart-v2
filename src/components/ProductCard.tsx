'use client'

import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ImageWithFallback } from '@/components/ImageWithFallback'
import { useTranslation } from '@/lib/i18n'
import { useCart } from '@/lib/cart-store'
import { formatCurrency } from '@/lib/utils'
import type { Product } from '@/lib/types'

export function ProductCard({ product }: { product: Product }) {
  const { t } = useTranslation()
  const { addItem } = useCart()
  const price = product.discountPrice || product.price
  const weeklyInstallment = Math.ceil(price / 10)
  const hasDiscount = !!product.discountPrice
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discountPrice!) / product.price) * 100)
    : 0

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      {/* Discount badge */}
      {hasDiscount && discountPercent > 0 && (
        <Badge className="absolute top-2 left-2 z-10 bg-red-600 text-white">
          -{discountPercent}%
        </Badge>
      )}
      <Link href={`/produk/${product.id}`} className="relative aspect-square overflow-hidden bg-gray-50">
        <ImageWithFallback
          src={product.images?.[0] || ''}
          alt={product.name}
          fill
          className="object-contain p-4 transition-transform duration-200 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="mb-1 text-xs font-medium text-gray-400">{product.brand}</p>
        <Link href={`/produk/${product.id}`} className="mb-1 line-clamp-2 text-sm font-semibold text-gray-900 hover:text-red-600">
          {product.name}
        </Link>
        <div className="mt-auto space-y-1.5 pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-red-600 sm:text-lg">{formatCurrency(price)}</span>
            {hasDiscount && (
              <span className="text-[11px] text-gray-400 line-through">{formatCurrency(product.price)}</span>
            )}
          </div>
          <p className="text-[11px] text-gray-500">
            {t('product.installmentPerWeek').replace('{amount}', formatCurrency(weeklyInstallment))}
          </p>
          <Button
            size="sm"
            className="w-full bg-red-600 text-white hover:bg-red-700"
            onClick={(e) => {
              e.preventDefault()
              addItem(product)
            }}
          >
            <ShoppingCart className="mr-1 size-4" />
            {t('products.addToCart')}
          </Button>
        </div>
      </div>
    </div>
  )
}
