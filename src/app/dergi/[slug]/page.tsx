import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';
import { journalService } from '@/services';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await journalService.listStaticPageSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await journalService.getStaticPage(slug);
  return page ? { title: page.title, description: page.summary } : {};
}

export default async function StaticPageRoute({ params }: Props) {
  const { slug } = await params;
  const page = await journalService.getStaticPage(slug);
  if (!page) notFound();

  return (
    <div className="page-container py-14">
      <div className="mx-auto max-w-prose">
        <h1 className="text-3xl sm:text-4xl">{page.title}</h1>
        <p className="mt-3 text-lg text-ink-muted">{page.summary}</p>
        {page.isDraft && (
          <p className="mt-5 flex items-center gap-2 rounded-panel border border-gold-400 bg-cream p-3 text-sm">
            <Badge tone="gold">Taslak</Badge>
            Bu sayfanın içeriği henüz kesinleşmemiştir.
          </p>
        )}
        {page.sections.map((s) => (
          <section key={s.heading} className="mt-8">
            <h2 className="text-2xl">{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i} className="mt-3">{p}</p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
