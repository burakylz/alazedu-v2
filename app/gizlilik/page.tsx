import YasalView, { yasalMeta } from '../yasal/YasalView'
import { b, TELEFON } from '../yasal/bilgi'

export const metadata = yasalMeta('Gizlilik ve KVKK Aydınlatma Metni', 'AlazEdu’nun kişisel verilerini nasıl topladığı, kullandığı ve koruduğu.', '/gizlilik')

export default function Page() {
  return <YasalView yol="/gizlilik" baslik="Gizlilik ve KVKK Aydınlatma Metni"
    giris={`Bu metin, AlazEdu’nun kişisel verilerini 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve Birleşik Krallık veri koruma mevzuatı (UK GDPR) kapsamında nasıl işlediğini anlatır. Veri sorumlusu: ${b('unvan')}, ${b('adres')}.`}
    bolumler={[
      { h: 'Hangi bilgileri alıyoruz?', list: [
        'Danışmanlık formunda: ad soyad, telefon, e-posta, sınıf veya eğitim durumu, İngilizce seviyesi, ilgilendiğin konu ve yazdığın not.',
        'Randevu ve ödemede: seçtiğin gün ve saat ile ödemenin yapılıp yapılmadığı. Kart bilgilerin bize ulaşmaz ve sitemizde saklanmaz.',
        'Siteyi gezerken: sunucuların güvenlik için tuttuğu IP adresi ve tarayıcı bilgisi.',
      ] },
      { h: 'Neden kullanıyoruz ve hukuki dayanağımız ne?', list: [
        'Talebine dönüş yapmak, danışmanlık ve randevu hizmeti vermek: sözleşmenin kurulması veya ifası (KVKK md. 5/2-c).',
        'Ödeme, fatura ve resmi yükümlülükler: hukuki yükümlülük (KVKK md. 5/2-ç).',
        'Siteyi kötüye kullanıma ve spam’e karşı korumak: meşru menfaat (KVKK md. 5/2-f).',
        'Reklam amaçlı ileti göndermek: yalnızca ayrıca açık onay verirsen. Onayını istediğin zaman geri alabilirsin.',
      ] },
      { h: 'Kimlerle paylaşıyoruz?', p: ['Bilgilerini satmıyoruz. Hizmeti verebilmek için şu taraflarla, gerektiği kadar paylaşıyoruz:'], list: [
        'Barındırma ve veri tabanı hizmeti sağlayıcılarımız (Vercel, Supabase).',
        `Ödeme kuruluşu (${b('odeme')}), ödeme yaptığında.`,
        'Başvurmamızı istediğin okul ve üniversiteler, yalnızca senin talebinle.',
        'Bize WhatsApp’tan yazarsan WhatsApp (Meta).',
        'Yasa gereği yetkili kamu kurumları.',
      ] },
      { h: 'Yurt dışına aktarım', p: ['İngiltere merkezli çalıştığımız ve hizmet sağlayıcılarımızın sunucuları yurt dışında bulunabildiği için bilgilerin Türkiye dışında işlenebilir. Bu aktarımlar KVKK md. 9’daki şartlara uygun yürütülür.'] },
      { h: 'Ne kadar saklıyoruz?', p: [`Başvuru bilgilerini ${b('saklama')} süreyle saklarız. Fatura ve ödeme kayıtları, yasaların zorunlu tuttuğu süre boyunca tutulur. Süre dolunca veriler silinir ya da anonim hale getirilir.`] },
      { h: '18 yaşından küçükler', p: ['Öğrencilerimizin bir kısmı 18 yaşından küçüktür. 18 yaşın altındaysan formu velinin bilgisi ve onayıyla doldurmalısın. Velin, bilgilerinin silinmesini her zaman isteyebilir. Ücretli randevu ve sözleşmeler veli tarafından yapılır.'] },
      { h: 'Çerezler ve dış kaynaklar', p: ['Sitemiz reklam veya takip çerezi kullanmaz. Yazı tipleri ve bazı görseller Google, YouTube, Instagram (Behold) ve Wikimedia gibi dış kaynaklardan yüklenir; bu sırada tarayıcının IP adresi bu hizmetlere iletilir.'] },
      { h: 'Hakların', p: ['KVKK md. 11 ve UK GDPR uyarınca şunları isteyebilirsin:'], list: [
        'Verilerinin işlenip işlenmediğini öğrenmek ve bilgi almak.',
        'Hangi amaçla kullanıldığını, yurt içinde ve dışında kimlere aktarıldığını öğrenmek.',
        'Yanlış veya eksik bilgilerin düzeltilmesini istemek.',
        'Verilerinin silinmesini ve bunun paylaşılan kişilere bildirilmesini istemek.',
        'Otomatik sistemlerle yapılan analiz sonucu aleyhine çıkan bir karara itiraz etmek.',
        'Hukuka aykırı işleme nedeniyle zarar gördüysen giderilmesini istemek.',
      ] },
      { h: 'Bize nasıl ulaşırsın?', p: [`Talebini ${TELEFON} numarasından telefon ya da WhatsApp ile iletebilirsin. En geç 30 gün içinde ücretsiz yanıtlarız. Yanıttan memnun kalmazsan Türkiye’de Kişisel Verileri Koruma Kurulu’na (kvkk.gov.tr), Birleşik Krallık’ta ICO’ya (ico.org.uk) şikâyette bulunabilirsin.`] },
    ]} />
}
