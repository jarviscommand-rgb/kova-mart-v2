'use client'

import Link from 'next/link'
import { useTranslation } from '@/lib/i18n'
import { useCart } from '@/lib/cart-store'
import { formatCurrency } from '@/lib/utils'
import { ImageWithFallback } from '@/components/ImageWithFallback'
import { EmptyState } from '@/components/EmptyState'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react'

export default function KeranjangPage() {
  const { t } = useTranslation()
  const { items, updateQuantity, removeItem, totalPrice, totalItems } = useCart()

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">
          {t('cart.title')}
        </h1>
        <EmptyState
          icon={<ShoppingCart className="size-16" />}
          title={t('cart.empty')}
          description={t('cart.emptyMessage')}
          actionLabel={t('cart.continueShopping')}
          actionHref="/produk"
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">
        {t('cart.title')} ({totalItems} {t('cart.items')})
      </h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => {
            const price = item.product.discountPrice || item.product.price
            return (
              <Card key={item.product.id}>
                <CardContent className="flex gap-4">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-lg">
                    <ImageWithFallback
                      src={item.product.images?.[0] || ''}
                      alt={item.product.name}
                      width={80}
                      height={80}
                      className="size-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">
                        {item.product.name}
                      </h3>
                      <p className="text-sm font-semibold text-red-600">
                        {formatCurrency(price)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon-sm"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                        >
                          <Minus className="size-3" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon-sm"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                        >
                          <Plus className="size-3" />
                        </Button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold">
                          {formatCurrency(price * item.quantity)}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => removeItem(item.product.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div>
          <Card>
            <CardContent className="space-y-3">
              <h3 className="font-semibold text-gray-900">
                {t('cart.subtotal')}
              </h3>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  {t('cart.subtotal')} ({totalItems} {t('cart.items')})
                </span>
                <span className="text-sm font-medium">
                  {formatCurrency(totalPrice)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  {t('cart.creditUsed')}
                </span>
                <span className="text-sm font-medium text-green-600">
                  -{formatCurrency(Math.min(totalPrice, 200000))}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  {t('cart.cashAmount')}
                </span>
                <span className="text-sm font-medium">
                  {formatCurrency(Math.max(0, totalPrice - 200000))}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="font-semibold">{t('cart.total')}</span>
                <span className="text-lg font-bold text-red-600">
                  {formatCurrency(totalPrice)}
                </span>
              </div>
            </CardContent>
            <CardFooter>
              <Link href="/checkout" className="w-full">
                <Button className="w-full bg-red-600 text-white hover:bg-red-700">
                  {t('cart.checkout')}
                </Button>
              </Link>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
