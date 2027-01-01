import type { Metadata } from 'next';
import Link from 'next/link';
import { IssueCard } from '@/components/journal/IssueCard';
import { ButtonLink } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { issueLabel } from '@/lib/format';
import { SUBMISSION_CATEGORIES } from '@/lib/submission';
import { issueService } from '@/services';

export const metadata: Metadata = { title: 'Sayılar ve arşiv' };

export default async function Page() {
  const issues = await issueService.listPublicIssues();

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
          <>
            <h2 className="sr-only">Sayılar</h2>
            <ul className="grid gap-5 md:grid-cols-2">
              {issues.map((i) => (
                <li key={i.id}>
                  <IssueCard issue={i} />
                </li>
              ))}
            </ul>
          </>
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
                        href={`/sayilar/${issue.slug}${article.page ? `?sayfa=${article.page}` : ''}`}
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
