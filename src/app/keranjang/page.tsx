'use client'

import Link from 'next/link'
import { useTranslation } from '@/lib/i18n'
import { useCart } from '@/lib/cart-store'
import { formatCurrency } from '@/lib/utils'
import { ImageWithFallback } from '@/components/ImageWithFallback'
import { EmptyState } from '@/components/EmptyState'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Minus, Plus, Trash2, ShoppingCart, AlertTriangle } from 'lucide-react'
import { useState } from 'react'

const KKS_CREDIT_LIMIT = 200000
const DEFAULT_INSTALLMENT_WEEKS = 10

export default function KeranjangPage() {
  const { t } = useTranslation()
  const { items, updateQuantity, removeItem, clearCart, totalPrice, totalItems } = useCart()
  const [showClearConfirm, setShowClearConfirm] = useState(false)

  const creditUsed = Math.min(totalPrice, KKS_CREDIT_LIMIT)
  const cashRequired = Math.max(0, totalPrice - KKS_CREDIT_LIMIT)
  const weeklyInstallment = Math.ceil(creditUsed / DEFAULT_INSTALLMENT_WEEKS)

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
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">
          {t('cart.title')} ({totalItems} {t('cart.items')})
        </h1>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 text-red-600 hover:bg-red-50 hover:text-red-700"
          onClick={() => setShowClearConfirm(true)}
        >
          <Trash2 className="size-4" />
          {t('cart.clearAll')}
        </Button>
      </div>

      {/* Clear All Confirmation */}
      {showClearConfirm && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-yellow-200 bg-yellow-50 p-4">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-yellow-600" />
          <div className="flex-1">
            <p className="text-sm font-medium text-yellow-800">
              {t('cart.clearAllConfirm')}
            </p>
            <div className="mt-3 flex gap-2">
              <Button
                size="sm"
                variant="destructive"
                onClick={() => {
                  clearCart()
                  setShowClearConfirm(false)
                }}
              >
                {t('common.yes')}, {t('cart.clearAll')}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowClearConfirm(false)}
              >
                {t('common.cancel')}
              </Button>
            </div>
          </div>
        </div>
      )}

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

        <div className="space-y-4">
          {/* Order Summary */}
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
                  -{formatCurrency(creditUsed)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  {t('cart.cashAmount')}
                </span>
                <span className="text-sm font-medium">
                  {formatCurrency(cashRequired)}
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

          {/* Credit Estimation */}
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-blue-800">
                {t('cart.creditEstimation')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-700">
                  {t('cart.estimatedCredit')}
                </span>
                <span className="text-sm font-semibold text-blue-800">
                  {formatCurrency(creditUsed)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-700">
                  {t('cart.estimatedCash')}
                </span>
                <span className="text-sm font-semibold text-blue-800">
                  {formatCurrency(cashRequired)}
                </span>
              </div>
              <Separator className="bg-blue-200" />
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-700">
                  {t('cart.estimatedInstallment')}
                </span>
                <span className="text-sm font-bold text-blue-900">
                  {formatCurrency(weeklyInstallment)}/{t('format.weeks')}
                </span>
              </div>
              <p className="text-xs text-blue-600">
                {t('cart.maxCredit')}: {formatCurrency(KKS_CREDIT_LIMIT)} · {DEFAULT_INSTALLMENT_WEEKS} {t('format.weeks')}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
