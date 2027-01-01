// Demo hesaplarını (yönetici + normal kullanıcı) oluşturur.
// Parolalar burada rastgele üretilir ve .env.local dosyasına yazılır; kaynak koda GÖMÜLMEZ.
//
// Kullanım (proje klasöründe):
//   npm run seed:demo             -> .env.local yoksa oluşturur
//   npm run seed:demo -- --force  -> mevcut .env.local'i yeni parolalarla yeniden yazar
// Sonrasında geliştirme sunucusunu yeniden başlatın (npm run dev).

import { randomBytes } from 'node:crypto';
import { existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const target = resolve(process.cwd(), '.env.local');
const force = process.argv.includes('--force');

if (existsSync(target) && !force) {
  console.log('.env.local zaten var; dokunulmadı. Yeni parola üretmek için: npm run seed:demo -- --force');
  process.exit(0);
}

const pw = () => randomBytes(9).toString('base64url'); // 12 karakter
const admin = { email: 'yonetici@hevristik.example', password: pw() };
const user = { email: 'kullanici@hevristik.example', password: pw() };

writeFileSync(
  target,
  [
    '# `npm run seed:demo` tarafından üretildi. Git\'e eklemeyin.',
    `DEMO_ADMIN_EMAIL=${admin.email}`,
    `DEMO_ADMIN_PASSWORD=${admin.password}`,
    `DEMO_USER_EMAIL=${user.email}`,
    `DEMO_USER_PASSWORD=${user.password}`,
    `DEMO_SESSION_SECRET=${randomBytes(32).toString('hex')}`,
    '',
  ].join('\n'),
);

console.log('Demo hesapları .env.local dosyasına yazıldı:');
console.log(`  Yönetici : ${admin.email}  /  ${admin.password}`);
console.log(`  Kullanıcı: ${user.email}  /  ${user.password}`);
console.log('Sunucuyu (npm run dev) yeniden başlatın.');
