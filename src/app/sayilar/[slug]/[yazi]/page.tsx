import fs from 'node:fs';
import path from 'node:path';
import { ChevronRight, Download } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';
import { issueLabel } from '@/lib/format';
import { issueService } from '@/services';

type Props = { params: Promise<{ slug: string; yazi: string }> };

async function load(slug: string, yazi: string) {
  const issue = await issueService.getIssueBySlug(slug);
  const article = issue?.articles.find((a) => a.slug === yazi);
  return { issue, article };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, yazi } = await params;
  const { article } = await load(slug, yazi);
  return article ? { title: article.title } : {};
}

const primary =
  'inline-flex items-center gap-2 rounded-control bg-navy-900 px-4 py-2 font-semibold text-cream no-underline transition-[transform,background-color] duration-200 hover:bg-navy-700 motion-safe:hover:scale-[1.03]';

export default async function ArticlePage({ params }: Props) {
  const { slug, yazi } = await params;
  const { issue, article } = await load(slug, yazi);
  if (!issue || !article) notFound();

  const pdfAvailable = issue.pdfUrl ? fs.existsSync(path.join(process.cwd(), 'public', issue.pdfUrl)) : false;
  const label = issueLabel(issue);

  return (
    <div className="page-container py-10">
      <nav aria-label="Konum" className="flex flex-wrap items-center gap-1 text-sm text-ink-muted">
        <Link href="/sayilar" className="text-navy-900">Sayılar ve arşiv</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <Link href={`/sayilar/${issue.slug}`} className="text-navy-900">{label}</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">İnceleme</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <Badge tone="gold">{article.category}</Badge>
        <h1 className="mt-3 text-3xl leading-snug sm:text-4xl">{article.title}</h1>
        <p className="mt-2 text-lg text-ink-muted">{article.authors.join(', ')}</p>
        <p className="mt-1 text-sm text-ink-muted">
          {label}
          {article.page ? `, sayfa ${article.page}` : ''}
        </p>
      </header>

      <section aria-labelledby="ozet" className="card mt-8 max-w-3xl p-6">
        <h2 id="ozet" className="text-xl">Özet</h2>
        <p className="mt-3">{article.abstract}</p>
      </section>

      {issue.pdfUrl && pdfAvailable && (
        <>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={issue.pdfUrl} download className={primary}>
              <Download size={18} aria-hidden="true" />
              Tam sayı PDF indir
            </a>
          </div>
          <iframe
            title={`${article.title}, PDF okuyucu`}
            src={`${issue.pdfUrl}#page=${article.page ?? 1}`}
            className="mt-6 h-[80vh] w-full rounded-panel border border-mist-300 bg-white"
          />
        </>
      )}
    </div>
  );
}
