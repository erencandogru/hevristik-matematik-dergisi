import { verifyPassword } from '@/lib/password';
import { setSessionCookie } from '@/lib/session';
import { userService } from '@/services';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Basit deneme sınırı (demo): aynı e-posta için 5 hatalı denemeden sonra 60 sn bekletir.
const g = globalThis as unknown as { __hmdAttempts?: Map<string, { n: number; until: number }> };
const attempts = (g.__hmdAttempts ??= new Map());

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: unknown; password?: unknown } | null;
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body?.password === 'string' ? body.password : '';
  if (!email || !password) return Response.json({ error: 'E-posta ve parola gereklidir.' }, { status: 400 });

  const a = attempts.get(email);
  if (a && a.n >= 5 && a.until > Date.now()) {
    return Response.json({ error: 'Çok fazla hatalı deneme. Lütfen bir dakika sonra tekrar deneyin.' }, { status: 429 });
  }

  const user = await userService.findByEmail(email);
  const ok = user ? await verifyPassword(password, user.passwordHash) : false;
  if (!user || !ok) {
    attempts.set(email, { n: (a && a.until > Date.now() ? a.n : 0) + 1, until: Date.now() + 60_000 });
    return Response.json({ error: 'E-posta veya parola hatalı.' }, { status: 401 });
  }

  attempts.delete(email);
  await setSessionCookie(user.id);
  return Response.json({ ok: true, role: user.role });
}
