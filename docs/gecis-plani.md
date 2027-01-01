# Veritabanına geçiş planı (Supabase/PostgreSQL)

Şu an yapılmadı. Sıra:
1. `src/repositories/types.ts` arayüzlerini sabitle (kullanıcı ve başvuru yazma işlemleri bellek içi demo olarak mevcuttur).
2. `supabase/migrations/*.sql` yaz (veri-modeli.md'ye göre).
3. Her tabloda RLS aç; politikaları rol bazlı yaz ve **yetkisiz erişim testleri** yap.
4. `src/repositories/supabase/` altında aynı arayüzleri uygulayan sınıflar yaz; `src/services/index.ts` içinde `DATA_PROVIDER=supabase` ile seç.
5. Kimlik doğrulama: Supabase Auth (e-posta doğrulama, parola sıfırlama). Demo oturum sistemi (`src/lib/session.ts`) ve `npm run seed:demo` hesapları üretimde kaldırılır.
6. Dosyalar: gizli başvuru dosyaları için **özel (private) depolama + imzalı URL**; tür/boyut kontrolü.
7. Gizli anahtarlar yalnızca sunucu ortam değişkenlerinde (`.env.local`), asla `NEXT_PUBLIC_` ile değil.
8. Yedekleme/kurtarma ve güncelleme prosedürünü belgele.
