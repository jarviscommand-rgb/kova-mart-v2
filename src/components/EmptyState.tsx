import { Button } from '@/components/ui/button'
import Link from 'next/link'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  icon?: ReactNode
  title: string
  description?: string
  actionLabel?: string
  actionHref?: string
}

export function EmptyState({ icon, title, description, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {icon && <div className="mb-4 text-gray-300">{icon}</div>}
      <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
      {description && <p className="mb-6 max-w-md text-sm text-gray-500">{description}</p>}
      {actionLabel && actionHref && (
        <Link href={actionHref}>
          <Button className="bg-red-600 text-white hover:bg-red-700">{actionLabel}</Button>
        </Link>
      )}
    </div>
  )
}
