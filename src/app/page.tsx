import { ArrowRight, Send } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { TrussMotif } from '@/components/brand/TrussMotif';
import { IssueCard } from '@/components/journal/IssueCard';
import { ButtonLink } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { issueLabel } from '@/lib/format';
import { journalSettings } from '@/lib/journal.config';
import { issueService } from '@/services';

export default async function HomePage() {
  const [currentIssue, allIssues] = await Promise.all([issueService.getCurrentIssue(), issueService.listPublicIssues()]);

  return (
    <>
      {/* Karşılama */}
      <section className="surface-dark relative overflow-hidden bg-navy-900 text-cream">
        <TrussMotif className="pointer-events-none absolute -bottom-6 right-0 hidden w-[44rem] max-w-none opacity-60 md:block" />
        <div className="page-container relative grid items-center gap-10 py-14 md:grid-cols-[1.5fr_1fr] md:py-20">
          <div>
            <h1 className="max-w-xl text-4xl text-white sm:text-5xl">{journalSettings.tagline}</h1>
            <p className="mt-5 max-w-prose text-lg text-cream/85">
              {currentIssue
                ? `${issueLabel(currentIssue)} yayında. Sayıyı çevrimiçi inceleyebilir, yazılarınızı Word dosyası olarak göndererek dergi yönetimine iletebilirsiniz.`
                : 'İlk dergi sayımız hazırlık aşamasındadır. Dergi sayıları bu sitede yayımlanacak; yazılarınızı Word dosyası olarak göndererek dergi yönetimine iletebilirsiniz.'}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/yazi-gonder">
                <Send size={18} aria-hidden="true" />
                Yazı Gönder
              </ButtonLink>
              <ButtonLink href={currentIssue ? `/sayilar/${currentIssue.slug}` : '/sayilar'} variant="outline-dark">
                {currentIssue ? 'Güncel sayıyı incele' : 'Sayılar ve arşiv'}
              </ButtonLink>
            </div>
          </div>
          <div className="hidden justify-center md:flex">
            <Logo size={280} />
          </div>
        </div>
      </section>

      {/* Güncel sayı */}
      <section className="page-container pt-16" aria-labelledby="guncel-sayi">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="guncel-sayi" className="text-3xl">Güncel sayı</h2>
          <Link href="/sayilar" className="inline-flex items-center gap-1 font-semibold text-navy-900">
            Tüm sayılar <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {currentIssue ? (
          <div className="mt-6">
            <IssueCard issue={currentIssue} />
          </div>
        ) : (
          <div className="mt-6 max-w-sm">
            <EmptyState title="Henüz yayınlanmış bir dergi sayısı bulunmamaktadır.">
              İlk dergi sayımız yakında yayımlanacaktır.
            </EmptyState>
          </div>
        )}
      </section>

      {/* Amaç ve kapsam + gönderim çağrısı */}
      <section className="page-container grid gap-6 pt-16 md:grid-cols-2">
        <div className="card card-lift p-7">
          <h2 className="text-2xl">Amaç ve kapsam</h2>
          <p className="mt-3">
            Dergi, matematik yazılarını belirli temalar altında okurla buluşturur. Temalar ve kapsamın ayrıntıları ilgili
            sayfada yer almaktadır.
          </p>
          <Link href="/dergi/amac-ve-kapsam" className="mt-4 inline-flex items-center gap-1 font-semibold text-navy-900">
            Ayrıntılı bilgi <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="surface-dark rounded-panel bg-navy-900 p-7 text-cream transition-shadow duration-200 hover:shadow-panel">
          <h2 className="text-2xl text-white">Yazınızı mı göndermek istiyorsunuz?</h2>
          <p className="mt-3 text-cream/85">
            Giriş yapın (hesabınız yoksa kayıt olun), Word dosyanızı yükleyin ve temayı seçin. Gönderiminiz dergi yönetimine
            iletilir.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <ButtonLink href="/yazi-gonder">Yazı Gönder</ButtonLink>
            <ButtonLink href="/dergi/gonderim-yonergeleri" variant="outline-dark">Gönderim yönergeleri</ButtonLink>
          </div>
        </div>
      </section>

      {/* Arşive hızlı erişim */}
      <section className="page-container pt-16" aria-labelledby="arsiv">
        <h2 id="arsiv" className="text-3xl">Arşiv</h2>
        {allIssues.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-3">
            {allIssues.map((i) => (
              <li key={i.id}>
                <Link href={`/sayilar/${i.slug}`} className="card card-lift inline-block px-4 py-3 text-navy-900 no-underline">
                  {issueLabel(i)}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-ink-muted">Arşivde henüz dergi sayısı bulunmamaktadır.</p>
        )}
      </section>

      {/* Politika bağlantıları */}
      <section className="page-container pt-16" aria-labelledby="ilkeler">
        <h2 id="ilkeler" className="text-3xl">Yayın ilkeleri ve editoryal bilgi</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Yayın etiği ve politikası', '/dergi/yayin-etigi'],
            ['Editoryal kurul', '/dergi/editoryal-kurul'],
            ['Açık erişim politikası', '/dergi/acik-erisim'],
            ['Yazım kuralları', '/dergi/yazim-kurallari'],
          ].map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="card card-lift flex items-center justify-between px-4 py-4 font-medium text-navy-900 no-underline">
                {label}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
