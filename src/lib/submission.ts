// Hem istemci (form) hem sunucu (API) tarafından kullanılan ortak kurallar. Node'a özgü import içermez.

// Dergideki içerik bölümleri = yazı gönderim kategorileri (tek kaynak).
export const SUBMISSION_CATEGORIES = [
  'Finans Matematiği',
  'Güncel Matematik',
  'Strateji ve Oyun Teorisi',
  'Origami Atölyesi',
  'Bulmaca Köşesi',
] as const;

export type SubmissionCategory = (typeof SUBMISSION_CATEGORIES)[number];

export const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
export const ALLOWED_EXTENSIONS = ['doc', 'docx'] as const;

export function isValidCategory(value: unknown): value is SubmissionCategory {
  return typeof value === 'string' && (SUBMISSION_CATEGORIES as readonly string[]).includes(value);
}

export function getExtension(fileName: string): string {
  const i = fileName.lastIndexOf('.');
  return i < 0 ? '' : fileName.slice(i + 1).toLowerCase();
}

/** Dosya adı ve boyutu için ortak denetim. Hata varsa Türkçe mesaj döner, yoksa null. */
export function validateFileMeta(fileName: string, size: number): string | null {
  const ext = getExtension(fileName);
  if (!(ALLOWED_EXTENSIONS as readonly string[]).includes(ext)) {
    return 'Yalnızca Word dosyaları (.doc veya .docx) kabul edilir. PDF ve diğer dosya türleri yüklenemez.';
  }
  if (size <= 0) return 'Seçilen dosya boş görünüyor.';
  if (size > MAX_FILE_BYTES) return `Dosya boyutu en fazla ${MAX_FILE_BYTES / 1024 / 1024} MB olabilir.`;
  return null;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/** Yönlendirme hedefi yalnızca sitenin kendi içindeki yollar olabilir (açık yönlendirme açığını önler). */
export function safeNextPath(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  if (!value.startsWith('/') || value.startsWith('//') || value.includes('\\')) return fallback;
  return value;
}
