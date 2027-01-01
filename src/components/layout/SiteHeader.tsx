import { LayoutDashboard, LogIn, Send } from 'lucide-react';
import Link from 'next/link';
import { LogoutButton } from '@/components/auth/LogoutButton';
import { BrandLockup } from '@/components/brand/Logo';
import { journalSettings } from '@/lib/journal.config';
import { getSessionUser } from '@/lib/session';
import { MainNav } from './MainNav';

export async function SiteHeader() {
  const user = await getSessionUser();
  const navUser = user ? { name: user.name, role: user.role } : null;

  return (
    <>
      <div className="bg-navy-950 text-cream surface-dark">
        <p className="page-container py-1.5 text-center text-sm">
          Çalışma sürümü: site hazırlık aşamasındadır.
        </p>
      </div>
      <header className="relative border-b border-mist-300 bg-white">
        <div className="page-container flex items-center justify-between gap-4 py-3">
          <Link href="/" className="flex items-center gap-3 no-underline" aria-label={`${journalSettings.name}, ana sayfa`}>
            <BrandLockup size={48} />
          </Link>
          <div className="flex items-center gap-2">
            <MainNav user={navUser} />
            {/* Yazı Gönder: giriş yoksa sayfa korumasıyla giriş sayfasına yönlendirilir */}
            <Link
              href="/yazi-gonder"
              className="hidden items-center gap-2 rounded-control bg-gold-400 px-4 py-2 font-semibold text-navy-900 no-underline transition-[transform,background-color] duration-200 hover:bg-gold-300 motion-safe:hover:scale-[1.03] sm:inline-flex"
            >
              <Send size={16} aria-hidden="true" />
              Yazı Gönder
            </Link>
            {user ? (
              <div className="hidden items-center gap-1 lg:flex">
                {user.role === 'admin' && (
                  <Link href="/panel" className="nav-link inline-flex items-center gap-1.5">
                    <LayoutDashboard size={16} aria-hidden="true" />
                    Panel
                  </Link>
                )}
                <LogoutButton className="nav-link inline-flex items-center gap-1.5" />
              </div>
            ) : (
              <Link
                href="/giris"
                className="hidden items-center gap-2 rounded-control bg-navy-900 px-4 py-2 font-semibold text-cream no-underline transition-[transform,background-color] duration-200 hover:bg-navy-700 motion-safe:hover:scale-[1.03] sm:inline-flex"
              >
                <LogIn size={16} aria-hidden="true" />
                Giriş
              </Link>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
