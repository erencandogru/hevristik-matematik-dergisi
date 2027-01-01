import { BookOpen, Download } from 'lucide-react';
import Link from 'next/link';
import { DemoBadge } from '@/components/ui/Badge';
import { formatMonthYear, issueLabel } from '@/lib/format';
import type { Issue } from '@/types';

const primary =
  'inline-flex items-center gap-2 rounded-control bg-navy-900 px-4 py-2 font-semibold text-cream no-underline transition-[transform,background-color] duration-200 hover:bg-navy-700 motion-safe:hover:scale-[1.03]';
const outline =
  'inline-flex items-center gap-2 rounded-control border border-navy-900 px-4 py-2 font-semibold text-navy-900 no-underline transition-[transform,background-color] duration-200 hover:bg-mist-100 motion-safe:hover:scale-[1.03]';

export function IssueCard({ issue }: { issue: Issue }) {
  const href = `/sayilar/${issue.slug}`;
  return (
    <article className="card card-lift group flex h-full flex-col overflow-hidden">
           <Link href={href} className="flex justify-center bg-mist-100 px-4 pb-4 pt-5" aria-label={`${issueLabel(issue)} kapağı`}>
        {issue.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={issue.coverImage}
            alt={`${issueLabel(issue)} kapağı`}
            loading="lazy"
            className="h-56 w-auto rounded-control border border-mist-300 shadow-panel transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-56 items-center justify-center text-ink-muted">Kapak yok</div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-gold-700">{formatMonthYear(issue.publishedAt)}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <h3 className="text-2xl">{issueLabel(issue)}</h3>
          {issue.isDemo && <DemoBadge />}
        </div>
        <p className="mt-1 text-sm text-ink-muted">{issue.articles.length} yazı</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Link href={href} className={primary}>
            <BookOpen size={18} aria-hidden="true" />
            İncele
          </Link>
          {issue.pdfUrl && (
            <a href={issue.pdfUrl} download className={outline}>
              <Download size={18} aria-hidden="true" />
              PDF
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
