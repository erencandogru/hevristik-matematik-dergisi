import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { serviceKeyForDerivation } from '@/lib/supabase';
import { userService } from '@/services';
import type { PublicUser } from '@/types';

// DEMO oturum sistemi: imzalı, httpOnly çerez. Gerçek kimlik doğrulama (Supabase Auth vb.) yerine geçmez.

export const SESSION_COOKIE = 'hmd_session';
const SESSION_SECONDS = 60 * 60 * 8; // 8 saat

const g = globalThis as unknown as { __hmdSecret?: string };

function secret(): string {
  // .env.local içindeki DEMO_SESSION_SECRET kullanılır; yoksa süreç başına rastgele üretilir
  // (bu durumda sunucu yeniden başlayınca oturumlar geçersiz olur).
  if (process.env.DEMO_SESSION_SECRET) return process.env.DEMO_SESSION_SECRET;
  // Sunucusuz ortamda (Vercel) tüm örneklerin aynı anahtarı kullanması gerekir: Supabase anahtarından türet.
  const k = serviceKeyForDerivation();
  if (k) return createHash('sha256').update(`hmd-session:${k}`).digest('hex');
  return (g.__hmdSecret ??= randomBytes(32).toString('hex'));
}

const sign = (data: string) => createHmac('sha256', secret()).update(data).digest('base64url');

export function createSessionToken(userId: string): string {
  const payload = Buffer.from(JSON.stringify({ uid: userId, exp: Date.now() + SESSION_SECONDS * 1000 })).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

function readSessionToken(token: string | undefined): string | null {
  if (!token) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { uid?: string; exp?: number };
    if (!data.uid || !data.exp || data.exp < Date.now()) return null;
    return data.uid;
  } catch {
    return null;
  }
}

export async function setSessionCookie(userId: string): Promise<void> {
  const jar = await cookies();
  jar.set(SESSION_COOKIE, createSessionToken(userId), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_SECONDS,
    secure: process.env.DEMO_COOKIE_SECURE === 'true', // HTTPS'e geçildiğinde true yapın
  });
}

export async function clearSessionCookie(): Promise<void> {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
}

/** Oturum açmış kullanıcıyı (parola özeti olmadan) döndürür; yoksa null. */
export async function getSessionUser(): Promise<PublicUser | null> {
  const jar = await cookies();
  const uid = readSessionToken(jar.get(SESSION_COOKIE)?.value);
  if (!uid) return null;
  const user = await userService.findById(uid);
  if (!user) return null;
  const { passwordHash: _omit, ...pub } = user;
  return pub;
}

/** Sayfa koruması: giriş yoksa giriş sayfasına, dönüşte `nextPath`'e yönlendirir. */
export async function requireUser(nextPath: string): Promise<PublicUser> {
  const user = await getSessionUser();
  if (!user) redirect(`/giris?next=${encodeURIComponent(nextPath)}`);
  return user;
}

export async function requireAdmin(nextPath: string): Promise<PublicUser> {
  const user = await requireUser(nextPath);
  if (user.role !== 'admin') redirect('/');
  return user;
}
