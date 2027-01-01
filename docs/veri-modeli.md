# Veri modeli (plan)

Gerçek veritabanı henüz yok. Tablolar `src/types/index.ts` ile eşleşecek. Dergi **hakemsizdir**; makale ve hakemlik tabloları yoktur.

| Varlık | Önemli alanlar | İlişkiler |
|---|---|---|
| users | id, ad, e-posta, parola özeti, rol (`admin` / `user`), oluşturulma | auth kullanıcısına 1-1 |
| journal_settings | ad, logo, ISSN, iletişim, ilişki durumu | tek satır |
| editorial_board_members | ad, unvan, kurum, görev, sıra | — |
| issues | cilt, sayı, yıl, durum, yayın tarihi, pdf, arşivde görünsün | — |
| submissions (yazı başvuruları) | dosya adı, boyut, tür (doc/docx), kategori, gönderim tarihi, gönderen | users'a bağlı |
| submission_files (gerçek depolama gelince) | depolama yolu, **gizlilik** | submissions'a bağlı |
| audit_logs | kim, ne, ne zaman | salt eklenir |

Yazı kategorileri `src/lib/submission.ts` içindeki sabit listedir (6 tema).
Kurallar: kamuya açık okuma yalnızca `status = published` ve sayı yayımlanmış/arşivde görünür ise.
Başvuru kayıtları yalnızca yönetici rolüne (RLS ile) açık olacak.
