import { hashPassword } from '@/lib/password';
import { setSessionCookie } from '@/lib/session';
import { userService } from '@/services';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { name?: unknown; email?: unknown; password?: unknown } | null;
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body?.password === 'string' ? body.password : '';

  if (name.length < 2 || name.length > 100) return Response.json({ error: 'Lütfen adınızı ve soyadınızı girin.' }, { status: 400 });
  if (!EMAIL_RE.test(email) || email.length > 200) return Response.json({ error: 'Geçerli bir e-posta adresi girin.' }, { status: 400 });
  if (password.length < 8 || password.length > 200) return Response.json({ error: 'Parola en az 8 karakter olmalıdır.' }, { status: 400 });

  if (await userService.findByEmail(email)) {
    return Response.json({ error: 'Bu e-posta adresiyle zaten bir hesap var. Giriş yapmayı deneyin.' }, { status: 409 });
  }

  // Kayıt olan herkes yalnızca "user" rolü alır; yönetici rolü bu yoldan verilemez.
  const user = await userService.create({ name, email, passwordHash: await hashPassword(password), role: 'user' });
  await setSessionCookie(user.id);
  return Response.json({ ok: true, role: user.role }, { status: 201 });
}
