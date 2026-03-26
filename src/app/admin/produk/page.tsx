'use client'

import { useEffect, useState } from 'react'
import { useTranslation } from '@/lib/i18n'
import { createBrowserClient } from '@/lib/supabase'
import { formatCurrency } from '@/lib/utils'
import type { Product, ProductCategory } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import { Checkbox } from '@/components/ui/checkbox'
import { EmptyState } from '@/components/EmptyState'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog'
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from '@/components/ui/select'
import {
  Table, TableHeader, TableRow, TableHead, TableBody, TableCell,
} from '@/components/ui/table'
import { Search, Pencil, Package, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

const CATEGORIES = ['ELECTRONICS', 'APPLIANCES', 'KITCHEN', 'PHONES_TABLETS'] as const

const emptyProduct = {
  name: '', nameEn: '', description: '', descriptionEn: '',
  sku: '', category: 'ELECTRONICS' as ProductCategory, brand: '', price: 0,
  discountPrice: null as number | null, stockQuantity: 0,
  images: [] as string[], isFeatured: false, isActive: true,
  manufacturerId: '',
}

export default function AdminProducts() {
  const { t } = useTranslation()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null)
  const [form, setForm] = useState(emptyProduct)
  const [imagesText, setImagesText] = useState('')
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  async function fetchProducts() {
    const supabase = createBrowserClient()
    try {
      const { data } = await supabase
        .from('products')
        .select('*')
        .order('createdAt', { ascending: false })
      setProducts(data as unknown as Product[] ?? [])
    } catch {
      toast.error(t('admin.loadFailed'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchProducts() }, [])

  function openAdd() {
    setEditingProduct(null)
    setForm(emptyProduct)
    setImagesText('')
    setFormErrors({})
    setDialogOpen(true)
  }

  function openEdit(product: Product) {
    setEditingProduct(product)
    setForm({
      name: product.name,
      nameEn: product.nameEn || '',
      description: product.description || '',
      descriptionEn: product.descriptionEn || '',
      sku: product.sku,
      category: product.category,
      brand: product.brand,
      price: product.price,
      discountPrice: product.discountPrice,
      stockQuantity: product.stockQuantity,
      images: product.images || [],
      isFeatured: product.isFeatured,
      isActive: product.isActive,
      manufacturerId: product.manufacturerId,
    })
    setImagesText((product.images || []).join(', '))
    setFormErrors({})
    setDialogOpen(true)
  }

  async function handleSave() {
    const errors: Record<string, string> = {}
    if (!form.name.trim()) errors.name = t('validation.nameRequired')
    if (!form.sku.trim()) errors.sku = t('validation.skuRequired')
    if (!form.brand.trim()) errors.brand = t('validation.brandRequired')
    if (!form.price || Number(form.price) <= 0) errors.price = t('validation.priceRequired')
    if (Number(form.stockQuantity) < 0) errors.stockQuantity = t('validation.stockRequired')
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }
    setFormErrors({})
    setSaving(true)
    try {
      const body = {
        ...form,
        images: imagesText.split(',').map(s => s.trim()).filter(Boolean),
        price: Number(form.price),
        discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
        stockQuantity: Number(form.stockQuantity),
      }

      const url = '/api/admin/products'
      const method = editingProduct ? 'PUT' : 'POST'
      const payload = editingProduct ? { id: editingProduct.id, ...body } : body

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()

      if (!res.ok) {
        toast.error(data.message || t('admin.productSaveFailed'))
        return
      }

      toast.success(t('admin.productSaved'))
      setDialogOpen(false)
      fetchProducts()
    } catch {
      toast.error(t('admin.productSaveFailed'))
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!deletingProduct) return
    try {
      const res = await fetch(`/api/admin/products?id=${deletingProduct.id}`, { method: 'DELETE' })
      if (!res.ok) {
        toast.error(t('admin.productDeleteFailed'))
        return
      }
      toast.success(t('admin.productDeleted'))
      setDeleteDialogOpen(false)
      setDeletingProduct(null)
      fetchProducts()
    } catch {
      toast.error(t('admin.productDeleteFailed'))
    }
  }

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('admin.products')}</h1>
        <Card><CardContent className="pt-4"><Skeleton className="h-96 w-full" /></CardContent></Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{t('admin.products')}</h1>
        <div className="flex gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder={t('admin.search')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8"
            />
          </div>
          <Button onClick={openAdd} className="shrink-0 bg-red-600 text-white hover:bg-red-700">
            <Plus className="mr-1 size-4" />
            {t('admin.addProduct')}
          </Button>
        </div>
      </div>

      <Card>
        <CardContent>
          {filtered.length === 0 ? (
            <EmptyState
              icon={<Package className="size-12" />}
              title={t('admin.noProducts')}
            />
          ) : (
            <div className="overflow-x-auto"><Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('admin.image')}</TableHead>
                  <TableHead>{t('admin.name')}</TableHead>
                  <TableHead>{t('admin.sku')}</TableHead>
                  <TableHead>{t('admin.category')}</TableHead>
                  <TableHead>{t('admin.price')}</TableHead>
                  <TableHead>{t('admin.stock')}</TableHead>
                  <TableHead>{t('admin.status')}</TableHead>
                  <TableHead>{t('admin.actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="size-10 overflow-hidden rounded-md bg-gray-100">
                        {product.images?.[0] ? (
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="size-full object-cover"
                          />
                        ) : (
                          <div className="flex size-full items-center justify-center">
                            <Package className="size-5 text-gray-400" />
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="max-w-48 truncate font-medium">{product.name}</TableCell>
                    <TableCell className="font-mono text-xs">{product.sku}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{product.category}</Badge>
                    </TableCell>
                    <TableCell>{formatCurrency(product.price)}</TableCell>
                    <TableCell>{product.stockQuantity}</TableCell>
                    <TableCell>
                      <Badge className={product.isActive ? 'bg-green-100 text-green-800 border-0' : 'bg-gray-100 text-gray-600 border-0'}>
                        {product.isActive ? t('admin.active') : t('admin.inactive')}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon-sm" onClick={() => openEdit(product)}>
                          <Pencil className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => { setDeletingProduct(product); setDeleteDialogOpen(true) }}
                        >
                          <Trash2 className="size-4 text-red-500" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table></div>
          )}
        </CardContent>
      </Card>

      {/* Product Form Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? t('admin.editProduct') : t('admin.addProduct')}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>{t('admin.name')}</Label>
              <Input value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); setFormErrors(prev => ({ ...prev, name: '' })) }} aria-invalid={!!formErrors.name} />
              {formErrors.name && <p className="text-xs text-destructive">{formErrors.name}</p>}
            </div>
            <div className="grid gap-2">
              <Label>{t('admin.nameEn')}</Label>
              <Input value={form.nameEn} onChange={(e) => setForm({ ...form, nameEn: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>{t('admin.description')}</Label>
              <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>{t('admin.descriptionEn')}</Label>
              <Input value={form.descriptionEn} onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>{t('admin.sku')}</Label>
                <Input value={form.sku} onChange={(e) => { setForm({ ...form, sku: e.target.value }); setFormErrors(prev => ({ ...prev, sku: '' })) }} aria-invalid={!!formErrors.sku} />
                {formErrors.sku && <p className="text-xs text-destructive">{formErrors.sku}</p>}
              </div>
              <div className="grid gap-2">
                <Label>{t('admin.category')}</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v as typeof form.category })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>{t('admin.brand')}</Label>
                <Input value={form.brand} onChange={(e) => { setForm({ ...form, brand: e.target.value }); setFormErrors(prev => ({ ...prev, brand: '' })) }} aria-invalid={!!formErrors.brand} />
                {formErrors.brand && <p className="text-xs text-destructive">{formErrors.brand}</p>}
              </div>
              <div className="grid gap-2">
                <Label>{t('admin.manufacturerId')}</Label>
                <Input value={form.manufacturerId} onChange={(e) => setForm({ ...form, manufacturerId: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label>{t('admin.price')}</Label>
                <Input type="number" value={form.price} onChange={(e) => { setForm({ ...form, price: Number(e.target.value) }); setFormErrors(prev => ({ ...prev, price: '' })) }} aria-invalid={!!formErrors.price} />
                {formErrors.price && <p className="text-xs text-destructive">{formErrors.price}</p>}
              </div>
              <div className="grid gap-2">
                <Label>{t('admin.discountPrice')}</Label>
                <Input type="number" value={form.discountPrice || ''} onChange={(e) => setForm({ ...form, discountPrice: e.target.value ? Number(e.target.value) : null })} />
              </div>
              <div className="grid gap-2">
                <Label>{t('admin.stockQuantity')}</Label>
                <Input type="number" value={form.stockQuantity} onChange={(e) => { setForm({ ...form, stockQuantity: Number(e.target.value) }); setFormErrors(prev => ({ ...prev, stockQuantity: '' })) }} aria-invalid={!!formErrors.stockQuantity} />
                {formErrors.stockQuantity && <p className="text-xs text-destructive">{formErrors.stockQuantity}</p>}
              </div>
            </div>
            <div className="grid gap-2">
              <Label>{t('admin.images')}</Label>
              <Input value={imagesText} onChange={(e) => setImagesText(e.target.value)} placeholder="https://..." />
            </div>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 text-sm">
                <Checkbox checked={form.isFeatured} onCheckedChange={(v) => setForm({ ...form, isFeatured: !!v })} />
                {t('admin.isFeatured')}
              </label>
              <label className="flex items-center gap-2 text-sm">
                <Checkbox checked={form.isActive} onCheckedChange={(v) => setForm({ ...form, isActive: !!v })} />
                {t('admin.isActive')}
              </label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              {t('admin.cancel')}
            </Button>
            <Button onClick={handleSave} disabled={saving} className="bg-red-600 text-white hover:bg-red-700">
              {saving ? t('common.loading') : t('admin.save')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t('admin.deleteProduct')}</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-gray-600">{t('admin.deleteConfirm')}</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              {t('admin.cancel')}
            </Button>
            <Button onClick={handleDelete} className="bg-red-600 text-white hover:bg-red-700">
              {t('admin.delete')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
