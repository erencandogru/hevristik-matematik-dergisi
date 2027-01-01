import type { JournalSettings } from '@/types';

/**
 * Marka ve dergi kimliği: TEK yerden değiştirilir.
 * Üniversiteyle resmî ilişki kesinleşince `affiliationConfirmed` true yapılır
 * ve ad/logo gerekirse güncellenir. İleride bu veri "Journal settings" tablosundan gelecek.
 */
export const journalSettings: JournalSettings = {
  name: 'Hevristik Matematik Dergisi',
  shortName: 'Hevristik Matematik Dergisi',
  tagline: 'Matematik yazılarının buluştuğu dergi platformu',
  affiliationConfirmed: false,
  logoPath: '/brand/logo.png',
  contactEmail: null, // Belirlenecek
  issn: null, // Belirlenecek; uydurulmaz
  publicationFrequency: null, // Belirlenecek
};
