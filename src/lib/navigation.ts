export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const mainNav: NavItem[] = [
  { label: 'Sayılar ve arşiv', href: '/sayilar' },
  {
    label: 'Dergi',
    href: '/dergi/hakkinda',
    children: [
      { label: 'Hakkında', href: '/dergi/hakkinda' },
      { label: 'Amaç ve kapsam', href: '/dergi/amac-ve-kapsam' },
      { label: 'Editoryal kurul', href: '/dergi/editoryal-kurul' },
      { label: 'Yayın etiği ve politikası', href: '/dergi/yayin-etigi' },
      { label: 'Açık erişim politikası', href: '/dergi/acik-erisim' },
      { label: 'Yayın takvimi', href: '/dergi/yayin-takvimi' },
    ],
  },
  {
    label: 'Yazarlar için',
    href: '/dergi/gonderim-yonergeleri',
    children: [
      { label: 'Yazı gönderim yönergeleri', href: '/dergi/gonderim-yonergeleri' },
      { label: 'Yazım kuralları', href: '/dergi/yazim-kurallari' },
    ],
  },
  { label: 'İletişim', href: '/dergi/iletisim' },
];

export const footerLinks = {
  journal: [
    { label: 'Hakkında', href: '/dergi/hakkinda' },
    { label: 'Amaç ve kapsam', href: '/dergi/amac-ve-kapsam' },
    { label: 'Editoryal kurul', href: '/dergi/editoryal-kurul' },
    { label: 'Yayın takvimi', href: '/dergi/yayin-takvimi' },
  ],
  authors: [
    { label: 'Gönderim yönergeleri', href: '/dergi/gonderim-yonergeleri' },
    { label: 'Yazım kuralları', href: '/dergi/yazim-kurallari' },
    { label: 'Yayın etiği', href: '/dergi/yayin-etigi' },
  ],
  info: [
    { label: 'Açık erişim', href: '/dergi/acik-erisim' },
    { label: 'Sık sorulan sorular', href: '/dergi/sik-sorulan-sorular' },
    { label: 'Gizlilik ve kişisel veriler', href: '/dergi/gizlilik' },
    { label: 'İletişim', href: '/dergi/iletisim' },
  ],
};
