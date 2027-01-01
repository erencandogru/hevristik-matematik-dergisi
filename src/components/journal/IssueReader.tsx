'use client';

import { ChevronLeft, ChevronRight, Download, ExternalLink, List } from 'lucide-react';
import { useState } from 'react';
import type { IssueArticle } from '@/types';

interface Props {
  title: string;
  pdfUrl: string | null;
  pdfAvailable: boolean;
  pageCount: number | null;
  initialPage: number;
  articles: IssueArticle[];
}

const toolBtn =
  'inline-flex items-center gap-1.5 rounded-control border border-mist-300 bg-white px-3 py-2 text-sm font-semibold text-navy-900 no-underline transition-colors duration-150 hover:bg-mist-100 disabled:cursor-not-allowed disabled:opacity-50';

export function IssueReader({ title, pdfUrl, pdfAvailable, pageCount, initialPage, articles }: Props) {
  const clamp = (n: number) => {
    if (!Number.isFinite(n)) return 1;
    const v = Math.max(1, Math.floor(n));
    return pageCount ? Math.min(v, pageCount) : v;
  };

  const [page, setPage] = useState(() => clamp(initialPage));
  const [input, setInput] = useState(() => String(clamp(initialPage)));
  const [tocOpen, setTocOpen] = useState(false);

  const goTo = (n: number) => {
    const p = clamp(n);
    setPage(p);
    setInput(String(p));
  };

  const jumpToArticle = (a: IssueArticle) => {
    if (a.page === null) return;
    goTo(a.page);
    setTocOpen(false);
    document.getElementById('okuyucu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const groups = articles.reduce<{ category: string; items: IssueArticle[] }[]>((acc, a) => {
    const g = acc.find((x) => x.category === a.category);
    if (g) g.items.push(a);
    else acc.push({ category: a.category, items: [a] });
    return acc;
  }, []);

  const active =
    articles
      .filter((a) => a.page !== null && a.page <= page)
      .sort((a, b) => (b.page ?? 0) - (a.page ?? 0))[0] ?? null;

  const src = pdfUrl ? `${pdfUrl}#page=${page}&view=FitH&navpanes=0` : null;
  const canRead = pdfAvailable && src !== null;

  return (
    <div className="grid gap-6 lg:grid-cols-[19rem_1fr]">
      {/* İçindekiler / bölümler */}
      <aside aria-label="İçindekiler" className="lg:sticky lg:top-4 lg:self-start">
        <button
          type="button"
          onClick={() => setTocOpen(!tocOpen)}
          aria-expanded={tocOpen}
          aria-controls="icindekiler"
          className={`${toolBtn} w-full justify-center lg:hidden`}
        >
          <List size={16} aria-hidden="true" />
          {tocOpen ? 'İçindekileri gizle' : 'İçindekiler ve bölümler'}
        </button>
        <nav
          id="icindekiler"
          aria-label="İçindekiler ve bölümler"
          className={`${tocOpen ? 'block' : 'hidden'} card mt-3 p-4 lg:mt-0 lg:block`}
        >
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wide text-ink-muted">İçindekiler</h2>
          <div className="mt-3 space-y-5">
            {groups.map((g) => (
              <section key={g.category}>
                <h3 className="font-sans text-sm font-semibold text-gold-700">{g.category}</h3>
                <ul className="mt-1.5 space-y-1.5">
                  {g.items.map((a) => {
                    const isActive = active?.id === a.id;
                    const inner = (
                      <>
                        <span className="block font-display text-[1.02rem] leading-snug text-navy-900">{a.title}</span>
                        <span className="mt-0.5 flex items-center justify-between gap-2 text-sm text-ink-muted">
                          <span>{a.authors.join(', ')}</span>
                          {a.page !== null && <span className="shrink-0 font-semibold">s. {a.page}</span>}
                        </span>
                      </>
                    );
                    return (
                      <li key={a.id}>
                        {a.page !== null && canRead ? (
                          <button
                            type="button"
                            onClick={() => jumpToArticle(a)}
                            aria-current={isActive ? 'true' : undefined}
                            className={`w-full rounded-control border px-3 py-2 text-left transition-colors duration-150 hover:bg-mist-100 ${
                              isActive ? 'border-gold-400 bg-cream' : 'border-transparent'
                            }`}
                          >
                            {inner}
                          </button>
                        ) : (
                          <div className="rounded-control border border-transparent px-3 py-2">{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </nav>
      </aside>

      {/* Okuyucu */}
      <section id="okuyucu" aria-label={`${title} okuyucusu`} className="min-w-0 scroll-mt-4">
        <div className="card flex flex-wrap items-center gap-2 p-2.5">
          <button type="button" className={toolBtn} disabled={!canRead || page <= 1} onClick={() => goTo(page - 1)}>
            <ChevronLeft size={16} aria-hidden="true" />
            Önceki
          </button>
          <form
            className="flex items-center gap-1.5 text-sm text-ink-muted"
            onSubmit={(e) => {
              e.preventDefault();
              goTo(Number.parseInt(input, 10));
            }}
          >
            <label htmlFor="sayfa-no">Sayfaya git</label>
            <input
              id="sayfa-no"
              inputMode="numeric"
              value={input}
              onChange={(e) => setInput(e.target.value.replace(/\D/g, ''))}
              disabled={!canRead}
              className="field w-16 px-2 py-1.5 text-center text-sm"
            />
            {pageCount !== null && <span>/ {pageCount}</span>}
          </form>
          <button
            type="button"
            className={toolBtn}
            disabled={!canRead || (pageCount !== null && page >= pageCount)}
            onClick={() => goTo(page + 1)}
          >
            Sonraki
            <ChevronRight size={16} aria-hidden="true" />
          </button>

          {pdfUrl && pdfAvailable && (
            <div className="ml-auto flex flex-wrap gap-2">
              <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className={toolBtn}>
                <ExternalLink size={16} aria-hidden="true" />
                Yeni sekmede aç
              </a>
              <a href={pdfUrl} download className={toolBtn}>
                <Download size={16} aria-hidden="true" />
                PDF indir
              </a>
            </div>
          )}
        </div>

        <div className="card mt-3 overflow-hidden">
          {canRead ? (
            <iframe
              key={`${pdfUrl}-${page}`}
              src={src}
              title={`${title} PDF okuyucusu`}
              className="block h-[72vh] min-h-[26rem] w-full bg-mist-100"
            />
          ) : (
            <div className="flex h-[40vh] min-h-[16rem] items-center justify-center bg-mist-100 px-6 text-center text-ink-muted">
              Bu sayının PDF dosyası şu an görüntülenemiyor.
            </div>
          )}
        </div>
        {canRead && (
          <p className="mt-3 text-sm text-ink-muted">
            PDF bu cihazda görünmüyorsa veya yalnızca ilk sayfa görünüyorsa “Yeni sekmede aç” ya da “PDF indir” seçeneğini
            kullanın.
          </p>
        )}
      </section>
    </div>
  );
}
