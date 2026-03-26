'use client'

import { useEffect, useState } from 'react'
import { useTranslation } from '@/lib/i18n'
import { createBrowserClient } from '@/lib/supabase'
import type { Cooperative } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { StatusBadge } from '@/components/StatusBadge'
import { EmptyState } from '@/components/EmptyState'
import {
  Table, TableHeader, TableRow, TableHead, TableBody, TableCell,
} from '@/components/ui/table'
import { Search, Building2, Eye } from 'lucide-react'

export default function AdminCooperatives() {
  const { t } = useTranslation()
  const [cooperatives, setCooperatives] = useState<Cooperative[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const supabase = createBrowserClient()
    async function fetchCooperatives() {
      try {
        const { data } = await supabase
          .from('cooperatives')
          .select('*')
          .order('createdAt', { ascending: false })
        setCooperatives(data as unknown as Cooperative[] ?? [])
      } catch {
        /* error silenced */
      } finally {
        setLoading(false)
      }
    }
    fetchCooperatives()
  }, [])

  const filtered = cooperatives.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.code.toLowerCase().includes(search.toLowerCase()) ||
    (c.address?.toLowerCase().includes(search.toLowerCase()) ?? false)
  )

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('admin.cooperatives')}</h1>
        <Card><CardContent className="pt-4"><Skeleton className="h-96 w-full" /></CardContent></Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{t('admin.cooperatives')}</h1>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder={t('admin.search')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>
      </div>

      <Card>
        <CardContent>
          {filtered.length === 0 ? (
            <EmptyState
              icon={<Building2 className="size-12" />}
              title="Tidak ada koperasi ditemukan"
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Manager</TableHead>
                  <TableHead>Staff</TableHead>
                  <TableHead>{t('admin.status')}</TableHead>
                  <TableHead>{t('admin.actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((coop) => (
                  <TableRow key={coop.id}>
                    <TableCell className="font-medium">{coop.name}</TableCell>
                    <TableCell className="font-mono text-xs">{coop.code}</TableCell>
                    <TableCell className="max-w-48 truncate">{coop.address}</TableCell>
                    <TableCell>{coop.managerName ?? '-'}</TableCell>
                    <TableCell>{coop.staffCount}</TableCell>
                    <TableCell><StatusBadge status={coop.status} /></TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon-sm">
                        <Eye className="size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
