'use client'

import { MessageCircle } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'

export function WhatsAppButton() {
  const { t } = useTranslation()

  return (
    <a
      href="https://wa.me/6281234567890"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('whatsapp.support')}
      className="fixed bottom-24 right-4 z-50 flex size-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform hover:scale-110 hover:bg-green-600 md:bottom-6 md:right-6"
    >
      <MessageCircle className="size-7" />
    </a>
  )
}
