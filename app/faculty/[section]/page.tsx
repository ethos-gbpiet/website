import Link from 'next/link'
import { ArrowLeft, GraduationCap } from 'lucide-react'

const labels: Record<string, string> = {
  analytics: 'Platform Analytics',
  attendance: 'Attendance Reports',
  inbox: 'Inbox',
  members: 'Members',
  notifications: 'Notifications',
}

export default function FacultySectionPage({ params }: { params: { section: string } }) {
  const title = labels[params.section] ?? 'Faculty workspace'

  return (
    <section className="max-w-5xl space-y-6">
      <div>
        <p className="text-xs font-mono uppercase tracking-widest text-emerald-400/80">Faculty Portal</p>
        <h1 className="mt-2 text-2xl font-display font-bold">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This section is available, but there is no data to display yet.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <GraduationCap className="mx-auto h-8 w-8 text-emerald-400" />
        <h2 className="mt-4 font-display font-semibold">Nothing here yet</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Once records are available, this view will show them without leaving the faculty portal.
        </p>
        <Link
          href="/faculty/dashboard"
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:border-primary/40 hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>
      </div>
    </section>
  )
}