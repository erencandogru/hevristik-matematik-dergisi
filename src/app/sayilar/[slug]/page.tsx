import fs from 'node:fs';
import path from 'node:path';
import { ChevronRight, Download } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IssueReader } from '@/components/journal/IssueReader';
import { Badge, DemoBadge } from '@/components/ui/Badge';
import { formatMonthYear, issueLabel } from '@/lib/format';
import { issueService } from '@/services';

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sayfa?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const issue = await issueService.getIssueBySlug(slug);
  return issue ? { title: issueLabel(issue), description: `Hevristik Matematik Dergisi, ${issueLabel(issue)}` } : {};
}

const primary =
  'inline-flex items-center gap-2 rounded-control bg-navy-900 px-4 py-2 font-semibold text-cream no-underline transition-[transform,background-color] duration-200 hover:bg-navy-700 motion-safe:hover:scale-[1.03]';
const outline =
  'inline-flex items-center gap-2 rounded-control border border-navy-900 px-4 py-2 font-semibold text-navy-900 no-underline transition-[transform,background-color] duration-200 hover:bg-mist-100 motion-safe:hover:scale-[1.03]';

export default async function IssuePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { sayfa } = await searchParams;
  const issue = await issueService.getIssueBySlug(slug);
  if (!issue) notFound();

  const pdfAvailable = issue.pdfUrl ? fs.existsSync(path.join(process.cwd(), 'public', issue.pdfUrl)) : false;
  const initialPage = Number.parseInt(sayfa ?? '', 10) || 1;
  const label = issueLabel(issue);

  return (
    <div className="page-container py-10">
      <nav aria-label="Konum" className="flex flex-wrap items-center gap-1 text-sm text-ink-muted">
        <Link href="/sayilar" className="text-navy-900">Sayılar ve arşiv</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">{label}</span>
      </nav>

      <header className="mt-6 mb-10 grid gap-8 md:grid-cols-[16rem_1fr]">
        {issue.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={issue.coverImage}
            alt={`${label} kapağı`}
            className="w-full max-w-xs rounded-panel border border-mist-300 shadow-panel transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1"
          />
        )}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-gold-700">{formatMonthYear(issue.publishedAt)}</p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h1 className="text-3xl sm:text-4xl">{label}</h1>
            {issue.isDemo && <DemoBadge />}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge>{issue.articles.length} yazı</Badge>
            {issue.pageCount && <Badge>{issue.pageCount} sayfa</Badge>}
          </div>
          {issue.editorNote && <p className="mt-4 max-w-prose">{issue.editorNote}</p>}
          {issue.pdfUrl && pdfAvailable && (
            <a href={issue.pdfUrl} download className={`${primary} mt-5`}>
              <Download size={18} aria-hidden="true" />
              Tam sayı PDF indir
            </a>
          )}
        </div>
      </header>

      <section aria-labelledby="yazilar" className="mb-12">
        <h2 id="yazilar" className="text-2xl sm:text-3xl">Bu sayıdaki yazılar</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {issue.articles.map((a) => (
            <li key={a.id} className="card card-lift flex flex-col p-5">
              <div>
                <Badge tone="gold">{a.category}</Badge>
              </div>
              <h3 className="mt-3 font-display text-xl leading-snug text-navy-900">{a.title}</h3>
              <p className="mt-1 text-ink-muted">{a.authors.join(', ')}</p>
              {a.page && <p className="text-sm text-ink-muted">Sayfa {a.page}</p>}
              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                <Link href={`/sayilar/${issue.slug}/${a.slug}`} className={primary}>
                  İncele
                </Link>
                {issue.pdfUrl && pdfAvailable && (
                  <a href={`${issue.pdfUrl}#page=${a.page ?? 1}`} target="_blank" rel="noopener noreferrer" className={outline}>
                    PDF’te aç
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <h2 className="mb-4 text-2xl sm:text-3xl">Sayıyı oku</h2>
      <IssueReader
        title={label}
        pdfUrl={issue.pdfUrl}
        pdfAvailable={pdfAvailable}
        pageCount={issue.pageCount}
        initialPage={initialPage}
        articles={issue.articles}
      />

      {process.env.NODE_ENV === 'development' && issue.pdfUrl && !pdfAvailable && (
        <p className="mt-6 rounded-panel border border-gold-400 bg-cream p-3 text-sm">
          Geliştirici notu: PDF dosyası bulunamadı. Dosyayı <code>public{issue.pdfUrl}</code> konumuna kopyalayın.
        </p>
      )}
    </div>
  );
}
