'use client'

import { useEffect, useState } from 'react'
import { useTranslation } from '@/lib/i18n'
import { createBrowserClient } from '@/lib/supabase'
import { formatCurrency, formatDateId } from '@/lib/utils'
import type { Order } from '@/lib/types'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { StatusBadge } from '@/components/StatusBadge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table, TableHeader, TableRow, TableHead, TableBody, TableCell,
} from '@/components/ui/table'
import { Users, ShoppingCart, DollarSign, Package } from 'lucide-react'
import { toast } from 'sonner'

interface Stats {
  totalUsers: number
  totalOrders: number
  totalRevenue: number
  totalProducts: number
}

export default function AdminDashboard() {
  const { t } = useTranslation()
  const [stats, setStats] = useState<Stats | null>(null)
  const [recentOrders, setRecentOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createBrowserClient()
    async function fetchData() {
      try {
        const [usersRes, ordersRes, productsRes, recentRes] = await Promise.all([
          supabase.from('users').select('id', { count: 'exact', head: true }),
          supabase.from('orders').select('id, finalAmount', { count: 'exact' }),
          supabase.from('products').select('id', { count: 'exact', head: true }),
          supabase.from('orders').select('*').order('createdAt', { ascending: false }).limit(10),
        ])
        const revenue = ordersRes.data?.reduce((sum, o) => sum + (o.finalAmount || 0), 0) ?? 0
        setStats({
          totalUsers: usersRes.count ?? 0,
          totalOrders: ordersRes.count ?? 0,
          totalRevenue: revenue,
          totalProducts: productsRes.count ?? 0,
        })
        setRecentOrders(recentRes.data as unknown as Order[] ?? [])
      } catch {
        toast.error(t('admin.loadFailed'))
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const statCards = [
    { label: t('admin.totalUsers'), value: stats?.totalUsers ?? 0, icon: Users, color: 'text-blue-600 bg-blue-50' },
    { label: t('admin.totalOrders'), value: stats?.totalOrders ?? 0, icon: ShoppingCart, color: 'text-green-600 bg-green-50' },
    { label: t('admin.totalRevenue'), value: formatCurrency(stats?.totalRevenue ?? 0), icon: DollarSign, color: 'text-yellow-600 bg-yellow-50' },
    { label: t('admin.totalProducts'), value: stats?.totalProducts ?? 0, icon: Package, color: 'text-purple-600 bg-purple-50' },
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('admin.dashboard')}</h1>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}><CardContent className="pt-4"><Skeleton className="h-20 w-full" /></CardContent></Card>
          ))}
        </div>
        <Card><CardContent className="pt-4"><Skeleton className="h-64 w-full" /></CardContent></Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">{t('admin.dashboard')}</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon
          return (
            <Card key={card.label}>
              <CardContent className="flex items-center gap-4 pt-4">
                <div className={`flex size-12 items-center justify-center rounded-lg ${card.color}`}>
                  <Icon className="size-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{card.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('admin.recent')} {t('admin.orders')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto"><Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('admin.orderNumber')}</TableHead>
                <TableHead>{t('admin.customer')}</TableHead>
                <TableHead>{t('admin.amount')}</TableHead>
                <TableHead>{t('admin.status')}</TableHead>
                <TableHead>{t('admin.date')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.orderNumber}</TableCell>
                  <TableCell>{order.customerName}</TableCell>
                  <TableCell>{formatCurrency(order.finalAmount)}</TableCell>
                  <TableCell><StatusBadge status={order.status} /></TableCell>
                  <TableCell>{formatDateId(order.createdAt)}</TableCell>
                </TableRow>
              ))}
              {recentOrders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                    {t('admin.noOrders')}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table></div>
        </CardContent>
      </Card>
    </div>
  )
}
