import { BookOpen } from 'lucide-react';
import { Badge, DemoBadge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { formatDate, issueLabel } from '@/lib/format';
import type { Issue } from '@/types';

export function IssueCard({ issue }: { issue: Issue }) {
  const categories = Array.from(new Set(issue.articles.map((a) => a.category)));
  return (
    <article className="card card-lift flex h-full flex-col p-6">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-2xl">{issueLabel(issue)}</h3>
        {issue.isDemo && <DemoBadge />}
      </div>
      {issue.publishedAt && <p className="mt-1 text-sm text-ink-muted">Yayın tarihi: {formatDate(issue.publishedAt)}</p>}
      {issue.editorNote && <p className="mt-3">{issue.editorNote}</p>}

      {categories.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Bölümler">
          {categories.map((c) => (
            <li key={c}>
              <Badge tone="gold">{c}</Badge>
            </li>
          ))}
        </ul>
      )}

      {issue.articles.length > 0 && (
        <ul className="mt-4 space-y-2 border-t border-mist-300 pt-4">
          {issue.articles.map((a) => (
            <li key={a.id}>
              <span className="block font-medium text-navy-900">{a.title}</span>
              <span className="text-sm text-ink-muted">{a.authors.join(', ')}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-5">
        <ButtonLink href={`/sayilar/${issue.slug}`} variant="secondary">
          <BookOpen size={18} aria-hidden="true" />
          Sayıyı incele
        </ButtonLink>
      </div>
    </article>
  );
}
