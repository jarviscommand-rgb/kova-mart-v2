'use client'

import { Badge } from '@/components/ui/badge'
import { useTranslation } from '@/lib/i18n'

const statusColors: Record<string, string> = {
  // Order statuses
  INITIATED: 'bg-yellow-100 text-yellow-800',
  ACCEPTED: 'bg-blue-100 text-blue-800',
  PROCESSED: 'bg-indigo-100 text-indigo-800',
  READY_FOR_PICKUP: 'bg-orange-100 text-orange-800',
  PICKED_UP: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
  EXPIRED: 'bg-gray-100 text-gray-500',
  // User statuses
  ACTIVE: 'bg-green-100 text-green-800',
  PENDING: 'bg-yellow-100 text-yellow-800',
  VERIFIED: 'bg-blue-100 text-blue-800',
  SUSPENDED: 'bg-orange-100 text-orange-800',
  BLOCKED: 'bg-red-100 text-red-800',
  // Cooperative statuses
  INACTIVE: 'bg-gray-100 text-gray-600',
  // Payment statuses
  PAID: 'bg-green-100 text-green-800',
  OVERDUE: 'bg-red-100 text-red-800',
}

const statusKeyMap: Record<string, string> = {
  INITIATED: 'status.initiated',
  ACCEPTED: 'status.accepted',
  PROCESSED: 'status.processed',
  READY_FOR_PICKUP: 'status.readyForPickup',
  PICKED_UP: 'status.pickedUp',
  CANCELLED: 'status.cancelled',
  EXPIRED: 'status.expired',
  ACTIVE: 'status.active',
  PENDING: 'status.pending',
  VERIFIED: 'status.verified',
  SUSPENDED: 'status.suspended',
  BLOCKED: 'status.blocked',
  INACTIVE: 'status.inactive',
  PAID: 'status.paid',
  OVERDUE: 'status.overdue',
}

export function StatusBadge({ status }: { status: string }) {
  const { t } = useTranslation()

  const key = statusKeyMap[status]
  const label = key ? t(key) : status

  return (
    <Badge className={`${statusColors[status] || 'bg-gray-100 text-gray-800'} border-0`}>
      {label}
    </Badge>
  )
}
