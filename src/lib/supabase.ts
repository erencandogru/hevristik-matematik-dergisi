// Supabase REST/Storage istemcisi (yalnızca SUNUCUDA kullanın; ek paket gerektirmez).
// Gizli anahtar (SUPABASE_SERVICE_ROLE_KEY) asla tarayıcıya gönderilmez ve NEXT_PUBLIC_ ile başlamaz.

export const SUBMISSIONS_BUCKET = 'submissions';

function baseUrl(): string | null {
  const u = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  return u ? u.replace(/\/+$/, '') : null;
}

function serviceKey(): string | null {
  return process.env.SUPABASE_SERVICE_ROLE_KEY || null;
}

/** Supabase bağlantısı yapılandırıldı mı? Değilse site bellek içi demo veriyle çalışır. */
export function isSupabaseConfigured(): boolean {
  return Boolean(baseUrl() && serviceKey());
}

/** Oturum imzası için kararlı bir anahtar: DEMO_SESSION_SECRET yoksa servis anahtarından türetilir. */
export function serviceKeyForDerivation(): string | null {
  return serviceKey();
}

function headers(extra?: Record<string, string>): Record<string, string> {
  const key = serviceKey()!;
  const h: Record<string, string> = { apikey: key, ...extra };
  // Eski tip (JWT) anahtarlar Authorization başlığı da ister; yeni "sb_secret_" anahtarlar istemez.
  if (key.startsWith('eyJ')) h.Authorization = `Bearer ${key}`;
  return h;
}

export class SupabaseError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

/** PostgREST (veritabanı) isteği. */
export async function db<T>(path: string, init: { method?: string; body?: unknown; prefer?: string } = {}): Promise<T> {
  const url = `${baseUrl()}/rest/v1/${path}`;
  const res = await fetch(url, {
    method: init.method ?? 'GET',
    cache: 'no-store',
    headers: headers({
      'Content-Type': 'application/json',
      ...(init.prefer ? { Prefer: init.prefer } : {}),
    }),
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new SupabaseError(`Supabase veritabanı hatası (${res.status}): ${text.slice(0, 300)}`, res.status);
  }
  if (res.status === 204) return undefined as T;
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

const storageUrl = () => `${baseUrl()}/storage/v1`;
const encPath = (p: string) => p.split('/').map(encodeURIComponent).join('/');

/** Tarayıcının dosyayı doğrudan depoya yükleyebileceği, kısa ömürlü imzalı adres. */
export async function createSignedUploadUrl(bucket: string, path: string): Promise<string> {
  const res = await fetch(`${storageUrl()}/object/upload/sign/${bucket}/${encPath(path)}`, {
    method: 'POST',
    cache: 'no-store',
    headers: headers({ 'Content-Type': 'application/json' }),
    body: '{}',
  });
  if (!res.ok) throw new SupabaseError(`Yükleme adresi alınamadı (${res.status})`, res.status);
  const data = (await res.json()) as { url?: string };
  if (!data.url) throw new SupabaseError('Yükleme adresi boş döndü', 500);
  return data.url.startsWith('http') ? data.url : `${storageUrl()}${data.url}`;
}

/** Yüklenen dosyanın ilk baytlarını ve toplam boyutunu okur (dosyanın tamamını indirmez). */
export async function peekObject(bucket: string, path: string): Promise<{ head: Uint8Array; size: number } | null> {
  const res = await fetch(`${storageUrl()}/object/${bucket}/${encPath(path)}`, {
    cache: 'no-store',
    headers: headers({ Range: 'bytes=0-7' }),
  });
  if (!res.ok) return null;
  const buf = new Uint8Array(await res.arrayBuffer());
  const range = res.headers.get('content-range'); // "bytes 0-7/12345"
  const total = range ? Number(range.split('/')[1]) : Number(res.headers.get('content-length') ?? buf.length);
  return { head: buf.slice(0, 8), size: Number.isFinite(total) ? total : buf.length };
}

export async function deleteObject(bucket: string, path: string): Promise<void> {
  await fetch(`${storageUrl()}/object/${bucket}/${encPath(path)}`, { method: 'DELETE', headers: headers() }).catch(() => undefined);
}

/** Yöneticinin dosyayı indirmesi için 60 saniyelik imzalı adres. */
export async function createSignedDownloadUrl(bucket: string, path: string, downloadName: string): Promise<string | null> {
  const res = await fetch(`${storageUrl()}/object/sign/${bucket}/${encPath(path)}`, {
    method: 'POST',
    cache: 'no-store',
    headers: headers({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ expiresIn: 60 }),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { signedURL?: string };
  if (!data.signedURL) return null;
  const full = data.signedURL.startsWith('http') ? data.signedURL : `${storageUrl()}${data.signedURL}`;
  return `${full}${full.includes('?') ? '&' : '?'}download=${encodeURIComponent(downloadName)}`;
}
