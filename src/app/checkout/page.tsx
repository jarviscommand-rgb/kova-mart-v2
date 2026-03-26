'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslation } from '@/lib/i18n'
import { useAuth } from '@/lib/auth-context'
import { useCart } from '@/lib/cart-store'
import { createBrowserClient } from '@/lib/supabase'
import { formatCurrency } from '@/lib/utils'
import type { Cooperative } from '@/lib/types'
import { ImageWithFallback } from '@/components/ImageWithFallback'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { toast } from 'sonner'

export default function CheckoutPage() {
  const { t } = useTranslation()
  const { user, isAuthenticated } = useAuth()
  const { items, totalPrice, clearCart } = useCart()
  const router = useRouter()

  const [cooperatives, setCooperatives] = useState<Cooperative[]>([])
  const [selectedCoop, setSelectedCoop] = useState<string>('')
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [loadingCoops, setLoadingCoops] = useState(true)
  const [showConfirm, setShowConfirm] = useState(false)
  const [coopError, setCoopError] = useState('')

  const creditAmount = Math.min(totalPrice, 200000)
  const cashAmount = Math.max(0, totalPrice - 200000)
  const isOnCredit = creditAmount > 0
  const creditTermWeeks = isOnCredit ? Math.ceil(creditAmount / 50000) * 4 : 0
  const weeklyPayment =
    creditTermWeeks > 0 ? Math.ceil(creditAmount / creditTermWeeks) : 0

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/masuk')
      return
    }
    if (items.length === 0) {
      router.push('/keranjang')
    }
  }, [isAuthenticated, items.length, router])

  useEffect(() => {
    async function fetchCooperatives() {
      const supabase = createBrowserClient()
      const { data } = await supabase
        .from('cooperatives')
        .select('*')
        .eq('isActive', true)
        .order('name')
      if (data) setCooperatives(data as Cooperative[])
      setLoadingCoops(false)
    }
    fetchCooperatives()
  }, [])

  async function handleSubmit() {
    if (!selectedCoop || !termsAccepted || submitting) return
    setSubmitting(true)

    try {
      const coop = cooperatives.find((c) => c.id === selectedCoop)
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          customerName: user?.fullName,
          customerPhone: user?.phoneNumber,
          customerNik: user?.nik,
          cooperativeId: selectedCoop,
          cooperativeName: coop?.name,
          items: items.map((item) => ({
            productId: item.product.id,
            productName: item.product.name,
            productSku: item.product.sku,
            productImage: item.product.images?.[0] || null,
            unitPrice: item.product.discountPrice || item.product.price,
            quantity: item.quantity,
            manufacturerId: item.product.manufacturerId,
          })),
          totalAmount: totalPrice,
          creditAmount,
          cashAmount,
          isOnCredit,
          creditTermWeeks: creditTermWeeks || null,
          installmentAmount: weeklyPayment || null,
          paymentMethod: cashAmount > 0 ? 'MIXED' : 'KKS_CREDIT',
        }),
      })

      const data = await res.json()
      if (data.order?.id) {
        toast.success(t('checkout.orderSuccess'))
        clearCart()
        router.push(`/pesanan/${data.order.id}`)
      } else {
        toast.error(data.message || t('checkout.orderFailed'))
      }
    } catch {
      toast.error(t('checkout.orderFailed'))
    } finally {
      setSubmitting(false)
    }
  }

  if (!isAuthenticated || items.length === 0) return null

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">
        {t('checkout.title')}
      </h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>{t('checkout.orderSummary')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {items.map((item) => {
                const price =
                  item.product.discountPrice || item.product.price
                return (
                  <div
                    key={item.product.id}
                    className="flex items-center gap-3"
                  >
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-lg">
                      <ImageWithFallback
                        src={item.product.images?.[0] || ''}
                        alt={item.product.name}
                        width={48}
                        height={48}
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.product.name}</p>
                      <p className="text-xs text-gray-500">
                        {item.quantity} x {formatCurrency(price)}
                      </p>
                    </div>
                    <span className="text-sm font-semibold">
                      {formatCurrency(price * item.quantity)}
                    </span>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('checkout.cooperative')}</CardTitle>
            </CardHeader>
            <CardContent>
              {loadingCoops ? (
                <div className="space-y-2">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              ) : (
                <div className="space-y-2">
                  {cooperatives.map((coop) => (
                    <label
                      key={coop.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors ${
                        selectedCoop === coop.id
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="cooperative"
                        value={coop.id}
                        checked={selectedCoop === coop.id}
                        onChange={() => { setSelectedCoop(coop.id); setCoopError('') }}
                        className="accent-red-600"
                      />
                      <div>
                        <p className="text-sm font-medium">{coop.name}</p>
                        <p className="text-xs text-gray-500">{coop.address}</p>
                      </div>
                    </label>
                  ))}
                </div>
              )}
              {coopError && (
                <p className="mt-2 text-xs text-destructive">{coopError}</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-start gap-3 pt-4">
              <Checkbox
                checked={termsAccepted}
                onCheckedChange={(val) => setTermsAccepted(val === true)}
                id="terms"
              />
              <Label htmlFor="terms" className="text-sm text-gray-600">
                {t('checkout.termsAccept')}
              </Label>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>{t('checkout.paymentBreakdown')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">
                  {t('cart.subtotal')}
                </span>
                <span className="text-sm font-medium">
                  {formatCurrency(totalPrice)}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">
                  {t('checkout.creditPayment')}
                </span>
                <span className="text-sm font-medium text-green-600">
                  {formatCurrency(creditAmount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">
                  {t('checkout.cashPayment')}
                </span>
                <span className="text-sm font-medium">
                  {formatCurrency(cashAmount)}
                </span>
              </div>
              {isOnCredit && creditTermWeeks > 0 && (
                <>
                  <Separator />
                  <div className="rounded-lg bg-blue-50 p-3">
                    <p className="mb-1 text-xs font-semibold text-blue-800">
                      {t('checkout.installmentPlan')}
                    </p>
                    <p className="text-sm text-blue-700">
                      {formatCurrency(weeklyPayment)} / {t('checkout.weeks')}
                    </p>
                    <p className="text-xs text-blue-600">
                      {creditTermWeeks} {t('checkout.weeks')}
                    </p>
                  </div>
                </>
              )}
              <Separator />
              <div className="flex justify-between">
                <span className="font-semibold">{t('cart.total')}</span>
                <span className="text-lg font-bold text-red-600">
                  {formatCurrency(totalPrice)}
                </span>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full bg-red-600 text-white hover:bg-red-700"
                disabled={!termsAccepted || submitting}
                onClick={() => {
                  if (!selectedCoop) {
                    setCoopError(t('validation.cooperativeRequired'))
                    return
                  }
                  setCoopError('')
                  setShowConfirm(true)
                }}
              >
                {submitting
                  ? t('checkout.processing')
                  : t('checkout.confirmOrder')}
              </Button>
              <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Konfirmasi Pesanan</AlertDialogTitle>
                    <AlertDialogDescription>
                      Apakah Anda yakin ingin membuat pesanan ini? Pesanan akan diproses dan tidak dapat dibatalkan.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel onClick={() => setShowConfirm(false)}>Batal</AlertDialogCancel>
                    <AlertDialogAction onClick={() => { setShowConfirm(false); handleSubmit() }}>
                      Ya, Buat Pesanan
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
