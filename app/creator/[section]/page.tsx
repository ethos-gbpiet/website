import Link from 'next/link'
import { ArrowLeft, BookOpen } from 'lucide-react'

const labels: Record<string, string> = {
  announcements: 'Announcements',
  gallery: 'Gallery',
  resources: 'Resources & Docs',
}

export default function CreatorSectionPage({ params }: { params: { section: string } }) {
  const title = labels[params.section] ?? 'Creator workspace'

  return (
    <section className="max-w-4xl space-y-6">
      <div>
        <p className="text-xs font-mono uppercase tracking-widest text-violet-400/80">Creator Studio</p>
        <h1 className="mt-2 text-2xl font-display font-bold">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This workspace is ready for content management. Connect it to the corresponding content
          collection to start publishing changes.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <BookOpen className="mx-auto h-8 w-8 text-violet-400" />
        <h2 className="mt-4 font-display font-semibold">No content loaded yet</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Nothing has been added to this section. Your dashboard and the public website remain
          available while content is being prepared.
        </p>
        <Link
          href="/creator/dashboard"
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:border-primary/40 hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>
      </div>
    </section>
  )
}