import { SUBMISSION_CATEGORIES } from '@/lib/submission';
import type { StaticPage } from '@/types';

const TBD = 'Bu başlık için yayın politikası belirlenecek. Bu metin düzenlenebilir bir taslaktır ve kesin bir kural içermez.';

const page = (slug: string, title: string, summary: string, sections?: StaticPage['sections']): StaticPage => ({
  slug,
  title,
  summary,
  isDraft: true,
  sections: sections ?? [{ heading: 'Taslak içerik', body: [TBD] }],
});

export const staticPages: StaticPage[] = [
  page('hakkinda', 'Dergi hakkında', 'Derginin kimliği, yayın dili ve yayıncı bilgileri.', [
    {
      heading: 'Genel bilgi',
      body: [
        'Hevristik Matematik Dergisi, matematik yazılarını dergi sayıları aracılığıyla okurla buluşturmak üzere hazırlanan hakemsiz bir dergi platformunun çalışma sürümüdür.',
        'Yayıncı kurum, ISSN, indeksleme ve yayın dili bilgileri henüz belirlenmemiştir; kesinleştiğinde bu sayfada yayımlanacaktır.',
      ],
    },
  ]),
  page('amac-ve-kapsam', 'Amaç ve kapsam', 'Derginin kapsadığı konu başlıkları.', [
    {
      heading: 'Temalar',
      body: [
        `Dergiye gönderilen yazılar şu temalardan birine ait olmalıdır: ${SUBMISSION_CATEGORIES.join('; ')}.`,
        'Kapsamın ayrıntıları editör kurulu tarafından belirlenecek ve kesinleştiğinde bu sayfada yayımlanacaktır.',
      ],
    },
  ]),
  page('yayin-etigi', 'Yayın etiği ve yayın politikası', 'Etik ilkeler ve yayın politikası.'),
  page('editoryal-kurul', 'Editoryal kurul', 'Baş editör, editörler ve danışma kurulu.', [
    {
      heading: 'Kurul',
      body: [
        'Editoryal kurul henüz oluşturulmamıştır. Kurul üyeleri, unvanları ve kurumları doğrulanmadan bu sayfada yer almaz.',
      ],
    },
  ]),
  page('yazim-kurallari', 'Yazım kuralları', 'Yazı biçimi, şablon ve kaynakça düzeni.'),
  page('gonderim-yonergeleri', 'Yazı gönderim yönergeleri', 'Yazı gönderme adımları.', [
    {
      heading: 'Gönderim adımları',
      body: [
        'Yazı göndermek için sitenin üst menüsündeki “Yazı Gönder” düğmesini kullanın. Giriş yapmadıysanız giriş sayfasına yönlendirilirsiniz; hesabınız yoksa kayıt olabilirsiniz.',
        'Yazınızı Word dosyası (.doc veya .docx) olarak yükleyin, yazınızın ait olduğu temayı seçin ve “Yazıyı Gönder” düğmesine basın. Gönderiminiz dergi yönetimine iletilir.',
      ],
    },
    {
      heading: 'Gönderiminizin saklanması',
      body: [
        'Gönderdiğiniz dosya ve gönderim bilgileriniz (dosya adı, tema, tarih, adınız ve e-postanız) yalnızca dergi yönetiminin erişebildiği bir depoda saklanır.',
      ],
    },
  ]),
  page('acik-erisim', 'Açık erişim politikası', 'Erişim ve lisans koşulları.'),
  page('yayin-takvimi', 'Yayın sıklığı ve yayın takvimi', 'Yılda kaç sayı çıkacağı ve dönemler.'),
  page('iletisim', 'İletişim', 'Dergi ile iletişim bilgileri.', [
    {
      heading: 'İletişim bilgileri',
      body: ['İletişim e-postası ve adres henüz belirlenmemiştir.'],
    },
  ]),
  page('sik-sorulan-sorular', 'Sık sorulan sorular', 'Yazarlar ve okurlar için yanıtlar.'),
  page('gizlilik', 'Gizlilik ve kişisel verilerin korunması', 'Kişisel verilerin işlenmesi hakkında bilgilendirme.', [
    {
      heading: 'Durum',
      body: [
        'Kayıt sırasında girilen ad ve e-posta, parolanızın özeti (parolanın kendisi değil) ile gönderdiğiniz yazı dosyaları ve gönderim bilgileri dergi yönetimi için veritabanında ve depoda saklanır; yalnızca dergi yönetimi bunlara erişebilir.',
        'Gerçek kullanıma geçilmeden önce hukuki açıdan gözden geçirilmiş bir aydınlatma metni hazırlanmalıdır.',
      ],
    },
  ]),
];
