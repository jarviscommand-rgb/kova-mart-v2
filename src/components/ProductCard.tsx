'use client'

import Link from 'next/link'
import { ShoppingCart, Star } from 'lucide-react'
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

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all hover:shadow-lg">
      {product.isFeatured && (
        <Badge className="absolute top-2 left-2 z-10 bg-yellow-500 text-white">
          <Star className="mr-1 size-3" /> Featured
        </Badge>
      )}
      <Link href={`/produk/${product.id}`} className="relative aspect-square overflow-hidden bg-gray-50">
        <ImageWithFallback
          src={product.images?.[0] || ''}
          alt={product.name}
          fill
          className="object-contain p-4 transition-transform group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Badge variant="secondary" className="mb-2 w-fit text-xs">{product.brand}</Badge>
        <Link href={`/produk/${product.id}`} className="mb-1 line-clamp-2 text-sm font-semibold text-gray-900 hover:text-red-600">
          {product.name}
        </Link>
        <div className="mt-auto space-y-2 pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-red-600">{formatCurrency(price)}</span>
            {product.discountPrice && (
              <span className="text-xs text-gray-400 line-through">{formatCurrency(product.price)}</span>
            )}
          </div>
          <p className="text-xs text-gray-500">
            {t('products.installmentFrom')} {formatCurrency(weeklyInstallment)}/minggu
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
