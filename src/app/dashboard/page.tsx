'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useTranslation } from '@/lib/i18n'
import { useAuth } from '@/lib/auth-context'
import { createBrowserClient } from '@/lib/supabase'
import { formatCurrency, formatDateId } from '@/lib/utils'
import type { Order, CreditProfile } from '@/lib/types'
import { StatusBadge } from '@/components/StatusBadge'
import { EmptyState } from '@/components/EmptyState'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export default function DashboardPage() {
  const { t } = useTranslation()
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [credit, setCredit] = useState<CreditProfile | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/masuk')
    }
  }, [isAuthenticated, router])

  useEffect(() => {
    if (!user) return

    async function fetchData() {
      const supabase = createBrowserClient()

      const [creditRes, ordersRes] = await Promise.all([
        supabase
          .from('credit_profiles')
          .select('*')
          .eq('userId', user!.id)
          .single(),
        supabase
          .from('orders')
          .select('*')
          .eq('userId', user!.id)
          .order('createdAt', { ascending: false })
          .limit(5),
      ])

      if (creditRes.data) setCredit(creditRes.data as CreditProfile)
      if (ordersRes.data) setOrders(ordersRes.data as Order[])
      setLoading(false)
    }

    fetchData()
  }, [user])

  if (!isAuthenticated) return null

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <Skeleton className="mb-6 h-8 w-64" />
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
        <Skeleton className="mb-4 h-6 w-48" />
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="mb-3 h-16 w-full rounded-xl" />
        ))}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">
        {t('dashboard.welcome')}, {user?.fullName}
      </h1>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-gray-500">
              {t('dashboard.availableCredit')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(credit?.availableCredit ?? 0)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-gray-500">
              {t('dashboard.monthlyAllocation')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-600">
              {formatCurrency(credit?.monthlyAllocation ?? 0)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-gray-500">
              {t('dashboard.totalSpent')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(credit?.usedCredit ?? 0)}
            </p>
          </CardContent>
        </Card>
      </div>

      <Separator className="my-6" />

      <h2 className="mb-4 text-lg font-semibold text-gray-900">
        {t('dashboard.orderHistory')}
      </h2>

      {orders.length === 0 ? (
        <EmptyState
          title={t('dashboard.noOrders')}
          actionLabel={t('home.cta')}
          actionHref="/produk"
        />
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link key={order.id} href={`/pesanan/${order.id}`}>
              <Card className="cursor-pointer transition-shadow hover:shadow-md">
                <CardContent className="flex items-center justify-between py-3">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium text-gray-900">
                      {order.orderNumber}
                    </span>
                    <span className="text-xs text-gray-500">
                      {formatDateId(order.createdAt)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold">
                      {formatCurrency(order.totalAmount)}
                    </span>
                    <StatusBadge status={order.status} />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}

          <div className="pt-2 text-center">
            <Link href="/pesanan">
              <Button variant="outline">{t('dashboard.viewOrder')}</Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
