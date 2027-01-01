'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';

export function AuthForm({ mode, next }: { mode: 'login' | 'register'; next: string | null }) {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const isRegister = mode === 'register';
  const qs = next ? `?next=${encodeURIComponent(next)}` : '';

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    try {
      const res = await fetch(isRegister ? '/api/auth/register' : '/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; role?: string };
      if (!res.ok) {
        setError(data.error ?? 'İşlem tamamlanamadı. Lütfen tekrar deneyin.');
        setBusy(false);
        return;
      }
      // Hedef verilmişse oraya; yoksa yönetici panele, diğerleri yazı gönderme sayfasına.
      window.location.assign(next ?? (data.role === 'admin' ? '/panel' : '/yazi-gonder'));
    } catch {
      setError('Sunucuya ulaşılamadı. Lütfen tekrar deneyin.');
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="card mt-8 space-y-5 p-6" noValidate>
      {isRegister && (
        <div>
          <label htmlFor="name" className="mb-1.5 block font-medium">Ad soyad</label>
          <input id="name" name="name" type="text" autoComplete="name" required className="field" />
        </div>
      )}
      <div>
        <label htmlFor="email" className="mb-1.5 block font-medium">E-posta</label>
        <input id="email" name="email" type="email" autoComplete="email" required className="field" />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block font-medium">Parola</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete={isRegister ? 'new-password' : 'current-password'}
          minLength={isRegister ? 8 : undefined}
          required
          className="field"
        />
        {isRegister && <p className="mt-1 text-sm text-ink-muted">En az 8 karakter.</p>}
      </div>
      {error && (
        <p role="alert" className="rounded-control border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}
      <Button type="submit" variant="secondary" disabled={busy} className="w-full">
        {busy ? 'Lütfen bekleyin…' : isRegister ? 'Kayıt ol' : 'Giriş yap'}
      </Button>
      <p className="text-center text-sm text-ink-muted">
        {isRegister ? (
          <>Zaten hesabınız var mı? <Link href={`/giris${qs}`} className="font-semibold text-navy-900">Giriş yapın</Link></>
        ) : (
          <>Hesabınız yok mu? <Link href={`/kayit${qs}`} className="font-semibold text-navy-900">Kayıt olun</Link></>
        )}
      </p>
    </form>
  );
}
