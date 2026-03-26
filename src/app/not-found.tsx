import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FileQuestion } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <FileQuestion className="mb-4 size-16 text-gray-400" />
      <h2 className="mb-2 text-2xl font-bold text-gray-900">
        Halaman Tidak Ditemukan
      </h2>
      <p className="mb-6 text-gray-500">
        Maaf, halaman yang Anda cari tidak ditemukan.
      </p>
      <Link href="/">
        <Button className="bg-red-600 text-white hover:bg-red-700">
          Ke Beranda
        </Button>
      </Link>
    </div>
  )
}
