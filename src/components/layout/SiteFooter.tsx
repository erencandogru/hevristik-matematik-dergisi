import Link from 'next/link';
import { BrandLockup } from '@/components/brand/Logo';
import { journalSettings } from '@/lib/journal.config';
import { footerLinks } from '@/lib/navigation';

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-sans text-base font-semibold text-gold-300">{title}</h2>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-cream/85 no-underline hover:text-white hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="surface-dark mt-20 bg-navy-900 text-cream">
      <div className="page-container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <BrandLockup size={56} tone="dark" />
          <p className="mt-4 max-w-sm text-sm text-cream/80">{journalSettings.tagline}</p>
          <dl className="mt-4 space-y-1 text-sm text-cream/80">
            <div className="flex gap-2"><dt>ISSN:</dt><dd>{journalSettings.issn ?? 'Belirlenecek'}</dd></div>
            <div className="flex gap-2"><dt>E-posta:</dt><dd>{journalSettings.contactEmail ?? 'Belirlenecek'}</dd></div>
          </dl>
        </div>
        <Column title="Dergi" links={footerLinks.journal} />
        <Column title="Yazarlar için" links={footerLinks.authors} />
        <Column title="Bilgi" links={footerLinks.info} />
      </div>
      <div className="border-t border-white/10">
        <div className="page-container py-5 text-sm text-cream/75">
          {!journalSettings.affiliationConfirmed && (
            <p>
              Bu site şu an çalışma sürümüdür ve resmî bir üniversite yayını olarak sunulmamaktadır. Kurumsal ilişki
              kesinleştiğinde bu bilgi güncellenecektir.
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
