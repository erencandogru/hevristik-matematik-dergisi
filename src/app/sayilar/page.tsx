import { Filter } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { IssueCard } from '@/components/journal/IssueCard';
import { ButtonLink } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { issueLabel } from '@/lib/format';
import { SUBMISSION_CATEGORIES } from '@/lib/submission';
import { issueService } from '@/services';
import type { Issue } from '@/types';

export const metadata: Metadata = { title: 'Sayılar ve arşiv' };

const yearOf = (i: Issue) => (i.publishedAt ? new Date(i.publishedAt).getFullYear() : i.year);

const chip = 'block rounded-control px-4 py-2.5 font-medium no-underline transition-colors duration-200';

export default async function Page({ searchParams }: { searchParams: Promise<{ yil?: string }> }) {
  const { yil } = await searchParams;
  const issues = await issueService.listPublicIssues();

  const years = Array.from(new Set(issues.map(yearOf))).sort((a, b) => b - a);
  const selected = years.find((y) => String(y) === yil) ?? null;
  const shown = selected ? issues.filter((i) => yearOf(i) === selected) : issues;

  const sections = SUBMISSION_CATEGORIES.map((category) => ({
    category,
    items: issues.flatMap((issue) =>
      issue.articles.filter((a) => a.category === category).map((article) => ({ issue, article })),
    ),
  })).filter((s) => s.items.length > 0);

  return (
    <div className="page-container py-14">
      <h1 className="text-3xl sm:text-4xl">Sayılar ve arşiv</h1>
      <p className="mt-3 max-w-prose text-lg text-ink-muted">Yayımlanmış dergi sayıları burada listelenir.</p>

      <div className="mt-8">
        {issues.length === 0 ? (
          <EmptyState
            title="Henüz yayınlanmış bir dergi sayısı bulunmamaktadır."
            action={<ButtonLink href="/yazi-gonder">Yazı Gönder</ButtonLink>}
          >
            İlk dergi sayımız yakında yayımlanacaktır.
          </EmptyState>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[14rem_1fr] lg:items-start">
            <nav aria-label="Yıl filtreleri" className="card p-4">
              <h2 className="flex items-center gap-2 font-sans text-lg font-semibold text-navy-900">
                <Filter size={18} aria-hidden="true" />
                Yıl Filtreleri
              </h2>
              <ul className="mt-3 space-y-1">
                <li>
                  <Link
                    href="/sayilar"
                    className={`${chip} ${selected === null ? 'bg-navy-900 text-cream' : 'text-navy-900 hover:bg-mist-100'}`}
                  >
                    Tüm Yıllar
                  </Link>
                </li>
                {years.map((y) => (
                  <li key={y}>
                    <Link
                      href={`/sayilar?yil=${y}`}
                      className={`${chip} ${selected === y ? 'bg-navy-900 text-cream' : 'text-navy-900 hover:bg-mist-100'}`}
                    >
                      {y}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="sr-only">Sayılar</h2>
              <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map((i) => (
                  <li key={i.id}>
                    <IssueCard issue={i} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {sections.length > 0 && (
        <section className="mt-16" aria-labelledby="bolumler">
          <h2 id="bolumler" className="text-2xl sm:text-3xl">Bölümlere göre yazılar</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((s) => (
              <div key={s.category} className="card p-5">
                <h3 className="font-sans text-base font-semibold text-gold-700">{s.category}</h3>
                <ul className="mt-3 space-y-3">
                  {s.items.map(({ issue, article }) => (
                    <li key={`${issue.id}-${article.id}`}>
                      <Link
                        href={`/sayilar/${issue.slug}/${article.slug}`}
                        className="block font-display text-[1.05rem] leading-snug text-navy-900"
                      >
                        {article.title}
                      </Link>
                      <span className="text-sm text-ink-muted">
                        {article.authors.join(', ')} · {issueLabel(issue)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
