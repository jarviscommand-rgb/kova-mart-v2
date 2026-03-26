'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useTranslation } from '@/lib/i18n'
import { createBrowserClient } from '@/lib/supabase'
import { formatCurrency, formatDateId } from '@/lib/utils'
import type { Order, OrderStatus } from '@/lib/types'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { StatusBadge } from '@/components/StatusBadge'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import {
  Table, TableHeader, TableRow, TableHead, TableBody, TableCell,
} from '@/components/ui/table'
import { Users, ShoppingCart, DollarSign, Package, Plus, List, Database } from 'lucide-react'
import { toast } from 'sonner'

interface Stats {
  totalUsers: number
  totalOrders: number
  totalRevenue: number
  totalProducts: number
}

interface OrderStatusCount {
  status: OrderStatus
  count: number
}

interface CategoryRevenue {
  category: string
  revenue: number
}

const STATUS_COLORS: Record<string, string> = {
  INITIATED: 'bg-yellow-400',
  ACCEPTED: 'bg-blue-500',
  PROCESSED: 'bg-indigo-500',
  READY_FOR_PICKUP: 'bg-orange-500',
  PICKED_UP: 'bg-green-500',
  CANCELLED: 'bg-red-500',
}

const STATUS_CARD_COLORS: Record<string, string> = {
  INITIATED: 'bg-yellow-50 border-yellow-200 text-yellow-800',
  ACCEPTED: 'bg-blue-50 border-blue-200 text-blue-800',
  PROCESSED: 'bg-indigo-50 border-indigo-200 text-indigo-800',
  READY_FOR_PICKUP: 'bg-orange-50 border-orange-200 text-orange-800',
  PICKED_UP: 'bg-green-50 border-green-200 text-green-800',
  CANCELLED: 'bg-red-50 border-red-200 text-red-800',
}

const STATUS_LABEL_KEYS: Record<string, string> = {
  INITIATED: 'status.initiated',
  ACCEPTED: 'status.accepted',
  PROCESSED: 'status.processed',
  READY_FOR_PICKUP: 'status.readyForPickup',
  PICKED_UP: 'status.pickedUp',
  CANCELLED: 'status.cancelled',
}

