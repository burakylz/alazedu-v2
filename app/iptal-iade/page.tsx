import YasalView, { yasalMeta } from '../yasal/YasalView'
import { b, TELEFON } from '../yasal/bilgi'

export const metadata = yasalMeta('İptal ve İade Koşulları', 'Ücretli danışmanlık randevularında iptal, saat değişikliği ve iade koşulları.', '/iptal-iade')

export default function Page() {
  return <YasalView yol="/iptal-iade" baslik="İptal ve İade Koşulları"
    giris="Bu koşullar online ve yüz yüze ücretli danışmanlık randevuları için geçerlidir."
    bolumler={[
      { h: '14 günlük cayma hakkı', p: [
        'Randevuyu satın aldığın tarihten itibaren 14 gün içinde, neden göstermeden vazgeçebilirsin. Görüşme henüz yapılmadıysa ödediğin tutarın tamamı iade edilir.',
        'Görüşmenin 14 gün dolmadan yapılmasını açıkça talep ettiysen ve görüşme tamamen gerçekleştiyse cayma hakkı sona erer. Görüşme başladıktan sonra yarıda caymak istersen yalnızca verilen kısmın orantılı ücretini ödersin.',
      ] },
      { h: 'Saat değişikliği', p: [`Randevundan ${b('degisiklik')} öncesine kadar gün ve saatini randevu sayfandan ücretsiz değiştirebilirsin.`] },
      { h: 'Randevuya gelmezsen', p: [`Haber vermeden randevuya katılmazsan ${b('gelmeme')}. Bu kural 14 günlük cayma hakkını ortadan kaldırmaz.`] },
      { h: 'Biz iptal edersek', p: ['Danışman kaynaklı bir nedenle görüşme yapılamazsa yeni bir saat seçebilir ya da paranın tamamını geri isteyebilirsin. Tercih senindir.'] },
      { h: 'İade nasıl yapılır?', p: [`İptal talebini ${TELEFON} numarasına WhatsApp’tan yaz; adını ve randevu tarihini ekle. İade, talebin bize ulaştıktan sonra en geç 14 gün içinde ödemeyi yaptığın yöntemle gönderilir. Bankanın parayı hesabına yansıtması birkaç gün sürebilir.`] },
      { h: 'Danışmanlığın kapsamı', p: ['Ücret, danışmanlık görüşmesi içindir. Üniversite kabulü veya vize sonucu ilgili kurumların kararıdır; garanti edilmez. Okul ve vize ücretleri bu ücrete dahil değildir.', 'AlazEdu kayıtlı bir göçmenlik danışmanı değildir ve kişiye özel göçmenlik hukuku tavsiyesi vermez. Vize konusundaki desteğimiz genel bilgilendirme, resmi kaynaklara (gov.uk) yönlendirme ve başvuru için gereken belgelerin hazırlanmasında yardımla sınırlıdır. Vize başvurusunu öğrenci ya da velisi kendisi yapar; vize kararı UK Visas and Immigration’a (UKVI) aittir. Özel bir vize durumun varsa seni kayıtlı bir göçmenlik danışmanına yönlendiririz.'] },
    ]} />
}
