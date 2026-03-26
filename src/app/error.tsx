'use client'

import { useTranslation } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import { AlertTriangle } from 'lucide-react'

export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <AlertTriangle className="mb-4 size-16 text-red-500" />
      <h2 className="mb-2 text-2xl font-bold text-gray-900">
        {t('errors.general')}
      </h2>
      <p className="mb-6 text-gray-500">
        Mohon maaf, terjadi kesalahan. Silakan coba lagi.
      </p>
      <Button onClick={reset} className="bg-red-600 text-white hover:bg-red-700">
        {t('errors.tryAgain')}
      </Button>
    </div>
  )
}