export default function AdminDashboard() {
  const { t } = useTranslation()
  const [stats, setStats] = useState<Stats | null>(null)
  const [recentOrders, setRecentOrders] = useState<Order[]>([])
  const [orderStatusCounts, setOrderStatusCounts] = useState<OrderStatusCount[]>([])
  const [categoryRevenue, setCategoryRevenue] = useState<CategoryRevenue[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createBrowserClient()
    async function fetchData() {
      try {
        const [usersRes, ordersRes, productsRes, recentRes, orderItemsRes] = await Promise.all([
          supabase.from('users').select('id', { count: 'exact', head: true }),
          supabase.from('orders').select('id, finalAmount, status', { count: 'exact' }),
          supabase.from('products').select('id', { count: 'exact', head: true }),
          supabase.from('orders').select('*').order('createdAt', { ascending: false }).limit(10),
          supabase.from('order_items').select('productName, totalPrice'),
        ])
        const revenue = ordersRes.data?.reduce((sum, o) => sum + (o.finalAmount || 0), 0) ?? 0
        setStats({
          totalUsers: usersRes.count ?? 0,
          totalOrders: ordersRes.count ?? 0,
          totalRevenue: revenue,
          totalProducts: productsRes.count ?? 0,
        })
        setRecentOrders(recentRes.data as unknown as Order[] ?? [])

        // Calculate order status distribution
        const statusMap = new Map<OrderStatus, number>()
        ordersRes.data?.forEach((o) => {
          const s = o.status as OrderStatus
          statusMap.set(s, (statusMap.get(s) || 0) + 1)
        })
        const statusCounts: OrderStatusCount[] = []
        for (const [status, count] of statusMap.entries()) {
          statusCounts.push({ status, count })
        }
        setOrderStatusCounts(statusCounts)

        // Calculate revenue by category (from order items product names - simplified grouping)
        // We'll fetch products to map names to categories
        const productsDataRes = await supabase.from('products').select('name, category, price')
        const productCategoryMap = new Map<string, string>()
        productsDataRes.data?.forEach((p) => {
          productCategoryMap.set(p.name, p.category)
        })

        const catRevMap = new Map<string, number>()
        orderItemsRes.data?.forEach((item) => {
          const cat = productCategoryMap.get(item.productName) || 'OTHER'
          catRevMap.set(cat, (catRevMap.get(cat) || 0) + (item.totalPrice || 0))
        })
        const catRevArr: CategoryRevenue[] = []
        for (const [category, rev] of catRevMap.entries()) {
          catRevArr.push({ category, revenue: rev })
        }
        catRevArr.sort((a, b) => b.revenue - a.revenue)
        setCategoryRevenue(catRevArr)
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

  const maxRevenue = categoryRevenue.length > 0 ? Math.max(...categoryRevenue.map(c => c.revenue)) : 1
  const CATEGORY_BAR_COLORS: Record<string, string> = {
    ELECTRONICS: 'bg-blue-500',
    PHONES_TABLETS: 'bg-purple-500',
    APPLIANCES: 'bg-green-500',
    KITCHEN: 'bg-orange-500',
    OTHER: 'bg-gray-400',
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

      {/* Order Status Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>{t('adminDashboard.orderStatus')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(Object.keys(STATUS_LABEL_KEYS) as OrderStatus[]).map((status) => {
              const found = orderStatusCounts.find(s => s.status === status)
              const count = found?.count ?? 0
              return (
                <div
                  key={status}
                  className={`flex items-center justify-between rounded-lg border p-3 ${STATUS_CARD_COLORS[status] || 'bg-gray-50 border-gray-200'}`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`size-3 rounded-full ${STATUS_COLORS[status] || 'bg-gray-400'}`} />
                    <span className="text-sm font-medium">{t(STATUS_LABEL_KEYS[status])}</span>
                  </div>
                  <span className="text-xl font-bold">{count}</span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Revenue by Category - CSS bar chart */}
      {categoryRevenue.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>{t('adminDashboard.revenueByCategory')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {categoryRevenue.map((cat) => {
                const widthPercent = Math.max((cat.revenue / maxRevenue) * 100, 2)
                return (
                  <div key={cat.category}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="font-medium text-gray-700">{cat.category}</span>
                      <span className="text-gray-500">{formatCurrency(cat.revenue)}</span>
                    </div>
                    <div className="h-6 w-full overflow-hidden rounded-md bg-gray-100">
                      <div
                        className={`h-full rounded-md transition-all ${CATEGORY_BAR_COLORS[cat.category] || 'bg-gray-400'}`}
                        style={{ width: `${widthPercent}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>{t('adminDashboard.quickActions')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin/produk">
              <Button className="gap-2 bg-red-600 text-white hover:bg-red-700">
                <Plus className="size-4" />
                {t('adminDashboard.addProduct')}
              </Button>
            </Link>
            <Link href="/admin/pesanan">
              <Button variant="outline" className="gap-2">
                <List className="size-4" />
                {t('adminDashboard.viewAllOrders')}
              </Button>
            </Link>
            <Button
              variant="outline"
              className="gap-2"
              onClick={async () => {
                try {
                  const res = await fetch('/api/seed', { method: 'POST' })
                  if (res.ok) {
                    toast.success(t('toast.seedSuccess'))
                    window.location.reload()
                  } else {
                    toast.error(t('toast.seedFailed'))
                  }
                } catch {
                  toast.error(t('toast.seedFailed'))
                }
              }}
            >
              <Database className="size-4" />
              {t('adminDashboard.seedDemoData')}
            </Button>
          </div>
        </CardContent>
      </Card>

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
