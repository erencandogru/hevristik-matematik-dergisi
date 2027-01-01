import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDateTime } from '@/lib/format';
import { Download } from 'lucide-react';
import { requireAdmin } from '@/lib/session';
import { formatFileSize } from '@/lib/submission';
import { submissionService } from '@/services';

export const metadata: Metadata = { title: 'Yazı başvurusu', robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requireAdmin(`/panel/basvurular/${id}`);
  const s = await submissionService.getById(id);
  if (!s) notFound();

  const rows: [string, string][] = [
    ['Dosya adı', s.fileName],
    ['Dosya türü', s.fileType === 'docx' ? 'Word (.docx)' : 'Word (.doc)'],
    ['Dosya boyutu', formatFileSize(s.fileSize)],
    ['Kategori', s.category],
    ['Gönderim tarihi', formatDateTime(s.submittedAt)],
    ['Gönderen', s.userName],
    ['Gönderen e-postası', s.userEmail],
  ];

  return (
    <div className="page-container py-14">
      <Link href="/panel" className="font-semibold text-navy-900">← Tüm başvurular</Link>
      <h1 className="mt-4 text-3xl">Yazı başvurusu</h1>
      <dl className="card mt-6 divide-y divide-mist-300">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 px-5 py-3 sm:grid-cols-[12rem_1fr]">
            <dt className="text-ink-muted">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      {s.storagePath ? (
        <a
          href={`/api/panel/dosya/${s.id}`}
          className="mt-5 inline-flex items-center gap-2 rounded-control bg-navy-900 px-5 py-2.5 font-semibold text-cream no-underline transition-[transform,background-color] duration-200 hover:bg-navy-700 motion-safe:hover:scale-[1.03]"
        >
          <Download size={18} aria-hidden="true" />
          Dosyayı indir
        </a>
      ) : (
        <p className="mt-4 text-sm text-ink-muted">
          Yerel demo: dosyanın içeriği saklanmadığı için indirilemez; yalnızca üst bilgiler görüntülenir.
        </p>
      )}
    </div>
  );
}
