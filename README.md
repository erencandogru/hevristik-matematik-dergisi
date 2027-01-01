# Hevristik Matematik Dergisi — Yayın Platformu

Bu klasör bir **Next.js + TypeScript + Tailwind** projesidir. Şu an **demo/prototip** durumundadır:
veritabanı, gerçek dosya depolama ve alan adı **yoktur**. Dergi **hakemsizdir**; makale ve hakemlik sistemi yoktur.
Kullanıcı hesapları ve yazı başvuruları **sunucu belleğinde** tutulur (sunucu yeniden başlayınca silinir); yüklenen dosyaların **içeriği saklanmaz**.

## 1) Bilgisayarınıza hazırlık (bir kez)
1. **Node.js** kurun: https://nodejs.org adresinden **LTS** sürümü (20 veya 22) indirip kurun.
2. Kurulumu kontrol edin. Windows'ta **PowerShell**, Mac'te **Terminal** açın ve yazın:
   ```
   node -v
   ```
   `v20...` veya `v22...` gibi bir sürüm görmelisiniz.

## 2) Projeyi çalıştırma
1. Zip dosyasını bir klasöre çıkarın (ör. Masaüstü). `hevristik-matematik-dergisi` adında bir klasör oluşur.
2. Terminali **bu klasörün içinde** açın:
   - Windows: klasörü Gezgin'de açın, adres çubuğuna `powershell` yazıp Enter'a basın.
   - Mac: klasöre sağ tıklayıp "Klasörde Yeni Terminal" seçin (veya `cd Masaüstü/hevristik-matematik-dergisi`).
3. Aşağıdaki komutları **sırayla, bu klasörde** çalıştırın:
   ```
   npm install
   npm run seed:demo   # yalnızca .env.local yoksa; demo yönetici/kullanıcı parolalarını üretir ve ekrana yazar
   npm run dev
   ```
   (ZIP içinde hazır bir `.env.local` varsa `seed:demo` adımını atlayabilirsiniz. Yeni parola için: `npm run seed:demo -- --force`, sonra sunucuyu yeniden başlatın.)
   - `npm install` birkaç dakika sürebilir (internet gerekir). Yalnızca ilk seferde gerekir.
   - `npm run dev` sitenin geliştirme sunucusunu başlatır.
4. Tarayıcıda **http://localhost:3000** adresini açın.
5. Durdurmak için terminalde `Ctrl + C`.

## 3) Hata kontrolü (aynı klasörde)
```
npm run typecheck   # TypeScript hatalarını arar
npm run build       # üretim derlemesi yapar
```
Hata alırsanız çıktıyı olduğu gibi kopyalayıp bana gönderin.

## Klasör yapısı
| Klasör | Ne işe yarar |
|---|---|
| `src/app` | Sayfalar (URL'ler). `page.tsx` = o adresin sayfası |
| `src/components` | Tekrar kullanılan arayüz parçaları (ui, layout, journal, brand) |
| `src/lib/journal.config.ts` | **Dergi adı, logo yolu, ISSN, e-posta** (marka değişikliği burada) |
| `src/app/globals.css` | **Renk tokenları** (logodan alınmış) |
| `src/types` | Veri tipleri |
| `src/mock-data` | Örnek veriler (gerçek değildir) |
| `src/repositories` | Veri erişim sözleşmesi + örnek sağlayıcı |
| `src/services` | Sayfaların veri aldığı tek nokta |
| `public/brand/logo.png` | Logo (değiştirmek için aynı adla değiştirin) |
| `docs` | Veri modeli ve veritabanına geçiş planı |

## Demo hesapları
`.env.local` dosyasındaki `DEMO_ADMIN_*` ve `DEMO_USER_*` değişkenlerinden her sunucu açılışında oluşturulur; parolalar kaynak kodda yoktur.
Yönetici: `/giris` ile girip `/panel` adresinde gelen yazı başvurularını görür. Kayıt olan herkes yalnızca "kullanıcı" rolü alır.

## Önemli notlar
- Yayımlanmış tek sayı Pilot Sayı (Sayı 1 - 2026)'dır (`src/mock-data/issues.ts`). PDF dosyası `public/issues/hevristik-matematik-dergisi-pilot-sayi-1.pdf` konumunda olmalıdır; yazıların PDF'teki başlangıç sayfaları (`page`) ve toplam sayfa sayısı (`pageCount`) aynı dosyada doldurulur. ISSN/editör bilgisi uydurulmaz.
- Site resmî bir üniversite yayını olarak sunulmaz (`journal.config.ts` → `affiliationConfirmed: false`).
- Logo: `public/brand/logo.png` (aynı adla değiştirilir). Tarayıcı sekmesi simgeleri `src/app/icon.png` (512x512) ve `src/app/apple-icon.png` dosyalarından gelir; logo değişince bunlar da aynı logodan yenilenmelidir.

## Supabase (kalıcı veri ve dosya depolama)
`SUPABASE_URL` ve `SUPABASE_SERVICE_ROLE_KEY` tanımlıysa kullanıcılar, yazı başvuruları ve yüklenen Word dosyaları Supabase'de saklanır;
tanımlı değilse site bellek içi demo veriyle çalışır. Kurulum için `docs/supabase-kurulum.sql` dosyasını Supabase SQL Editor'de çalıştırın,
ortam değişkenlerini `.env.example` dosyasındaki gibi (yerelde `.env.local`, Vercel'de Settings > Environment Variables) girin.
Yönetici hesabı, `DEMO_ADMIN_EMAIL` / `DEMO_ADMIN_PASSWORD` değerlerinden ilk istekte veritabanında oluşturulur.
