import { hashPassword } from '@/lib/password';
import { db, SupabaseError } from '@/lib/supabase';
import type { PublicUser, Submission, UserAccount } from '@/types';
import type { SubmissionRepository, UserRepository } from '../types';

// Supabase (Postgres) veri sağlayıcısı. Tablolar için docs/supabase-kurulum.sql dosyasına bakın.

interface UserRow {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  password_hash: string;
  created_at: string;
}

interface SubmissionRow {
  id: string;
  file_name: string;
  file_size: number;
  file_type: 'doc' | 'docx';
  category: string;
  storage_path: string | null;
  submitted_at: string;
  user_id: string;
  user_name: string;
  user_email: string;
}

const toUser = (r: UserRow): UserAccount => ({
  id: r.id,
  name: r.name,
  email: r.email,
  role: r.role,
  passwordHash: r.password_hash,
  createdAt: r.created_at,
});

const toSubmission = (r: SubmissionRow): Submission => ({
  id: r.id,
  fileName: r.file_name,
  fileSize: Number(r.file_size),
  fileType: r.file_type,
  category: r.category,
  storagePath: r.storage_path,
  submittedAt: r.submitted_at,
  userId: r.user_id,
  userName: r.user_name,
  userEmail: r.user_email,
});

const norm = (email: string) => email.trim().toLowerCase();
const uuidRe = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function insertUser(input: { name: string; email: string; passwordHash: string; role: UserAccount['role'] }): Promise<UserAccount> {
  const rows = await db<UserRow[]>('users', {
    method: 'POST',
    prefer: 'return=representation',
    body: { name: input.name.trim(), email: norm(input.email), role: input.role, password_hash: input.passwordHash },
  });
  return toUser(rows[0]);
}

async function findUserByEmail(email: string): Promise<UserAccount | null> {
  const rows = await db<UserRow[]>(`users?email=eq.${encodeURIComponent(norm(email))}&select=*&limit=1`);
  return rows[0] ? toUser(rows[0]) : null;
}

/**
 * Yönetici/demo hesaplarını ortam değişkenlerinden (parola kodda YOK) bir kez oluşturur.
 * Hesap zaten varsa dokunmaz; parola değişikliği için hesabı Supabase panelinden silip yeniden dağıtın.
 */
let seeding: Promise<void> | null = null;
function ensureSeeded(): Promise<void> {
  return (seeding ??= (async () => {
    const seeds: { name: string; role: UserAccount['role']; email?: string; password?: string }[] = [
      { name: 'Yönetici', role: 'admin', email: process.env.DEMO_ADMIN_EMAIL, password: process.env.DEMO_ADMIN_PASSWORD },
      { name: 'Demo Kullanıcı', role: 'user', email: process.env.DEMO_USER_EMAIL, password: process.env.DEMO_USER_PASSWORD },
    ];
    for (const s of seeds) {
      if (!s.email || !s.password) continue;
      try {
        if (await findUserByEmail(s.email)) continue;
        await insertUser({ name: s.name, email: s.email, role: s.role, passwordHash: await hashPassword(s.password) });
      } catch (e) {
        if (e instanceof SupabaseError && e.status === 409) continue; // başka bir örnek aynı anda oluşturdu
        seeding = null; // geçici hata: bir sonraki istekte yeniden dene
        throw e;
      }
    }
  })());
}

export const supabaseUserRepository: UserRepository = {
  async findByEmail(email) {
    await ensureSeeded();
    return findUserByEmail(email);
  },
  async findById(id) {
    if (!uuidRe.test(id)) return null;
    await ensureSeeded();
    const rows = await db<UserRow[]>(`users?id=eq.${id}&select=*&limit=1`);
    return rows[0] ? toUser(rows[0]) : null;
  },
  async create(input) {
    await ensureSeeded();
    const user = await insertUser(input);
    const { passwordHash: _omit, ...pub } = user;
    return pub as PublicUser;
  },
};

export const supabaseSubmissionRepository: SubmissionRepository = {
  async create(input) {
    const rows = await db<SubmissionRow[]>('submissions', {
      method: 'POST',
      prefer: 'return=representation',
      body: {
        ...(input.id ? { id: input.id } : {}),
        file_name: input.fileName,
        file_size: input.fileSize,
        file_type: input.fileType,
        category: input.category,
        storage_path: input.storagePath ?? null,
        user_id: input.userId,
        user_name: input.userName,
        user_email: input.userEmail,
      },
    });
    return toSubmission(rows[0]);
  },
  async listAll() {
    const rows = await db<SubmissionRow[]>('submissions?select=*&order=submitted_at.desc');
    return rows.map(toSubmission);
  },
  async getById(id) {
    if (!uuidRe.test(id)) return null;
    const rows = await db<SubmissionRow[]>(`submissions?id=eq.${id}&select=*&limit=1`);
    return rows[0] ? toSubmission(rows[0]) : null;
  },
};
