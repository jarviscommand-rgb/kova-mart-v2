'use client'

import { useTranslation } from '@/lib/i18n'

export default function Loading() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center">
      <div className="size-10 animate-spin rounded-full border-4 border-gray-200 border-t-red-600" />
      <p className="mt-4 text-sm text-gray-500">{t('common.loading')}</p>
    </div>
  )
}
