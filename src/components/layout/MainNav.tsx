'use client';

import { ChevronDown, LayoutDashboard, LogIn, Menu, Send, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { LogoutButton } from '@/components/auth/LogoutButton';
import { mainNav } from '@/lib/navigation';

export function MainNav({ user }: { user: { name: string; role: 'admin' | 'user' } | null }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function onClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpenMenu(null);
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  const close = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <div ref={rootRef}>
      {/* Masaüstü */}
      <nav aria-label="Ana gezinme" className="hidden items-center gap-1 lg:flex">
        {mainNav.map((item) =>
          item.children ? (
            <div key={item.label} className="relative">
              <button
                type="button"
                aria-expanded={openMenu === item.label}
                aria-haspopup="true"
                onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                className="nav-link flex items-center gap-1"
              >
                {item.label}
                <ChevronDown size={16} aria-hidden="true" className={`transition-transform duration-200 ${openMenu === item.label ? 'rotate-180' : ''}`} />
              </button>
              {openMenu === item.label && (
                <ul className="absolute left-0 top-full z-30 mt-1 min-w-64 rounded-panel border border-mist-300 bg-white p-1.5 shadow-panel motion-safe:animate-drop-in">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        onClick={close}
                        className="block rounded-control px-3 py-2 text-navy-900 no-underline transition-colors duration-150 hover:bg-mist-100"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <Link key={item.label} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ),
        )}
      </nav>

      {/* Mobil */}
      <button
        type="button"
        className="rounded-control p-2 text-navy-900 transition-colors duration-200 hover:bg-mist-100 lg:hidden"
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav"
        aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobil gezinme"
          className="absolute inset-x-0 top-full z-30 max-h-[80vh] overflow-y-auto border-b border-mist-300 bg-white px-5 py-4 shadow-panel motion-safe:animate-drop-in lg:hidden"
        >
          <Link
            href="/yazi-gonder"
            onClick={close}
            className="mb-3 flex items-center justify-center gap-2 rounded-control bg-gold-400 px-4 py-2.5 font-semibold text-navy-900 no-underline transition-colors hover:bg-gold-300"
          >
            <Send size={16} aria-hidden="true" />
            Yazı Gönder
          </Link>
          <ul className="space-y-1">
            {mainNav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} onClick={close} className="block rounded-control px-2 py-2 font-semibold text-navy-900 no-underline">
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mb-2 ml-3 border-l border-mist-300 pl-3">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} onClick={close} className="block px-2 py-1.5 text-ink-muted no-underline hover:text-navy-900">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-mist-300 pt-3">
            {user ? (
              <>
                <span className="w-full text-sm text-ink-muted">{user.name}</span>
                {user.role === 'admin' && (
                  <Link href="/panel" onClick={close} className="inline-flex items-center gap-1.5 rounded-control px-2 py-2 font-medium text-navy-900 no-underline">
                    <LayoutDashboard size={16} aria-hidden="true" />
                    Panel
                  </Link>
                )}
                <LogoutButton className="inline-flex items-center gap-1.5 rounded-control px-2 py-2 font-medium text-navy-900" />
              </>
            ) : (
              <Link href="/giris" onClick={close} className="inline-flex items-center gap-1.5 rounded-control px-2 py-2 font-medium text-navy-900 no-underline">
                <LogIn size={16} aria-hidden="true" />
                Giriş
              </Link>
            )}
          </div>
        </nav>
      )}
    </div>
  );
}
