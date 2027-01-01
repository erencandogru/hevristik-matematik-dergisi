import type { Issue } from '@/types';

const OZET = 'Özet yazısı yüklenecektir.';
const PDF = '/issues/hevristik-matematik-dergisi-pilot-sayi-1.pdf';

export const issues: Issue[] = [
  {
    id: 'issue-2026-1',
    slug: 'pilot-sayi-1-2026',
    volume: 1,
    number: 1,
    year: 2026,
    publishedAt: '2026-12-01',
    title: 'Pilot Sayı',
    editorNote: null,
    coverImage: '/issues/pilot-sayi-1-kapak.jpg',
    status: 'published',
    pdfUrl: PDF,
    pageCount: 15,
    showInArchive: true,
    isDemo: false,
    articles: [
      {
        id: 'a1',
        slug: 'borsa-neyi-fiyatlar',
        title: 'Borsa Neyi Fiyatlar? Bir Matematik Öğrencisi Gözünden Piyasalar',
        authors: ['Beycan Emir SEZGİN'],
        category: 'Finans Matematiği',
        page: 3,
        abstract: OZET,
      },
      {
        id: 'a2',
        slug: 'riemann-claude',
        title: 'Riemann’ın Mirası, Claude’un Mantığı: Matematikte Yeni Bir Çağ mı Başlıyor?',
        authors: ['Yunus SERTBAŞ'],
        category: 'Güncel Matematik',
        page: 7,
        abstract: OZET,
      },
      {
        id: 'a3',
        slug: 'go-oyunu',
        title: 'Go Oyunu: Binlerce Yıllık Stratejinin Matematiksel Yapısı ve AlphaGo',
        authors: ['Sude Naz BULUT'],
        category: 'Strateji ve Oyun Teorisi',
        page: 8,
        abstract: OZET,
      },
      {
        id: 'a4',
        slug: 'origami-atolyesi',
        title: 'Origami Atölyesi: Kâğıttan Küpe 2B’den 3B’ye Matematiksel Katlama',
        authors: ['Meltem ILGIN'],
        category: 'Origami Atölyesi',
        page: 10,
        abstract: OZET,
      },
      {
        id: 'a5',
        slug: 'matematik-bulmaca-kosesi',
        title: 'Matematik Bulmaca Köşesi',
        authors: ['Umutcan ANDAÇ', 'Kadircan ŞENER'],
        category: 'Bulmaca Köşesi',
        page: 13,
        abstract: OZET,
      },
    ],
  },
];
