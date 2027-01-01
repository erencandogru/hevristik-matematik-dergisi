import type { Metadata } from 'next';
import Link from 'next/link';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatDateTime } from '@/lib/format';
import { requireAdmin } from '@/lib/session';
import { formatFileSize } from '@/lib/submission';
import { submissionService } from '@/services';

export const metadata: Metadata = { title: 'Yönetim paneli', robots: { index: false } };

export default async function Page() {
  await requireAdmin('/panel');
  const submissions = await submissionService.listAll();

  return (
    <div className="page-container py-14">
      <h1 className="text-3xl sm:text-4xl">Yönetim paneli</h1>
      <p className="mt-3 text-lg text-ink-muted">Dergi yönetimine iletilen yazı başvuruları.</p>

      <div className="mt-8">
        {submissions.length === 0 ? (
          <EmptyState title="Henüz yazı başvurusu yok">Kullanıcılar yazı gönderdikçe burada listelenecek.</EmptyState>
        ) : (
          <>
            <p className="mb-3 text-sm text-ink-muted">Toplam {submissions.length} başvuru</p>
            <div className="card overflow-x-auto">
              <table className="w-full min-w-[40rem] text-left">
                <thead className="border-b border-mist-300 bg-mist-100 text-sm">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Dosya adı</th>
                    <th className="px-4 py-3 font-semibold">Kategori</th>
                    <th className="px-4 py-3 font-semibold">Gönderen</th>
                    <th className="px-4 py-3 font-semibold">Tarih</th>
                    <th className="px-4 py-3"><span className="sr-only">İncele</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-mist-300">
                  {submissions.map((s) => (
                    <tr key={s.id} className="transition-colors duration-150 hover:bg-mist-100/60">
                      <td className="px-4 py-3">
                        <p className="font-medium">{s.fileName}</p>
                        <p className="text-sm text-ink-muted">{formatFileSize(s.fileSize)}</p>
                      </td>
                      <td className="px-4 py-3">{s.category}</td>
                      <td className="px-4 py-3">
                        {s.userName}
                        <span className="block text-sm text-ink-muted">{s.userEmail}</span>
                      </td>
                      <td className="px-4 py-3 text-sm">{formatDateTime(s.submittedAt)}</td>
                      <td className="px-4 py-3 text-right">
                        <Link href={`/panel/basvurular/${s.id}`} className="font-semibold text-navy-900">İncele</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
