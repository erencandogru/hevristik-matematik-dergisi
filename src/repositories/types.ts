import type { Issue, JournalSettings, PublicUser, StaticPage, Submission, UserAccount } from '@/types';

/**
 * Veri erişim sözleşmesi. Sayfalar yalnızca bunu (services aracılığıyla) bilir.
 * Supabase'e geçerken aynı arayüzü uygulayan yeni bir sınıf yazılır; sayfalar değişmez.
 *
 * "Public" yöntemler YALNIZCA yayımlanmış içeriği döndürmek zorundadır.
 */
export interface JournalRepository {
  getSettings(): Promise<JournalSettings>;
  getStaticPage(slug: string): Promise<StaticPage | null>;
  listStaticPageSlugs(): Promise<string[]>;
}

export interface IssueRepository {
  listPublicIssues(): Promise<Issue[]>;
  getCurrentPublicIssue(): Promise<Issue | null>;
  getPublicIssueBySlug(slug: string): Promise<Issue | null>;
}

/** Hesaplar. Yetki denetimi çağıran katmanda (sunucuda) yapılır. */
export interface UserRepository {
  findByEmail(email: string): Promise<UserAccount | null>;
  findById(id: string): Promise<UserAccount | null>;
  create(input: { name: string; email: string; passwordHash: string; role: UserAccount['role'] }): Promise<PublicUser>;
}

/** Yazı başvuruları. Listeleme/okuma YALNIZCA yönetici için çağrılmalıdır. */
export interface SubmissionRepository {
  create(
    input: Omit<Submission, 'id' | 'submittedAt' | 'storagePath'> & { id?: string; storagePath?: string | null },
  ): Promise<Submission>;
  listAll(): Promise<Submission[]>;
  getById(id: string): Promise<Submission | null>;
}
