import Link from 'next/link'
import { ArrowLeft, ShieldCheck } from 'lucide-react'

const labels: Record<string, string> = {
  announcements: 'Announcements',
  collaboration: 'Collaboration',
  events: 'Events',
  feedback: 'Feedback',
  inbox: 'Inbox',
  media: 'Media',
  members: 'Members',
  messages: 'Messages',
  pages: 'Pages',
  projects: 'Projects',
  'project-updates': 'Project Updates',
  stats: 'Statistics',
  submissions: 'Submissions',
}

export default function SuperAdminSectionPage({ params }: { params: { section: string } }) {
  const title = labels[params.section] ?? 'Admin workspace'

  return (
    <section className="mx-auto max-w-5xl space-y-6 p-6 md:p-8">
      <div>
        <p className="text-xs font-mono uppercase tracking-widest text-primary/80">Super Admin</p>
        <h1 className="mt-2 text-2xl font-display font-bold">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This admin section is available and safe to open, but it has no records to show yet.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <ShieldCheck className="mx-auto h-8 w-8 text-primary" />
        <h2 className="mt-4 font-display font-semibold">No records available</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Add or import data from the relevant admin workflow and it will appear here.
        </p>
        <Link
          href="/super-admin/dashboard"
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:border-primary/40 hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>
      </div>
    </section>
  )
}