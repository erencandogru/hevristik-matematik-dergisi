import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="page-container py-20">
      <div className="mx-auto max-w-prose text-center">
        <h1 className="text-4xl">Sayfa bulunamadı</h1>
        <p className="mt-4 text-lg text-ink-muted">Aradığınız sayfa taşınmış, kaldırılmış veya hiç var olmamış olabilir.</p>
        <div className="mt-6 flex justify-center gap-3">
          <ButtonLink href="/">Ana sayfaya dön</ButtonLink>
          <ButtonLink href="/yazi-gonder" variant="outline">Yazı Gönder</ButtonLink>
        </div>
      </div>
    </div>
  );
}
