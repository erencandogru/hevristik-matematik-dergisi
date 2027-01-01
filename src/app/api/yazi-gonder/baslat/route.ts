import { randomUUID } from 'node:crypto';
import { getSessionUser } from '@/lib/session';
import { getExtension, isValidCategory, validateFileMeta } from '@/lib/submission';
import { createSignedUploadUrl, isSupabaseConfigured, SUBMISSIONS_BUCKET } from '@/lib/supabase';
import { cleanFileName } from '@/lib/upload-check';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// 1. adım: doğrulama + tarayıcının dosyayı doğrudan Supabase depolamasına yükleyeceği imzalı adres.
// (Dosya Vercel fonksiyonundan geçmez; böylece fonksiyonların ~4,5 MB istek sınırına takılmayız.)
export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: 'Yazı göndermek için giriş yapmalısınız.' }, { status: 401 });

  const body = (await request.json().catch(() => null)) as { fileName?: unknown; size?: unknown; category?: unknown } | null;
  const fileName = typeof body?.fileName === 'string' ? cleanFileName(body.fileName) : '';
  const size = typeof body?.size === 'number' ? body.size : 0;
  if (!isValidCategory(body?.category)) return Response.json({ error: 'Lütfen yazınız için bir kategori seçin.' }, { status: 400 });
  const metaError = validateFileMeta(fileName, size);
  if (metaError) return Response.json({ error: metaError }, { status: 400 });

  // Supabase yapılandırılmadıysa (yerel demo) istemci eski tek adımlı yöntemi kullanır.
  if (!isSupabaseConfigured()) return Response.json({ mode: 'legacy' });

  const id = randomUUID();
  const path = `${user.id}/${id}.${getExtension(fileName)}`;
  try {
    const uploadUrl = await createSignedUploadUrl(SUBMISSIONS_BUCKET, path);
    return Response.json({ mode: 'direct', id, uploadUrl });
  } catch {
    return Response.json({ error: 'Dosya depolama şu an kullanılamıyor. Lütfen daha sonra tekrar deneyin.' }, { status: 503 });
  }
}
