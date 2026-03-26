export default function AdminLoading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center">
      <div className="size-10 animate-spin rounded-full border-4 border-gray-200 border-t-red-600" />
      <p className="mt-4 text-sm text-gray-500">Memuat...</p>
    </div>
  )
}
