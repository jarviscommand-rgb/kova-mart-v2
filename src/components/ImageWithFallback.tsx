'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Smartphone, Tv, UtensilsCrossed, Refrigerator, Package } from 'lucide-react'
import type { ProductCategory } from '@/lib/types'

const CATEGORY_ICONS: Record<ProductCategory, typeof Package> = {
  PHONES_TABLETS: Smartphone,
  ELECTRONICS: Tv,
  KITCHEN: UtensilsCrossed,
  APPLIANCES: Refrigerator,
}

interface ImageWithFallbackProps {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  className?: string
  sizes?: string
  category?: ProductCategory
}

export function ImageWithFallback({ src, alt, width, height, fill, className, sizes, category }: ImageWithFallbackProps) {
  const [error, setError] = useState(false)

  if (error || !src || src.trim() === '') {
    const Icon = (category && CATEGORY_ICONS[category]) || Package
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 ${className || ''}`}
        style={!fill ? { width, height } : { position: 'absolute', inset: 0 }}
      >
        <div className="flex flex-col items-center gap-2 text-gray-300">
          <Icon className="size-12" strokeWidth={1.5} />
          <span className="text-xs text-gray-400">No image</span>
        </div>
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={fill ? undefined : (width || 400)}
      height={fill ? undefined : (height || 400)}
      fill={fill}
      className={className}
      sizes={sizes}
      onError={() => setError(true)}
      unoptimized
    />
  )
}
