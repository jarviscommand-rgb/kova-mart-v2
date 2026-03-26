'use client'

import { useEffect, useState } from 'react'
import { useTranslation } from '@/lib/i18n'
import { createBrowserClient } from '@/lib/supabase'
import { formatCurrency, formatDateId } from '@/lib/utils'
import type { Order, OrderStatus } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { StatusBadge } from '@/components/StatusBadge'
import { EmptyState } from '@/components/EmptyState'
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from '@/components/ui/select'
import {
  Table, TableHeader, TableRow, TableHead, TableBody, TableCell,
} from '@/components/ui/table'
import { Search, ShoppingCart } from 'lucide-react'
import { toast } from 'sonner'

const ORDER_STATUSES: OrderStatus[] = [
  'INITIATED', 'ACCEPTED', 'PROCESSED', 'READY_FOR_PICKUP', 'PICKED_UP', 'CANCELLED', 'EXPIRED',
]

export default function AdminOrders() {
  const { t } = useTranslation()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('ALL')

  async function fetchOrders() {
    const supabase = createBrowserClient()
    try {
      const { data } = await supabase
        .from('orders')
        .select('*')
        .order('createdAt', { ascending: false })
      setOrders(data as unknown as Order[] ?? [])
    } catch {
      toast.error(t('admin.loadFailed'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchOrders() }, [])

  async function handleStatusChange(orderId: string, newStatus: string) {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      if (!res.ok) {
        toast.error(t('admin.statusUpdateFailed'))
        return
      }
      toast.success(t('admin.statusUpdated'))
      fetchOrders()
    } catch {
      toast.error(t('admin.statusUpdateFailed'))
    }
  }

  const filtered = orders.filter((o) => {
    const matchesSearch = o.orderNumber.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === 'ALL' || o.status === statusFilter
    return matchesSearch && matchesStatus
  })

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('admin.orders')}</h1>
        <Card><CardContent className="pt-4"><Skeleton className="h-96 w-full" /></CardContent></Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">{t('admin.orders')}</h1>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder={t('admin.search')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? 'ALL')}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder={t('admin.filter')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">{t('common.all')}</SelectItem>
            {ORDER_STATUSES.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent>
          {filtered.length === 0 ? (
            <EmptyState
              icon={<ShoppingCart className="size-12" />}
              title={t('admin.noOrders')}
            />
          ) : (
            <div className="overflow-x-auto"><Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('admin.orderNumber')}</TableHead>
                  <TableHead>{t('admin.customer')}</TableHead>
                  <TableHead>{t('admin.amount')}</TableHead>
                  <TableHead>{t('admin.status')}</TableHead>
                  <TableHead>{t('admin.updateStatus')}</TableHead>
                  <TableHead>{t('admin.date')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono text-xs font-medium">
                      {order.orderNumber}
                    </TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>{formatCurrency(order.finalAmount)}</TableCell>
                    <TableCell><StatusBadge status={order.status} /></TableCell>
                    <TableCell>
                      <Select
                        value={order.status}
                        onValueChange={(v) => v && handleStatusChange(order.id, v)}
                      >
                        <SelectTrigger className="h-8 w-40 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ORDER_STATUSES.map((s) => (
                            <SelectItem key={s} value={s}>{s}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>{formatDateId(order.createdAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table></div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
