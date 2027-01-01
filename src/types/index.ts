// Alan tipleri. Veritabanına geçildiğinde tablolar bu tiplerle eşleşecek.

import type { SubmissionCategory } from '@/lib/submission';

export type IssueStatus = 'draft' | 'ready' | 'published' | 'archived';

/** Hakemsiz dergi: yalnızca yönetici ve normal kullanıcı rolü vardır. */
export type Role = 'admin' | 'user';

/** Bir sayının içindeki yazı. `page`: PDF'te yazının başladığı sayfa (bilinmiyorsa null). */
export interface IssueArticle {
  id: string;
  slug: string;
  title: string;
  authors: string[];
  category: SubmissionCategory;
  page: number | null;
  abstract: string;
}

export interface Issue {
  id: string;
  slug: string;
  volume: number;
  number: number;
  year: number;
  publishedAt: string | null; // ISO tarih
  title: string | null;
  editorNote: string | null;
  coverImage: string | null;
  status: IssueStatus;
  pdfUrl: string | null;
  /** PDF'in toplam sayfa sayısı (bilinmiyorsa null). */
  pageCount: number | null;
  articles: IssueArticle[];
  /** Herkese açık arşivde görünsün mü? */
  showInArchive: boolean;
  /** Örnek (demo) kayıt mı? Arayüzde etiketlenir. */
  isDemo: boolean;
}

export interface JournalSettings {
  name: string;
  shortName: string;
  tagline: string;
  /** Resmî kurum ilişkisi doğrulandı mı? Doğrulanana kadar false. */
  affiliationConfirmed: boolean;
  logoPath: string;
  contactEmail: string | null;
  issn: string | null;
  publicationFrequency: string | null;
}

export interface StaticPage {
  slug: string;
  title: string;
  summary: string;
  /** Taslak içerik mi? true ise sayfada "taslak" uyarısı görünür. */
  isDraft: boolean;
  sections: { heading: string; body: string[] }[];
}

/** Kullanıcı hesabı (demo). passwordHash hiçbir zaman istemciye gönderilmez. */
export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: Role;
  passwordHash: string;
  createdAt: string; // ISO
}

export type PublicUser = Omit<UserAccount, 'passwordHash'>;

/**
 * Yazı başvurusu: yalnızca dergi yönetimine iletilen bir kayıt.
 * `storagePath` doluysa dosya depoda saklanır (Supabase); null ise yalnızca üst bilgiler tutulur (yerel demo).
 */
export interface Submission {
  id: string;
  fileName: string;
  fileSize: number; // bayt
  fileType: 'doc' | 'docx';
  category: string; // SUBMISSION_CATEGORIES içindeki adlardan biri
  storagePath: string | null;
  submittedAt: string; // ISO
  userId: string;
  userName: string;
  userEmail: string;
}
