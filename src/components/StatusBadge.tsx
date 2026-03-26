import { Badge } from '@/components/ui/badge'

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

const statusLabels: Record<string, string> = {
  // Order statuses
  INITIATED: 'Menunggu',
  ACCEPTED: 'Diterima',
  PROCESSED: 'Diproses',
  READY_FOR_PICKUP: 'Siap Diambil',
  PICKED_UP: 'Sudah Diambil',
  CANCELLED: 'Dibatalkan',
  EXPIRED: 'Kadaluarsa',
  // User statuses
  ACTIVE: 'Aktif',
  PENDING: 'Menunggu',
  VERIFIED: 'Terverifikasi',
  SUSPENDED: 'Ditangguhkan',
  BLOCKED: 'Diblokir',
  // Cooperative statuses
  INACTIVE: 'Tidak Aktif',
  // Payment statuses
  PAID: 'Lunas',
  OVERDUE: 'Terlambat',
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge className={`${statusColors[status] || 'bg-gray-100 text-gray-800'} border-0`}>
      {statusLabels[status] || status}
    </Badge>
  )
}
