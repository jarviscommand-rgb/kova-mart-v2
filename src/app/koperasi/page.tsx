'use client'

import { useEffect, useState, useMemo } from 'react'
import { MapPin, Phone, Mail, User, Users, Search, Building2 } from 'lucide-react'
import { toast } from 'sonner'
import { useTranslation } from '@/lib/i18n'
import { createBrowserClient } from '@/lib/supabase'
import type { Cooperative } from '@/lib/types'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { StatusBadge } from '@/components/StatusBadge'
import { EmptyState } from '@/components/EmptyState'
import { Skeleton } from '@/components/ui/skeleton'

function CooperativeSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-5 w-48" />
      </CardHeader>
      <CardContent className="space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-24 w-full rounded-lg" />
        <Skeleton className="h-6 w-16" />
      </CardContent>
    </Card>
  )
}

export default function KoperasiPage() {
  const { t } = useTranslation()
  const [cooperatives, setCooperatives] = useState<Cooperative[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    async function fetchCooperatives() {
      try {
        const supabase = createBrowserClient()
        const { data, error } = await supabase
          .from('cooperatives')
          .select('*')
          .eq('isActive', true)
          .order('name')

        if (error) throw error
        setCooperatives(data || [])
      } catch {
        toast.error(t('errors.loadFailed'))
      } finally {
        setLoading(false)
      }
    }

    fetchCooperatives()
  }, [])

  const filtered = useMemo(() => {
    if (!search.trim()) return cooperatives
    const query = search.toLowerCase()
    return cooperatives.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.address.toLowerCase().includes(query) ||
        (c.regency && c.regency.toLowerCase().includes(query)) ||
        (c.province && c.province.toLowerCase().includes(query))
    )
  }, [cooperatives, search])

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-red-50">
          <Building2 className="size-8 text-red-600" />
        </div>
        <h1 className="mb-3 text-3xl font-bold text-gray-900">
          {t('koperasi.title')}
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-gray-600">
          {t('koperasi.subtitle')}
        </p>
      </div>

      {/* Search */}
      <div className="relative mx-auto mb-10 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input
          type="text"
          placeholder={t('koperasi.searchPlaceholder')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <CooperativeSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && filtered.length === 0 && (
        <EmptyState
          icon={<Building2 className="h-12 w-12" />}
          title={t('products.noResults')}
          description={t('koperasi.subtitle')}
        />
      )}

      {/* Cooperatives Grid */}
      {!loading && filtered.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((coop) => (
            <Card key={coop.id} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="truncate">{coop.name}</span>
                  <StatusBadge status={coop.status} />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-gray-600">
                {/* Map placeholder */}
                <div className="flex items-center justify-center rounded-lg bg-gray-100 py-6">
                  <div className="flex flex-col items-center gap-1 text-gray-400">
                    <MapPin className="size-6" />
                    <span className="text-xs">
                      {coop.regency || coop.province || t('koperasi.location')}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
                  <span>{coop.address}</span>
                </div>

                {coop.phoneNumber && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0 text-gray-400" />
                    <span>{coop.phoneNumber}</span>
                  </div>
                )}

                {coop.whatsappNumber && (
                  <a
                    href={`https://wa.me/${coop.whatsappNumber.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-green-600 hover:underline"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-green-500" />
                    <span>WhatsApp: {coop.whatsappNumber}</span>
                  </a>
                )}

                {coop.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 shrink-0 text-gray-400" />
                    <span className="truncate">{coop.email}</span>
                  </div>
                )}

                {coop.managerName && (
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 shrink-0 text-gray-400" />
                    <span>{t('koperasi.manager')}: {coop.managerName}</span>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 shrink-0 text-gray-400" />
                  <span>{t('koperasi.staff')}: {coop.staffCount} {t('koperasi.people')}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
