import fs from 'node:fs';
import path from 'node:path';
import { ChevronRight, Download, Eye, FileText } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IssueReader } from '@/components/journal/IssueReader';
import { DemoBadge } from '@/components/ui/Badge';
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
  'inline-flex items-center justify-center gap-2 rounded-control bg-navy-900 px-4 py-2 font-semibold text-cream no-underline transition-[transform,background-color] duration-200 hover:bg-navy-700 motion-safe:hover:scale-[1.03]';
const outline =
  'inline-flex items-center justify-center gap-2 rounded-control border border-navy-900 px-4 py-2 font-semibold text-navy-900 no-underline transition-[transform,background-color] duration-200 hover:bg-mist-100 motion-safe:hover:scale-[1.03]';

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

      <div className="mt-6 grid gap-8 lg:grid-cols-[18rem_1fr] lg:items-start">
        <aside className="card p-5 text-center lg:sticky lg:top-6">
          {issue.coverImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={issue.coverImage}
              alt={`${label} kapağı`}
              className="mx-auto w-44 rounded-control border border-mist-300 shadow-panel transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1"
            />
          )}
          <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-gold-700">{formatMonthYear(issue.publishedAt)}</p>
          <h1 className="mt-1 font-display text-2xl">{label}</h1>
          {issue.isDemo && (
            <div className="mt-2">
              <DemoBadge />
            </div>
          )}
          <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-ink-muted">
            <FileText size={16} aria-hidden="true" />
            {issue.articles.length} içerik
          </p>
          {issue.pdfUrl && pdfAvailable && (
            <a href={issue.pdfUrl} download className={`${primary} mt-4 w-full uppercase`}>
              <Download size={18} aria-hidden="true" />
              Tam sayı PDF
            </a>
          )}
        </aside>

        <section aria-labelledby="yazilar">
          <h2 id="yazilar" className="sr-only">Bu sayıdaki yazılar</h2>
          <ul className="space-y-4">
            {issue.articles.map((a) => (
              <li key={a.id} className="card card-lift flex gap-4 p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-900 text-cream">
                  <FileText size={22} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-xl leading-snug text-navy-900">{a.title}</h3>
                  <p className="mt-1 text-ink-muted">{a.authors.join(', ')}</p>
                  <p className="text-sm text-gold-700">
                    {a.category}
                    {a.page ? ` · Sayfa ${a.page}` : ''}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link href={`/sayilar/${issue.slug}/${a.slug}`} className={primary}>
                      <Eye size={18} aria-hidden="true" />
                      İncele
                    </Link>
                    {issue.pdfUrl && pdfAvailable && (
                      <a href={`${issue.pdfUrl}#page=${a.page ?? 1}`} target="_blank" rel="noopener noreferrer" className={outline}>
                        PDF’te aç
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <h2 className="mb-4 mt-12 text-2xl sm:text-3xl">Sayıyı oku</h2>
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
