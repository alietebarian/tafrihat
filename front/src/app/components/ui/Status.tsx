export function Loading() {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-16 text-slate-500">
      <span className="size-5 animate-spin rounded-full border-2 border-slate-200 border-t-brand-600" />
      در حال بارگذاری...
    </div>
  )
}

export function ErrorMessage({ message }: { message: string }) {
  return (
    <div role="alert" className="mx-auto my-6 max-w-md rounded-2xl border border-red-200 bg-red-50 p-4 text-center text-sm text-red-700">
      {message}. صفحه را دوباره بارگذاری کنید.
    </div>
  )
}
