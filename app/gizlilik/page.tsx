import YasalView, { yasalMeta } from '../yasal/YasalView'
import { ADRESLER, b, SATICI, TELEFON } from '../yasal/bilgi'

export const metadata = yasalMeta('Gizlilik ve KVKK Aydınlatma Metni', 'AlazEdu’nun kişisel verilerini nasıl topladığı, kullandığı ve koruduğu.', '/gizlilik')

export default function Page() {
  return <YasalView yol="/gizlilik" baslik="Gizlilik ve KVKK Aydınlatma Metni"
    giris={`Bu metin, AlazEdu’nun kişisel verilerini 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve Birleşik Krallık veri koruma mevzuatı (UK GDPR) kapsamında nasıl işlediğini anlatır. Veri sorumlusu: ${SATICI()}. ${ADRESLER()}. E-posta: ${b('eposta')}. Telefon: ${TELEFON}.`}
    bolumler={[
      { h: 'Hangi bilgileri alıyoruz?', list: [
        'Danışmanlık formunda: ad soyad, telefon, e-posta, sınıf veya eğitim durumu, İngilizce seviyesi, ilgilendiğin konu ve yazdığın not.',
        'Randevu ve ödemede: seçtiğin gün ve saat ile ödemenin yapılıp yapılmadığı. Kart bilgilerin bize ulaşmaz ve sitemizde saklanmaz.',
        'Öğrenci portalında: başvuru için yüklediğin belgeler (pasaport, diploma, not dökümü, CV, niyet mektubu, referans mektubu, dil sınavı sonucu gibi), başvuru süreci bilgileri ve danışmanınla yazışmaların.',
        'Siteyi gezerken: sunucuların güvenlik için tuttuğu IP adresi ve tarayıcı bilgisi.',
      ] },
      { h: 'Neden kullanıyoruz ve hukuki dayanağımız ne?', list: [
        'Talebine dönüş yapmak, danışmanlık ve randevu hizmeti vermek, okul başvurularını hazırlamak: sözleşmenin kurulması veya ifası (KVKK md. 5/2-c; UK GDPR md. 6(1)(b)).',
        'Ödeme, fatura ve resmi yükümlülükler: hukuki yükümlülük (KVKK md. 5/2-ç; UK GDPR md. 6(1)(c)).',
        'Siteyi kötüye kullanıma ve spam’e karşı korumak: meşru menfaat (KVKK md. 5/2-f; UK GDPR md. 6(1)(f)).',
        'Reklam amaçlı ileti göndermek: yalnızca ayrıca açık onay verirsen. Onayını istediğin zaman geri alabilirsin.',
      ] },
      { h: 'Kimlerle paylaşıyoruz?', p: ['Bilgilerini satmıyoruz. Hizmeti verebilmek için şu taraflarla, gerektiği kadar paylaşıyoruz:'], list: [
        'Barındırma ve veri tabanı hizmeti sağlayıcılarımız (Vercel, Supabase).',
        'Öğrenci portalına yüklenen belgelerin saklandığı depolama hizmeti (Cloudflare R2).',
        'Öğrenci kayıtlarını takip ettiğimiz tablo hizmeti (Google Workspace / Google Sheets).',
        'Randevu sistemi (Cal.com) ve ödeme kuruluşu (Stripe), randevu aldığında ve ödeme yaptığında.',
        'Başvurmamızı istediğin okul ve üniversiteler, yalnızca senin talebinle.',
        'Bize WhatsApp’tan yazarsan WhatsApp (Meta).',
        'Yasa gereği yetkili kamu kurumları.',
      ] },
      { h: 'Yurt dışına aktarım', p: ['İngiltere merkezli çalıştığımız ve hizmet sağlayıcılarımızın sunucuları yurt dışında bulunabildiği için bilgilerin Türkiye dışında işlenebilir. Bu aktarımlar KVKK md. 9’daki şartlara ve UK GDPR’ın uluslararası aktarım kurallarına (yeterlilik kararları veya standart sözleşme hükümleri) uygun yürütülür.'] },
      { h: 'Ne kadar saklıyoruz?', p: [`Başvuru bilgilerini ${b('saklama')} süreyle saklarız. Fatura ve ödeme kayıtları, yasaların zorunlu tuttuğu süre boyunca tutulur. Öğrenci portalına yüklenen belgeler, başvuru süreci bittikten sonra en geç 1 yıl içinde silinir; dilersen daha önce silinmesini isteyebilirsin. Süre dolunca veriler silinir ya da anonim hale getirilir.`] },
      { h: '18 yaşından küçükler', p: ['Öğrencilerimizin bir kısmı 18 yaşından küçüktür. 18 yaşın altındaysan formu velinin bilgisi ve onayıyla doldurmalısın. Velin, bilgilerinin silinmesini her zaman isteyebilir. Ücretli randevu ve sözleşmeler veli tarafından yapılır.'] },
      { h: 'Çerezler ve dış kaynaklar', p: ['Sitemiz reklam veya takip çerezi kullanmaz. Yazı tipleri ve bazı görseller Google, YouTube, Instagram (Behold) ve Wikimedia gibi dış kaynaklardan yüklenir; bu sırada tarayıcının IP adresi bu hizmetlere iletilir.'] },
      { h: 'Hakların', p: ['KVKK md. 11 ve UK GDPR md. 15–22 uyarınca şunları isteyebilirsin:'], list: [
        'Verilerinin bir kopyasını almak ve başka bir hizmete taşınabilir biçimde istemek.',
        'Meşru menfaate dayanan işlemeye itiraz etmek ve işlemenin kısıtlanmasını istemek.',
        'Verilerinin işlenip işlenmediğini öğrenmek ve bilgi almak.',
        'Hangi amaçla kullanıldığını, yurt içinde ve dışında kimlere aktarıldığını öğrenmek.',
        'Yanlış veya eksik bilgilerin düzeltilmesini istemek.',
        'Verilerinin silinmesini ve bunun paylaşılan kişilere bildirilmesini istemek.',
        'Otomatik sistemlerle yapılan analiz sonucu aleyhine çıkan bir karara itiraz etmek.',
        'Hukuka aykırı işleme nedeniyle zarar gördüysen giderilmesini istemek.',
      ] },
      { h: 'Bize nasıl ulaşırsın?', p: [`Talebini ${TELEFON} numarasından telefon ya da WhatsApp ile, veya ${b('eposta')} adresine e-postayla iletebilirsin. En geç 30 gün içinde ücretsiz yanıtlarız.`] },
      { h: 'Şikâyet süreci', p: [
        'Verilerinin kullanımıyla ilgili bir şikâyetin varsa önce bize ilet. Şikâyetini aldığımızı 30 gün içinde bildiririz, gereken incelemeyi yaparız, süreç hakkında seni bilgilendiririz ve sonucu gecikmeden yazılı olarak iletiriz.',
        'Sonuçtan memnun kalmazsan Birleşik Krallık’ta Information Commissioner’s Office’e (ico.org.uk), Türkiye’de Kişisel Verileri Koruma Kurulu’na (kvkk.gov.tr) başvurabilirsin.',
      ] },
    ]} />
}
