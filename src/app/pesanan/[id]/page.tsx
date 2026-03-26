'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useTranslation } from '@/lib/i18n'
import { useAuth } from '@/lib/auth-context'
import { createBrowserClient } from '@/lib/supabase'
import { formatCurrency, formatDateId } from '@/lib/utils'
import type { Order, OrderItem, OrderStatus } from '@/lib/types'
import { StatusBadge } from '@/components/StatusBadge'
import { ImageWithFallback } from '@/components/ImageWithFallback'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, Check, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'

const TIMELINE_STEPS: { status: OrderStatus; labelKey: string; descId: string; descEn: string }[] = [
  { status: 'INITIATED', labelKey: 'order.statusInitiated', descId: 'Pesanan telah dibuat dan menunggu konfirmasi', descEn: 'Order created and awaiting confirmation' },
  { status: 'ACCEPTED', labelKey: 'order.statusAccepted', descId: 'Pesanan diterima oleh koperasi', descEn: 'Order accepted by cooperative' },
  { status: 'PROCESSED', labelKey: 'order.statusProcessed', descId: 'Pesanan sedang diproses dan disiapkan', descEn: 'Order is being prepared' },
  { status: 'READY_FOR_PICKUP', labelKey: 'order.statusReadyForPickup', descId: 'Pesanan siap diambil di koperasi', descEn: 'Order ready for pickup at cooperative' },
  { status: 'PICKED_UP', labelKey: 'order.statusPickedUpDone', descId: 'Pesanan telah selesai diambil', descEn: 'Order has been picked up' },
]

function getStepIndex(status: OrderStatus): number {
  const idx = TIMELINE_STEPS.findIndex(s => s.status === status)
  return idx >= 0 ? idx : -1
}

