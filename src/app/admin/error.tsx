'use client'

import { Button } from '@/components/ui/button'
import { AlertTriangle } from 'lucide-react'

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center px-4 text-center">
      <AlertTriangle className="mb-4 size-12 text-red-500" />
      <h2 className="mb-2 text-xl font-bold text-gray-900">
        Terjadi Kesalahan
      </h2>
      <p className="mb-4 text-gray-500">
        Mohon maaf, terjadi kesalahan pada panel admin.
      </p>
      <Button onClick={reset} variant="outline">
        Coba Lagi
      </Button>
    </div>
  )
}
