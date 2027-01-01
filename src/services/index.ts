import {
  mockIssueRepository,
  mockJournalRepository,
  mockSubmissionRepository,
  mockUserRepository,
} from '@/repositories/mock';
import { supabaseSubmissionRepository, supabaseUserRepository } from '@/repositories/supabase';
import { isSupabaseConfigured } from '@/lib/supabase';
import type { IssueRepository, JournalRepository, SubmissionRepository, UserRepository } from '@/repositories/types';

/**
 * Tek bağlantı noktası: hangi veri sağlayıcısı kullanılacağı burada seçilir.
 * Supabase eklendiğinde DATA_PROVIDER=supabase iken ilgili depolar döndürülecek.
 * Sayfalar bu dosyadan başka bir yerden veri almamalıdır.
 */
function getRepositories(): {
  journal: JournalRepository;
  issues: IssueRepository;
  users: UserRepository;
  submissions: SubmissionRepository;
} {
  // Supabase anahtarları tanımlıysa kullanıcılar ve yazı başvuruları kalıcı veritabanında tutulur;
  // tanımlı değilse (yerel geliştirme) bellek içi demo veri kullanılır. Sayılar şimdilik örnek veri dosyasından gelir.
  const useSupabase = isSupabaseConfigured();
  return {
    journal: mockJournalRepository,
    issues: mockIssueRepository,
    users: useSupabase ? supabaseUserRepository : mockUserRepository,
    submissions: useSupabase ? supabaseSubmissionRepository : mockSubmissionRepository,
  };
}

const repos = getRepositories();

export const journalService = {
  getSettings: () => repos.journal.getSettings(),
  getStaticPage: (slug: string) => repos.journal.getStaticPage(slug),
  listStaticPageSlugs: () => repos.journal.listStaticPageSlugs(),
};

export const issueService = {
  listPublicIssues: () => repos.issues.listPublicIssues(),
  getCurrentIssue: () => repos.issues.getCurrentPublicIssue(),
  getIssueBySlug: (slug: string) => repos.issues.getPublicIssueBySlug(slug),
};

export const userService = {
  findByEmail: (email: string) => repos.users.findByEmail(email),
  findById: (id: string) => repos.users.findById(id),
  create: (...args: Parameters<UserRepository['create']>) => repos.users.create(...args),
};

export const submissionService = {
  create: (...args: Parameters<SubmissionRepository['create']>) => repos.submissions.create(...args),
  listAll: () => repos.submissions.listAll(),
  getById: (id: string) => repos.submissions.getById(id),
};