export default function OrderDetailPage() {
  const { t } = useTranslation()
  const { isAuthenticated } = useAuth()
  const router = useRouter()
  const params = useParams()
  const orderId = params.id as string

  const [order, setOrder] = useState<Order | null>(null)
  const [orderItems, setOrderItems] = useState<OrderItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/masuk')
    }
  }, [isAuthenticated, router])

  useEffect(() => {
    if (!orderId) return

    async function fetchOrder() {
      const supabase = createBrowserClient()

      const [orderRes, itemsRes] = await Promise.all([
        supabase.from('orders').select('*').eq('id', orderId).single(),
        supabase
          .from('order_items')
          .select('*')
          .eq('orderId', orderId),
      ])

      if (orderRes.error || !orderRes.data) {
        setError(true)
        setLoading(false)
        return
      }

      setOrder(orderRes.data as Order)
      if (itemsRes.data) setOrderItems(itemsRes.data as OrderItem[])
      setLoading(false)
    }

    fetchOrder()
  }, [orderId])

  if (!isAuthenticated) return null

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <Skeleton className="mb-6 h-8 w-48" />
        <Skeleton className="mb-4 h-40 w-full rounded-xl" />
        <Skeleton className="mb-4 h-32 w-full rounded-xl" />
        <Skeleton className="h-32 w-full rounded-xl" />
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 text-center">
        <h2 className="mb-2 text-xl font-bold text-gray-900">
          {t('errors.notFound')}
        </h2>
        <p className="mb-4 text-gray-500">{t('errors.general')}</p>
        <Link href="/dashboard">
          <Button variant="outline">{t('common.back')}</Button>
        </Link>
      </div>
    )
  }

  const currentStepIndex = getStepIndex(order.status)
  const isCancelled = order.status === 'CANCELLED' || order.status === 'EXPIRED'

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Link
        href="/dashboard"
        className="mb-6 inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="size-4" />
        {t('common.back')}
      </Link>

      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {t('order.title')}
          </h1>
          <p className="text-sm text-gray-500">
            {t('order.orderNumber')}: {order.orderNumber}
          </p>
          <p className="text-sm text-gray-500">
            {t('order.orderDate')}: {formatDateId(order.createdAt)}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {/* Cancelled / Expired Alert */}
      {isCancelled && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-red-600" />
          <div>
            <h3 className="font-semibold text-red-800">
              {order.status === 'CANCELLED' ? 'Pesanan Dibatalkan' : 'Pesanan Kedaluwarsa'}
            </h3>
            <p className="mt-1 text-sm text-red-700">
              {order.status === 'CANCELLED'
                ? 'Pesanan ini telah dibatalkan. Hubungi koperasi untuk informasi lebih lanjut.'
                : 'Pesanan ini telah melewati batas waktu pengambilan.'}
            </p>
          </div>
        </div>
      )}

      {/* Order Status Timeline - Vertical */}
      {!isCancelled && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>{t('order.timeline')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative ml-1">
              {TIMELINE_STEPS.map((step, idx) => {
                const isCompleted = idx < currentStepIndex
                const isCurrent = idx === currentStepIndex
                const isFuture = idx > currentStepIndex
                const isLast = idx === TIMELINE_STEPS.length - 1

                return (
                  <div key={step.status} className="relative flex gap-4 pb-8 last:pb-0">
                    {/* Vertical line */}
                    {!isLast && (
                      <div
                        className={cn(
                          'absolute left-[15px] top-8 h-[calc(100%-16px)] w-0.5',
                          isCompleted ? 'bg-green-500' : 'bg-gray-200'
                        )}
                      />
                    )}

                    {/* Circle */}
                    <div className="relative z-10 shrink-0">
                      <div
                        className={cn(
                          'flex size-8 items-center justify-center rounded-full border-2',
                          isCompleted && 'border-green-500 bg-green-500 text-white',
                          isCurrent && 'border-red-500 bg-red-500 text-white animate-pulse',
                          isFuture && 'border-gray-300 bg-white text-gray-400'
                        )}
                      >
                        {isCompleted ? (
                          <Check className="size-4" />
                        ) : (
                          <span className="text-xs font-bold">{idx + 1}</span>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="pt-1">
                      <p
                        className={cn(
                          'text-sm font-semibold',
                          isCompleted && 'text-green-700',
                          isCurrent && 'text-red-700',
                          isFuture && 'text-gray-400'
                        )}
                      >
                        {t(step.labelKey)}
                      </p>
                      <p
                        className={cn(
                          'mt-0.5 text-xs',
                          isFuture ? 'text-gray-300' : 'text-gray-500'
                        )}
                      >
                        {step.descId}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>{t('order.pickupCode')}</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="font-mono text-2xl font-bold sm:text-4xl tracking-widest text-red-600">
            {order.pickupAuthCode}
          </p>
          <p className="mt-2 text-sm text-gray-500">
            {t('order.cooperative')}: {order.cooperativeName}
          </p>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>{t('order.items')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {orderItems.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-lg">
                <ImageWithFallback
                  src={item.productImage || ''}
                  alt={item.productName}
                  width={56}
                  height={56}
                  className="size-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{item.productName}</p>
                <p className="text-xs text-gray-500">
                  {item.quantity} x {formatCurrency(item.unitPrice)}
                </p>
              </div>
              <span className="text-sm font-semibold">
                {formatCurrency(item.finalPrice)}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('checkout.paymentBreakdown')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">
              {t('order.totalAmount')}
            </span>
            <span className="text-sm font-medium">
              {formatCurrency(order.finalAmount)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">
              {t('order.creditUsed')}
            </span>
            <span className="text-sm font-medium text-green-600">
              {formatCurrency(order.creditAmount)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">
              {t('order.cashPaid')}
            </span>
            <span className="text-sm font-medium">
              {formatCurrency(order.cashAmount)}
            </span>
          </div>

          {order.isOnCredit && order.installmentAmount && order.creditTermWeeks && (
            <>
              <Separator />
              <div className="rounded-lg bg-blue-50 p-4">
                <h4 className="mb-2 text-sm font-semibold text-blue-800">
                  {t('order.repaymentPlan')}
                </h4>
                <div className="flex justify-between">
                  <span className="text-sm text-blue-700">
                    {t('order.weeklyPayment')}
                  </span>
                  <span className="text-sm font-medium text-blue-800">
                    {formatCurrency(order.installmentAmount)}
                  </span>
                </div>
                <div className="mt-1 flex justify-between">
                  <span className="text-sm text-blue-700">
                    {t('order.remainingWeeks')}
                  </span>
                  <span className="text-sm font-medium text-blue-800">
                    {order.creditTermWeeks} {t('checkout.weeks')}
                  </span>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
