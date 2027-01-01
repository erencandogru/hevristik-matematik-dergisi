const dateFormatter = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
const dateTimeFormatter = new Intl.DateTimeFormat('tr-TR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

export function formatDate(iso: string | null): string {
  if (!iso) return 'Belirtilmemiş';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? 'Belirtilmemiş' : dateFormatter.format(d);
}

export function formatDateTime(iso: string | null): string {
  if (!iso) return 'Belirtilmemiş';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? 'Belirtilmemiş' : dateTimeFormatter.format(d);
}

/** Örn. "Pilot Sayı (Sayı 1 - 2026)" */
export function issueLabel(i: { title: string | null; number: number; year: number }): string {
  return i.title ? `${i.title} (Sayı ${i.number} - ${i.year})` : `Sayı ${i.number} - ${i.year}`;
}
const monthYearFormatter = new Intl.DateTimeFormat('tr-TR', { month: 'long', year: 'numeric' });

export function formatMonthYear(iso: string | null): string {
  if (!iso) return 'Belirtilmemiş';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? 'Belirtilmemiş' : monthYearFormatter.format(d);
}
