import { randomUUID } from 'node:crypto';
import { journalSettings } from '@/lib/journal.config';
import { hashPassword } from '@/lib/password';
import { issues } from '@/mock-data/issues';
import { staticPages } from '@/mock-data/pages';
import type { Issue, Submission, UserAccount } from '@/types';
import type { IssueRepository, JournalRepository, SubmissionRepository, UserRepository } from '../types';

// ÖRNEK VERİ SAĞLAYICISI — üretim veritabanı değildir. Veriler sunucu belleğindedir;
// sunucu yeniden başlatılınca kullanıcı ve başvuru kayıtları silinir.

const isPublicIssue = (i: Issue) => i.status === 'published' && i.showInArchive;

export const mockJournalRepository: JournalRepository = {
  async getSettings() {
    return journalSettings;
  },
  async getStaticPage(slug) {
    return staticPages.find((p) => p.slug === slug) ?? null;
  },
  async listStaticPageSlugs() {
    return staticPages.map((p) => p.slug);
  },
};

export const mockIssueRepository: IssueRepository = {
  async listPublicIssues() {
    return issues
      .filter(isPublicIssue)
      .sort((a, b) => b.year - a.year || b.volume - a.volume || b.number - a.number);
  },
  async getCurrentPublicIssue() {
    const list = await this.listPublicIssues();
    return list[0] ?? null;
  },
  async getPublicIssueBySlug(slug) {
    return issues.filter(isPublicIssue).find((i) => i.slug === slug) ?? null;
  },
};

// ---- Bellek içi depo (HMR ve route'lar arasında paylaşılsın diye globalThis üzerinde) ----

interface DemoStore {
  users: UserAccount[];
  submissions: Submission[];
  seeding: Promise<void> | null;
}

const g = globalThis as unknown as { __hmdStore?: DemoStore };
const store: DemoStore = (g.__hmdStore ??= { users: [], submissions: [], seeding: null });

const norm = (email: string) => email.trim().toLowerCase();

/**
 * Demo hesaplarını ortam değişkenlerinden tohumlar (şifre kodda YOKTUR).
 * Değişkenler `npm run seed:demo` ile .env.local dosyasına yazılır.
 * Değişken yoksa hesap oluşturulmaz.
 */
async function seedFromEnv(): Promise<void> {
  const seeds: { name: string; role: UserAccount['role']; email?: string; password?: string }[] = [
    { name: 'Demo Yönetici', role: 'admin', email: process.env.DEMO_ADMIN_EMAIL, password: process.env.DEMO_ADMIN_PASSWORD },
    { name: 'Demo Kullanıcı', role: 'user', email: process.env.DEMO_USER_EMAIL, password: process.env.DEMO_USER_PASSWORD },
  ];
  for (const s of seeds) {
    if (!s.email || !s.password) continue;
    if (store.users.some((u) => u.email === norm(s.email!))) continue;
    store.users.push({
      id: randomUUID(),
      name: s.name,
      email: norm(s.email),
      role: s.role,
      passwordHash: await hashPassword(s.password),
      createdAt: new Date().toISOString(),
    });
  }
}

function ensureSeeded(): Promise<void> {
  return (store.seeding ??= seedFromEnv());
}

const toPublic = ({ passwordHash: _omit, ...rest }: UserAccount) => rest;

export const mockUserRepository: UserRepository = {
  async findByEmail(email) {
    await ensureSeeded();
    return store.users.find((u) => u.email === norm(email)) ?? null;
  },
  async findById(id) {
    await ensureSeeded();
    return store.users.find((u) => u.id === id) ?? null;
  },
  async create(input) {
    await ensureSeeded();
    const user: UserAccount = {
      id: randomUUID(),
      name: input.name.trim(),
      email: norm(input.email),
      role: input.role,
      passwordHash: input.passwordHash,
      createdAt: new Date().toISOString(),
    };
    store.users.push(user);
    return toPublic(user);
  },
};

export const mockSubmissionRepository: SubmissionRepository = {
  async create(input) {
    const submission: Submission = {
      ...input,
      id: input.id ?? randomUUID(),
      storagePath: input.storagePath ?? null,
      submittedAt: new Date().toISOString(),
    };
    store.submissions.push(submission);
    return submission;
  },
  async listAll() {
    return [...store.submissions].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  },
  async getById(id) {
    return store.submissions.find((s) => s.id === id) ?? null;
  },
};
