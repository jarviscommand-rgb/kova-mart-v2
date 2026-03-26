'use client'

import { useEffect, useState } from 'react'
import { useTranslation } from '@/lib/i18n'
import { createBrowserClient } from '@/lib/supabase'
import { formatDateId } from '@/lib/utils'
import type { User } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { StatusBadge } from '@/components/StatusBadge'
import { EmptyState } from '@/components/EmptyState'
import {
  Table, TableHeader, TableRow, TableHead, TableBody, TableCell,
} from '@/components/ui/table'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { Search, Users } from 'lucide-react'
import { toast } from 'sonner'

const ROLES = ['ALL', 'USER', 'ADMIN', 'SUPER_ADMIN', 'COOP_STAFF', 'MANUFACTURER'] as const

const roleBadgeColors: Record<string, string> = {
  ADMIN: 'bg-red-100 text-red-800 border-0',
  SUPER_ADMIN: 'bg-purple-100 text-purple-800 border-0',
  USER: 'bg-blue-100 text-blue-800 border-0',
  COOP_STAFF: 'bg-green-100 text-green-800 border-0',
  MANUFACTURER: 'bg-yellow-100 text-yellow-800 border-0',
}

export default function AdminUsers() {
  const { t } = useTranslation()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')

  useEffect(() => {
    const supabase = createBrowserClient()
    async function fetchUsers() {
      try {
        const { data } = await supabase
          .from('users')
          .select('*')
          .order('createdAt', { ascending: false })
        setUsers(data as unknown as User[] ?? [])
      } catch {
        toast.error(t('admin.loadFailed'))
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  const filtered = users.filter((u) => {
    const matchesSearch =
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.nik.includes(search)
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter
    return matchesSearch && matchesRole
  })

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('admin.users')}</h1>
        <Card><CardContent className="pt-4"><Skeleton className="h-96 w-full" /></CardContent></Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{t('admin.users')}</h1>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder={t('admin.search')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8"
            />
          </div>
          <Select value={roleFilter} onValueChange={(v) => setRoleFilter(v ?? 'ALL')}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder={t('admin.role')} />
            </SelectTrigger>
            <SelectContent>
              {ROLES.map((role) => (
                <SelectItem key={role} value={role}>
                  {role === 'ALL' ? t('common.all') : role}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <CardContent>
          {filtered.length === 0 ? (
            <EmptyState
              icon={<Users className="size-12" />}
              title={t('admin.noUsers')}
            />
          ) : (
            <div className="overflow-x-auto"><Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('admin.name')}</TableHead>
                  <TableHead>{t('admin.email')}</TableHead>
                  <TableHead>{t('admin.phone')}</TableHead>
                  <TableHead>{t('admin.nik')}</TableHead>
                  <TableHead>{t('admin.role')}</TableHead>
                  <TableHead>{t('admin.status')}</TableHead>
                  <TableHead>{t('admin.joined')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.fullName}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.phoneNumber}</TableCell>
                    <TableCell className="font-mono text-xs">{user.nik}</TableCell>
                    <TableCell>
                      <Badge className={roleBadgeColors[user.role] || 'bg-gray-100 text-gray-800 border-0'}>
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell><StatusBadge status={user.status} /></TableCell>
                    <TableCell>{formatDateId(user.createdAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table></div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
