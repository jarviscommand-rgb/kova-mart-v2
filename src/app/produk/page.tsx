'use client'

import { useState, useEffect, useMemo, useRef, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { Search, Package } from 'lucide-react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/ProductCard'
import { SkeletonCard } from '@/components/SkeletonCard'
import { EmptyState } from '@/components/EmptyState'
import { useTranslation } from '@/lib/i18n'
import { createBrowserClient } from '@/lib/supabase'
import type { Product, ProductCategory } from '@/lib/types'

const CATEGORIES: { key: string; value: ProductCategory | null }[] = [
  { key: 'allCategories', value: null },
  { key: 'electronics', value: 'ELECTRONICS' },
  { key: 'phones', value: 'PHONES_TABLETS' },
  { key: 'appliances', value: 'APPLIANCES' },
  { key: 'kitchen', value: 'KITCHEN' },
]

export default function ProductsPage() {
  const { t } = useTranslation()
  const searchParams = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<ProductCategory | null>(null)
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Read category from URL params on mount
  useEffect(() => {
    const categoryParam = searchParams.get('category')
    if (categoryParam) {
      const matched = CATEGORIES.find(c => c.value === categoryParam)
      if (matched) {
        setActiveCategory(matched.value)
      }
    }
  }, [searchParams])

  // Debounce search input by 300ms
  useEffect(() => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current)
    }
    debounceTimer.current = setTimeout(() => {
      setDebouncedSearch(search)
    }, 300)
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current)
    }
  }, [search])

  // Fetch products from Supabase with search query
  const fetchProducts = useCallback(async (searchQuery: string) => {
    setLoading(true)
    try {
      const supabase = createBrowserClient()
      let query = supabase
        .from('products')
        .select('*')
        .eq('isActive', true)
        .order('createdAt', { ascending: false })

      if (searchQuery.trim()) {
        query = query.or(
          `name.ilike.%${searchQuery}%,brand.ilike.%${searchQuery}%,nameEn.ilike.%${searchQuery}%`
        )
      }

      const { data, error } = await query

      if (error) throw error
      setProducts((data as Product[]) || [])
    } catch {
      toast.error(t('errors.loadFailed'))
      setProducts([])
    } finally {
      setLoading(false)
    }
  }, [])

  // Re-fetch when debounced search changes
  useEffect(() => {
    fetchProducts(debouncedSearch)
  }, [debouncedSearch, fetchProducts])

  const filteredProducts = useMemo(() => {
    let result = products

    if (activeCategory) {
      result = result.filter((p) => p.category === activeCategory)
    }

    return result
  }, [products, activeCategory])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">
        {t('products.title')}
      </h1>

      {/* Search bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
        <Input
          type="text"
          placeholder={t('products.search')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Category filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat.key}
            variant={activeCategory === cat.value ? 'default' : 'outline'}
            size="sm"
            className={
              activeCategory === cat.value
                ? 'bg-red-600 text-white hover:bg-red-700'
                : ''
            }
            onClick={() => setActiveCategory(cat.value)}
          >
            {t(`products.${cat.key}`)}
          </Button>
        ))}
      </div>

      {/* Results count */}
      {!loading && filteredProducts.length > 0 && (
        <p className="mb-4 text-sm text-gray-500">
          {t('search.resultsCount').replace('{count}', String(filteredProducts.length))}
        </p>
      )}

      {/* Loading state */}
      {loading && (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* Products grid */}
      {!loading && filteredProducts.length > 0 && (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && filteredProducts.length === 0 && (
        <EmptyState
          icon={<Package className="size-16" />}
          title={
            debouncedSearch
              ? `${t('search.noResults')} "${debouncedSearch}"`
              : t('products.noResults')
          }
          actionLabel={
            search || activeCategory ? t('products.allCategories') : undefined
          }
          actionHref={
            search || activeCategory ? '/produk' : undefined
          }
        />
      )}
    </div>
  )
}
