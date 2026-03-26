'use client'

import { useState } from 'react'
import Link from 'next/link'
import { UserPlus, ShoppingBag, CreditCard, Building2, Calendar, ChevronDown } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

const steps = [
  { icon: UserPlus, key: 'step1' },
  { icon: ShoppingBag, key: 'step2' },
  { icon: CreditCard, key: 'step3' },
  { icon: Building2, key: 'step4' },
  { icon: Calendar, key: 'step5' },
]

const faqKeys = ['faq1', 'faq2', 'faq3', 'faq4', 'faq5']

export default function CaraKerjaPage() {
  const { t } = useTranslation()
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="mb-3 text-3xl font-bold text-gray-900">
          {t('caraKerja.title')}
        </h1>
        <p className="text-lg text-gray-600">
          {t('caraKerja.subtitle')}
        </p>
      </div>

      {/* Steps */}
      <div className="mb-16 space-y-6">
        {steps.map((step, index) => {
          const Icon = step.icon
          return (
            <Card key={step.key}>
              <CardContent className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <span className="text-lg font-bold">{index + 1}</span>
                </div>
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <Icon className="h-5 w-5 text-red-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      {t(`caraKerja.${step.key}Title`)}
                    </h3>
                  </div>
                  <p className="text-gray-600">
                    {t(`caraKerja.${step.key}Desc`)}
                  </p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Separator className="mb-16" />

      {/* FAQ Section */}
      <div className="mb-16">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
          {t('caraKerja.faqTitle')}
        </h2>
        <div className="space-y-3">
          {faqKeys.map((key, index) => (
            <div
              key={key}
              className="overflow-hidden rounded-lg border border-gray-200 bg-white"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-gray-50"
              >
                <span className="font-medium text-gray-900">
                  {t(`caraKerja.${key}Q`)}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-gray-500 transition-transform ${
                    openFaq === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === index && (
                <div className="border-t border-gray-100 px-5 py-4 text-gray-600">
                  {t(`caraKerja.${key}A`)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-xl bg-red-50 p-8 text-center">
        <h2 className="mb-3 text-xl font-bold text-gray-900">
          {t('home.cta')}
        </h2>
        <p className="mb-6 text-gray-600">
          {t('home.ctaSubtitle')}
        </p>
        <Link href="/daftar">
          <Button className="bg-red-600 px-8 py-3 text-white hover:bg-red-700">
            {t('nav.register')}
          </Button>
        </Link>
      </div>
    </div>
  )
}
