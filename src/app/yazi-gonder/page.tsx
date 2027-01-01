import type { Metadata } from 'next';
import { SubmitForm } from '@/components/submission/SubmitForm';
import { requireUser } from '@/lib/session';
import { isSupabaseConfigured } from '@/lib/supabase';

export const metadata: Metadata = { title: 'Yazı Gönder', robots: { index: false } };

export default async function Page() {
  // Giriş yoksa /giris?next=/yazi-gonder adresine yönlendirilir; girişten sonra buraya döner.
  const user = await requireUser('/yazi-gonder');
  return (
    <div className="page-container py-14">
      <div className="mx-auto max-w-prose">
        <h1 className="text-3xl sm:text-4xl">Yazı Gönder</h1>
        <p className="mt-3 text-lg text-ink-muted">
          {user.name}, yazınızı Word dosyası olarak yükleyin ve temasını seçin. Gönderiminiz dergi yönetimine iletilir.
        </p>
        <SubmitForm storesFiles={isSupabaseConfigured()} />
      </div>
    </div>
  );
}
