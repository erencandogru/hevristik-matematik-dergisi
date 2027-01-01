import { getSessionUser } from '@/lib/session';
import { getExtension, isValidCategory, MAX_FILE_BYTES, validateFileMeta } from '@/lib/submission';
import { deleteObject, isSupabaseConfigured, peekObject, SUBMISSIONS_BUCKET } from '@/lib/supabase';
import { cleanFileName, looksLikeWord } from '@/lib/upload-check';
import { submissionService } from '@/services';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const uuidRe = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// 2. adım: dosya depoya yüklendikten sonra gerçekten orada mı, geçerli bir Word belgesi mi diye bakılır ve kayıt oluşturulur.
export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: 'Yazı göndermek için giriş yapmalısınız.' }, { status: 401 });
  if (!isSupabaseConfigured()) return Response.json({ error: 'Depolama yapılandırılmamış.' }, { status: 503 });

  const body = (await request.json().catch(() => null)) as { id?: unknown; fileName?: unknown; category?: unknown } | null;
  const id = typeof body?.id === 'string' ? body.id : '';
  const fileName = typeof body?.fileName === 'string' ? cleanFileName(body.fileName) : '';
  const category = body?.category;
  if (!uuidRe.test(id) || !isValidCategory(category)) return Response.json({ error: 'Geçersiz istek.' }, { status: 400 });

  const ext = getExtension(fileName) as 'doc' | 'docx';
  if (validateFileMeta(fileName, 1)) return Response.json({ error: 'Geçersiz dosya.' }, { status: 400 });

  // Yol, oturum açan kullanıcının kimliğinden türetilir; başkasının dosyası sahiplenilemez.
  const path = `${user.id}/${id}.${ext}`;
  const info = await peekObject(SUBMISSIONS_BUCKET, path);
  if (!info) return Response.json({ error: 'Yüklenen dosya bulunamadı. Lütfen tekrar deneyin.' }, { status: 400 });

  if (info.size <= 0 || info.size > MAX_FILE_BYTES || !looksLikeWord(ext, info.head)) {
    await deleteObject(SUBMISSIONS_BUCKET, path);
    return Response.json({ error: 'Dosya geçerli bir Word belgesi gibi görünmüyor veya çok büyük. Lütfen .doc/.docx (en fazla 10 MB) yükleyin.' }, { status: 400 });
  }

  try {
    const s = await submissionService.create({
      id,
      fileName,
      fileSize: info.size,
      fileType: ext,
      category,
      storagePath: path,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
    });
    return Response.json({ ok: true, id: s.id, fileName: s.fileName, category: s.category }, { status: 201 });
  } catch {
    return Response.json({ error: 'Kayıt oluşturulamadı. Lütfen tekrar deneyin.' }, { status: 500 });
  }
}
