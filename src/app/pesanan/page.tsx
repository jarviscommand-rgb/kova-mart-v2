'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useTranslation } from '@/lib/i18n'
import { useAuth } from '@/lib/auth-context'
import { createBrowserClient } from '@/lib/supabase'
import { formatCurrency, formatDateId } from '@/lib/utils'
import type { Order } from '@/lib/types'
import { StatusBadge } from '@/components/StatusBadge'
import { EmptyState } from '@/components/EmptyState'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Package, ShoppingBag, MapPin } from 'lucide-react'

export default function OrdersPage() {
  const { t } = useTranslation()
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/masuk')
    }
  }, [isAuthenticated, router])

  useEffect(() => {
    if (!user) return

    async function fetchOrders() {
      const supabase = createBrowserClient()
      const { data } = await supabase
        .from('orders')
        .select('*')
        .eq('userId', user!.id)
        .order('createdAt', { ascending: false })

      if (data) setOrders(data as Order[])
      setLoading(false)
    }

    fetchOrders()
  }, [user])

  if (!isAuthenticated) return null

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <Skeleton className="mb-6 h-8 w-48" />
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full rounded-xl" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">
        {t('pesanan.title')}
      </h1>

      {orders.length === 0 ? (
        <EmptyState
          icon={<Package className="size-16" />}
          title={t('pesanan.empty')}
          description={t('pesanan.emptyDesc')}
          actionLabel={t('pesanan.startShopping')}
          actionHref="/produk"
        />
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link key={order.id} href={`/pesanan/${order.id}`}>
              <Card className="cursor-pointer transition-shadow hover:shadow-md">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-900">
                          {order.orderNumber}
                        </span>
                        <StatusBadge status={order.status} />
                      </div>
                      <p className="text-xs text-gray-500">
                        {formatDateId(order.createdAt)}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <ShoppingBag className="size-3" />
                          {order.itemCount} {t('pesanan.items')}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="size-3" />
                          {order.cooperativeName}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">
                        {formatCurrency(order.finalAmount)}
                      </p>
                      {order.isOnCredit && (
                        <Badge variant="outline" className="mt-1 text-[10px]">
                          {t('checkout.installmentPlan')}
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
