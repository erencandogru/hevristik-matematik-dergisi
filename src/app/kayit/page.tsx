import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AuthForm } from '@/components/auth/AuthForm';
import { journalSettings } from '@/lib/journal.config';
import { getSessionUser } from '@/lib/session';
import { safeNextPath } from '@/lib/submission';

export const metadata: Metadata = { title: 'Kayıt ol' };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const target = next ? safeNextPath(next, '') || null : null;
  if (await getSessionUser()) redirect(target ?? '/yazi-gonder');
  return (
    <div className="page-container py-14">
      <div className="mx-auto max-w-md">
        <h1 className="text-3xl">Kayıt ol</h1>
        <p className="mt-2 text-ink-muted">{journalSettings.name} için yeni bir hesap oluşturun.</p>
        <AuthForm mode="register" next={target} />
      </div>
    </div>
  );
}
