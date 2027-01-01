import { getExtension, isValidCategory, validateFileMeta } from '@/lib/submission';
import { getSessionUser } from '@/lib/session';
import { looksLikeWord } from '@/lib/upload-check';
import { submissionService } from '@/services';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: 'Yazı göndermek için giriş yapmalısınız.' }, { status: 401 });

  const form = await request.formData().catch(() => null);
  const file = form?.get('file');
  const category = form?.get('category');

  if (!(file instanceof File)) return Response.json({ error: 'Lütfen bir Word dosyası seçin.' }, { status: 400 });
  if (!isValidCategory(category)) return Response.json({ error: 'Lütfen yazınız için bir kategori seçin.' }, { status: 400 });

  // Yol bileşenlerini at, uzunluğu sınırla.
  const fileName = file.name.replace(/^.*[\\/]/, '').slice(0, 200);
  const metaError = validateFileMeta(fileName, file.size);
  if (metaError) return Response.json({ error: metaError }, { status: 400 });

  // Uzantıya ek olarak dosyanın gerçek biçimini (ilk baytlar) denetle.
  const head = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const ext = getExtension(fileName) as 'doc' | 'docx';
  if (!looksLikeWord(ext, head)) {
    return Response.json({ error: 'Dosya geçerli bir Word belgesi gibi görünmüyor. Lütfen .doc veya .docx dosyası yükleyin.' }, { status: 400 });
  }

  // Yerel demo (Supabase yok): dosya içeriği saklanmaz; yalnızca üst bilgiler kaydedilir.
  const submission = await submissionService.create({
    fileName,
    fileSize: file.size,
    fileType: ext,
    category,
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
  });

  return Response.json({ ok: true, id: submission.id, fileName: submission.fileName, category: submission.category }, { status: 201 });
}
