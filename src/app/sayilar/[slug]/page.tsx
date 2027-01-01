import fs from 'node:fs';
import path from 'node:path';
import { ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IssueReader } from '@/components/journal/IssueReader';
import { Badge, DemoBadge } from '@/components/ui/Badge';
import { formatDate, issueLabel } from '@/lib/format';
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

export default async function IssuePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { sayfa } = await searchParams;
  const issue = await issueService.getIssueBySlug(slug);
  if (!issue) notFound();

const pdfAvailable = issue.pdfUrl
  ? issue.pdfUrl.startsWith('http') || fs.existsSync(path.join(process.cwd(), 'public', issue.pdfUrl))
  : false;  const initialPage = Number.parseInt(sayfa ?? '', 10) || 1;
  const sectionCount = new Set(issue.articles.map((a) => a.category)).size;
  const label = issueLabel(issue);

  return (
    <div className="page-container py-10">
      <nav aria-label="Konum" className="flex flex-wrap items-center gap-1 text-sm text-ink-muted">
        <Link href="/sayilar" className="text-navy-900">Sayılar ve arşiv</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">{label}</span>
      </nav>

      <header className="mt-4 mb-8">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl sm:text-4xl">{label}</h1>
          {issue.isDemo && <DemoBadge />}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-ink-muted">
          <Badge>{issue.articles.length} yazı</Badge>
          <Badge>{sectionCount} bölüm</Badge>
          {issue.publishedAt && <span className="text-sm">Yayın tarihi: {formatDate(issue.publishedAt)}</span>}
        </div>
        {issue.editorNote && <p className="mt-4 max-w-prose">{issue.editorNote}</p>}
      </header>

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
