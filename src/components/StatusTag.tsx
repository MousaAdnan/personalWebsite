import type { Project } from '../data/projects.ts'

const tone: Record<Project['status'], { text: string; dot: string }> = {
  'In use': { text: 'text-green', dot: 'bg-green' },
  'Live demo': { text: 'text-green', dot: 'bg-green' },
  'In progress': { text: 'text-amber', dot: 'bg-amber' },
  'Course project': { text: 'text-dim', dot: 'bg-faint' },
}

export function StatusTag({ status }: { status: Project['status'] }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 font-mono text-xs ${tone[status].text}`}>
      <span className={`size-1.5 rounded-full ${tone[status].dot}`} aria-hidden="true" />
      {status}
    </span>
  )
}
