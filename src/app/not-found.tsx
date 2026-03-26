'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FileQuestion } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <FileQuestion className="mb-4 size-16 text-gray-400" />
      <h2 className="mb-2 text-2xl font-bold text-gray-900">
        {t('errors.notFound')}
      </h2>
      <p className="mb-6 text-gray-500">
        {t('errors.notFoundDesc')}
      </p>
      <Link href="/">
        <Button className="bg-red-600 text-white hover:bg-red-700">
          {t('errors.goHome')}
        </Button>
      </Link>
    </div>
  )
}
