'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ShoppingCart, ArrowLeft, CheckCircle, Shield, ChevronLeft, ChevronRight } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { ImageWithFallback } from '@/components/ImageWithFallback'
import { ProductCard } from '@/components/ProductCard'
import { useTranslation } from '@/lib/i18n'
import { useCart } from '@/lib/cart-store'
import { createBrowserClient } from '@/lib/supabase'
import { formatCurrency } from '@/lib/utils'
import type { Product } from '@/lib/types'

const MIN_WEEKS = 4
const MAX_WEEKS = 24
const STEP = 4

export default function ProductDetailPage() {
  const { t } = useTranslation()
  const { addItem } = useCart()
  const params = useParams()
  const id = params.id as string

  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedWeeks, setSelectedWeeks] = useState(8)
  const [added, setAdded] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true)
      setSelectedImage(0)
      try {
        const supabase = createBrowserClient()
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single()

        if (error) throw error
        const prod = data as Product
        setProduct(prod)

        // Fetch related products from same category
        const { data: related } = await supabase
          .from('products')
          .select('*')
          .eq('category', prod.category)
          .eq('isActive', true)
          .neq('id', prod.id)
          .limit(4)

        setRelatedProducts((related as Product[]) || [])
      } catch {
        toast.error(t('errors.loadFailed'))
        setProduct(null)
      } finally {
        setLoading(false)
      }
    }
    if (id) fetchProduct()
  }, [id])

  function handleAddToCart() {
    if (!product) return
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const imageCount = product?.images?.length ?? 0

  function prevImage() {
    setSelectedImage((prev) => (prev === 0 ? imageCount - 1 : prev - 1))
  }

  function nextImage() {
    setSelectedImage((prev) => (prev === imageCount - 1 ? 0 : prev + 1))
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Skeleton className="mb-6 h-8 w-32" />
        <div className="grid gap-8 md:grid-cols-2">
          <Skeleton className="aspect-square w-full rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-10 w-40" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <h2 className="mb-2 text-xl font-semibold">{t('errors.notFound')}</h2>
        <Link href="/produk">
          <Button variant="outline">
            <ArrowLeft className="mr-2 size-4" />
            {t('common.back')}
          </Button>
        </Link>
      </div>
    )
  }

  const price = product.discountPrice || product.price
  const hasDiscount = !!product.discountPrice
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discountPrice!) / product.price) * 100)
    : 0
  const inStock = product.stockQuantity > 0

  const weeklyPayment = Math.ceil(price / selectedWeeks)
  const totalPayment = weeklyPayment * selectedWeeks
  const weekSteps = Array.from(
    { length: (MAX_WEEKS - MIN_WEEKS) / STEP + 1 },
    (_, i) => MIN_WEEKS + i * STEP
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Back link */}
      <Link
        href="/produk"
        className="mb-6 inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="mr-1 size-4" />
        {t('common.back')}
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Image section */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
            <ImageWithFallback
              src={product.images?.[selectedImage] || product.images?.[0] || ''}
              alt={product.name}
              fill
              className="object-contain p-6"
              sizes="(max-width: 768px) 100vw, 50vw"
              category={product.category}
            />
            {hasDiscount && (
              <Badge className="absolute top-3 left-3 bg-red-600 text-white">
                -{discountPercent}%
              </Badge>
            )}

            {/* Arrow navigation */}
            {imageCount > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-white/80 p-1.5 shadow-md transition-colors hover:bg-white"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="size-5 text-gray-700" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-white/80 p-1.5 shadow-md transition-colors hover:bg-white"
                  aria-label="Next image"
                >
                  <ChevronRight className="size-5 text-gray-700" />
                </button>
              </>
            )}
          </div>

          {/* Image counter */}
          {imageCount > 1 && (
            <p className="mt-2 text-center text-xs text-gray-400">
              {selectedImage + 1}/{imageCount}
            </p>
          )}

          {/* Thumbnail strip */}
          {product.images && product.images.length > 1 && (
            <div className="mt-2 flex gap-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative size-16 overflow-hidden rounded-lg border-2 ${
                    idx === selectedImage ? 'border-red-600' : 'border-gray-200'
                  }`}
                >
                  <ImageWithFallback
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    fill
                    className="object-contain p-1"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <div>
          <Badge variant="secondary" className="mb-2">
            {product.brand}
          </Badge>
          <h1 className="mb-4 text-2xl font-bold text-gray-900">
            {product.name}
          </h1>

          {/* Price */}
          <div className="mb-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-red-600">
              {formatCurrency(price)}
            </span>
            {hasDiscount && (
              <span className="text-lg text-gray-400 line-through">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          {/* Stock status */}
          <div className="mb-4">
            {inStock ? (
              <span className="inline-flex items-center gap-1 text-sm text-green-600">
                <CheckCircle className="size-4" />
                {product.stockQuantity} {t('product.stock')} {t('product.available')}
              </span>
            ) : (
              <Badge variant="destructive">{t('product.outOfStock')}</Badge>
            )}
          </div>

          <Separator className="my-4" />

          {/* Description */}
          <div className="mb-6">
            <h3 className="mb-2 font-semibold text-gray-900">
              {t('product.description')}
            </h3>
            <p className="text-sm leading-relaxed text-gray-600">
              {product.description || '-'}
            </p>
          </div>

          {/* Certification badges */}
          <div className="mb-6 flex flex-wrap gap-2">
            {product.halalCertified && (
              <Badge variant="outline" className="gap-1 border-green-300 text-green-700">
                <Shield className="size-3" />
                {t('product.halalCert')}
              </Badge>
            )}
            {product.bpomCertified && (
              <Badge variant="outline" className="gap-1 border-blue-300 text-blue-700">
                <Shield className="size-3" />
                {t('product.bpomCert')}
              </Badge>
            )}
            {product.sniCertified && (
              <Badge variant="outline" className="gap-1 border-yellow-300 text-yellow-700">
                <Shield className="size-3" />
                {t('product.sniCert')}
              </Badge>
            )}
          </div>

          <Separator className="my-4" />

          {/* Installment calculator */}
          <div className="mb-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">
                {t('installment.title')}
              </h3>
              <Badge className="border-0 bg-green-100 text-green-700">
                {t('installment.zeroInterest')}
              </Badge>
            </div>

            {/* Slider */}
            <div className="mb-4 rounded-lg border border-gray-200 bg-gray-50 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-gray-600">{t('installment.selectedPlan')}</span>
                <span className="text-lg font-bold text-red-600">
                  {selectedWeeks} {t('installment.weeks')}
                </span>
              </div>
              <input
                type="range"
                min={MIN_WEEKS}
                max={MAX_WEEKS}
                step={STEP}
                value={selectedWeeks}
                onChange={(e) => setSelectedWeeks(Number(e.target.value))}
                className="w-full cursor-pointer accent-red-600"
              />
              <div className="mt-1 flex justify-between text-xs text-gray-400">
                {weekSteps.map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </div>
            </div>

            {/* Payment details */}
            <div className="space-y-2 rounded-lg border border-gray-200 bg-white p-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">{t('installment.weeklyPayment')}</span>
                <span className="text-lg font-bold text-gray-900">
                  {formatCurrency(weeklyPayment)}<span className="text-sm font-normal text-gray-500">/{t('installment.perWeek')}</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">{t('installment.totalAmount')}</span>
                <span className="text-sm font-semibold text-gray-900">
                  {formatCurrency(totalPayment)}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{t('installment.breakdown')}</span>
                <span>
                  {formatCurrency(weeklyPayment)} {t('installment.breakdownFormula').replace('{weeks}', String(selectedWeeks))}
                </span>
              </div>
            </div>

            {/* Visual payment schedule bar */}
            <div className="mt-3">
              <p className="mb-2 text-xs font-medium text-gray-500">{t('installment.paymentSchedule')}</p>
              <div className="flex gap-0.5">
                {Array.from({ length: selectedWeeks }).map((_, i) => (
                  <div
                    key={i}
                    className="h-3 flex-1 rounded-sm bg-red-500 transition-all"
                    style={{ opacity: 0.3 + (0.7 * (i + 1)) / selectedWeeks }}
                    title={`${t('installment.week')} ${i + 1}: ${formatCurrency(weeklyPayment)}`}
                  />
                ))}
              </div>
              <div className="mt-1 flex justify-between text-[10px] text-gray-400">
                <span>{t('installment.week')} 1</span>
                <span>{t('installment.week')} {selectedWeeks}</span>
              </div>
            </div>
          </div>

          {/* Add to cart button */}
          <Button
            size="lg"
            className="w-full bg-red-600 text-white hover:bg-red-700"
            disabled={!inStock}
            onClick={handleAddToCart}
          >
            {added ? (
              <>
                <CheckCircle className="mr-2 size-5" />
                {t('product.added')}
              </>
            ) : (
              <>
                <ShoppingCart className="mr-2 size-5" />
                {t('product.addToCart')}
              </>
            )}
          </Button>

          {/* Delivery estimate */}
          {product.estimatedDeliveryWeeks && (
            <p className="mt-3 text-center text-sm text-gray-500">
              {t('product.estimatedWeeks')}: {product.estimatedDeliveryWeeks}{' '}
              {t('product.weeks')}
            </p>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <Separator className="mb-8" />
          <h2 className="mb-6 text-xl font-bold text-gray-900">{t('product.relatedProducts')}</h2>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {relatedProducts.map((rp) => (
              <ProductCard key={rp.id} product={rp} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
