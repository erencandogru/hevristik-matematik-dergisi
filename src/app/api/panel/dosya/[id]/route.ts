import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/session';
import { createSignedDownloadUrl, SUBMISSIONS_BUCKET } from '@/lib/supabase';
import { submissionService } from '@/services';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Yalnızca yönetici: başvuru dosyası için 60 saniyelik imzalı indirme adresine yönlendirir.
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') return new Response('Yetkisiz', { status: 403 });

  const { id } = await params;
  const s = await submissionService.getById(id);
  if (!s?.storagePath) return new Response('Dosya bulunamadı', { status: 404 });

  const url = await createSignedDownloadUrl(SUBMISSIONS_BUCKET, s.storagePath, s.fileName);
  if (!url) return new Response('İndirme adresi oluşturulamadı', { status: 502 });
  return NextResponse.redirect(url);
}
