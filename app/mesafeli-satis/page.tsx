import YasalView, { yasalMeta } from '../yasal/YasalView'
import { b, TELEFON } from '../yasal/bilgi'

export const metadata = yasalMeta('Mesafeli Satış Sözleşmesi', 'Online satın alınan danışmanlık randevuları için ön bilgilendirme ve mesafeli satış sözleşmesi.', '/mesafeli-satis')

export default function Page() {
  return <YasalView yol="/mesafeli-satis" baslik="Ön Bilgilendirme ve Mesafeli Satış Sözleşmesi"
    giris="Bu sözleşme, alazedu.com üzerinden satın alınan danışmanlık randevuları için 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği’ne göre düzenlenmiştir."
    bolumler={[
      { h: 'Taraflar', list: [
        `Satıcı: ${b('unvan')}. Adres: ${b('adres')}. Telefon: ${TELEFON}. E-posta: ${b('eposta')}. Vergi bilgisi: ${b('vergi')}.`,
        'Alıcı: Randevu sırasında ad, telefon ve e-posta bilgilerini veren kişi. Alıcı 18 yaşından büyük olmalıdır; öğrenci 18 yaşından küçükse sözleşmeyi velisi yapar.',
      ] },
      { h: 'Hizmet', p: ['Sözleşmenin konusu, alıcının seçtiği gün ve saatte online veya yüz yüze yapılacak yurt dışı eğitim danışmanlığı görüşmesidir. Görüşmenin türü, süresi, tarihi ve yüz yüze görüşmelerde adresi ödemeden önce alıcıya gösterilir.'] },
      { h: 'Ücret ve ödeme', p: [`Vergiler dahil toplam ücret ödeme adımından önce gösterilir; sonradan ek ücret çıkarılmaz. Ödeme ${b('odeme')} altyapısı üzerinden alınır. Kart bilgileri satıcıya iletilmez.`] },
      { h: 'Hizmetin verilmesi', p: ['Randevu, ödeme onaylanınca kesinleşir. Online görüşme bağlantısı veya yüz yüze görüşme adresi alıcıya WhatsApp ya da telefonla bildirilir.'] },
      { h: 'Cayma hakkı', p: [
        `Alıcı, sözleşmenin kurulmasından itibaren 14 gün içinde gerekçe göstermeden ve ceza ödemeden cayabilir. Bunun için ${TELEFON} numarasına WhatsApp’tan yazılı bildirim yapması yeterlidir. Ödenen tutar, bildirimin satıcıya ulaşmasından itibaren en geç 14 gün içinde aynı ödeme yöntemiyle iade edilir.`,
        'Cayma süresi dolmadan alıcının onayıyla ifasına başlanan hizmetlerde cayma hakkı kullanılamaz. Alıcı, randevusunu 14 gün içindeki bir tarihe aldığında bu onayı ödeme sırasında ayrıca verir.',
      ] },
      { h: 'Değişiklik ve iptal', p: ['Saat değişikliği, randevuya katılmama ve satıcının iptali hâlindeki kurallar İptal ve İade Koşulları sayfasında yer alır ve bu sözleşmenin parçasıdır.'] },
      { h: 'Sonuç garantisi verilmez', p: ['Üniversite kabulü, burs ve vize kararları ilgili kurumlara aittir. Satıcı, görüşmeyi özenle yapmayı üstlenir; belirli bir sonucu garanti etmez.'] },
      { h: 'Kişisel veriler', p: ['Alıcının bilgileri Gizlilik ve KVKK Aydınlatma Metni’ne göre işlenir.'] },
      { h: 'Şikâyet ve uyuşmazlık', p: ['Şikâyetler yukarıdaki iletişim adreslerine iletilebilir. Uyuşmazlıklarda, Ticaret Bakanlığı’nın her yıl belirlediği parasal sınırlar içinde alıcının veya satıcının yerleşim yerindeki Tüketici Hakem Heyeti, bu sınırların üzerinde Tüketici Mahkemesi yetkilidir.'] },
      { h: 'Yürürlük', p: ['Alıcı, ödemeden önce bu metni okuduğunu ve kabul ettiğini elektronik ortamda onaylar. Sözleşme bu onayla kurulur ve bu sayfada her zaman erişilebilir.'] },
    ]} />
}
