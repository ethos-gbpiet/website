import Link from 'next/link'
import { ArrowLeft, SearchX } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background bg-grid flex items-center justify-center p-6">
      <div className="text-center">
        <SearchX className="mx-auto h-10 w-10 text-primary" />
        <p className="mt-5 text-xs font-mono uppercase tracking-widest text-muted-foreground">404</p>
        <h1 className="mt-2 text-3xl font-display font-bold">Page not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">That route does not exist or has moved.</p>
        <Link href="/" className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" /> Return home
        </Link>
      </div>
    </main>
  )
}