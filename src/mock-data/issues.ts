import type { Issue } from '@/types';

// PDF dosyası: public/issues/hevristik-matematik-dergisi-pilot-sayi-1.pdf
// `page` değerleri PDF'teki başlangıç sayfalarıdır; PDF'e bakarak doldurulduğunda
// okuyucudaki içindekiler/bölüm düğmeleri ilgili sayfaya atlar. `pageCount` toplam sayfa sayısıdır.
export const issues: Issue[] = [
  {
    id: 'issue-2026-1',
    slug: 'pilot-sayi-1-2026',
    volume: 1,
    number: 1,
    year: 2026,
    publishedAt: null,
    title: 'Pilot Sayı',
    editorNote: null,
    coverImage: null,
    status: 'published',
    pdfUrl: 'https://mwbttlvqgnjhxgmxirwr.supabase.co/storage/v1/object/public/issues/pilotsayi2027.pdf',
    pageCount: null,
    showInArchive: true,
    isDemo: false,
    articles: [
      {
        id: 'a1',
        title: 'Borsa Neyi Fiyatlar? Bir Matematik Öğrencisi Gözünden Piyasalar',
        authors: ['Beycan Emir SEZGİN'],
        category: 'Finans Matematiği',
        page: null,
      },
      {
        id: 'a2',
        title: "Riemann'ın Mirası, Claude'un Mantığı: Matematikte Yeni Bir Çağ mı Başlıyor?",
        authors: ['Yunus SERTBAŞ'],
        category: 'Güncel Matematik',
        page: null,
      },
      {
        id: 'a3',
        title: 'Go Oyunu',
        authors: ['Sude Naz BULUT'],
        category: 'Strateji ve Oyun Teorisi',
        page: null,
      },
      {
        id: 'a4',
        title: 'Kâğıttan Uzaya: Origami Küp Yapımı',
        authors: ['Meltem ILGIN'],
        category: 'Origami Atölyesi',
        page: null,
      },
      {
        id: 'a5',
        title: 'Çengel & Kare Bulmaca & Çözüm Anahtarı',
        authors: ['Umutcan ANDAÇ', 'Kadircan ŞENER'],
        category: 'Bulmaca Köşesi',
        page: null,
      },
    ],
  },
];
