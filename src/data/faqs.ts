// "En çok merak edilenler" sayfası (ALCEIX, 2026-12). Genel bilgilendirme; kesin süre, fiyat veya sonuç vaadi yok.
export type Faq = { id: string; q: string; a: string[] };

export const topFaqs: Faq[] = [
  {
    id: 'nasil-kullanilir',
    q: 'Protez saç nasıl kullanılır?',
    a: [
      'Protez saç, saçın seyrekleştiği ya da olmadığı bölgeye uygun ölçüde hazırlanan bir saç sistemidir. Sistem, uzmanınızın seçtiği yönteme göre cilde özel bant ya da yapıştırıcıyla sabitlenir, ardından kendi saçınızla bütünleşecek şekilde kesilip şekillendirilir.',
      'Günlük hayatta kendi saçınız gibi tarayıp şekillendirebilirsiniz. Dikkat etmeniz gereken başlıca konular; nazik tarama, uygun ürün kullanımı ve düzenli bakım randevularını aksatmamaktır.',
    ],
  },
  {
    id: 'dus',
    q: 'Protez saç ile duşa girince ne yapılmalı?',
    a: [
      'Protez saçla duş alabilirsiniz. Uygulamadan hemen sonraki ilk saatlerde, yapıştırıcının tam oturması için saçı ıslatmamanız istenebilir; bu süreyi uzmanınız size söyler.',
      'Duşta çok sıcak yerine ılık su kullanın, suyu yukarıdan aşağıya, saçın yönünde akıtın. Şampuanı avucunuzda köpürtüp saçı ovmadan, nazikçe yayarak uygulayın. Saç diplerini sertçe kaşımaktan ve saçı ovuşturmaktan kaçının.',
      'Duştan sonra saçı havluyla ovmayın; havluyla bastırarak suyunu alın. Kurutma makinesi kullanacaksanız düşük ya da orta ısıda, mesafeyi koruyarak kurutun.',
    ],
  },
  {
    id: 'bakim',
    q: 'Protez saç bakımı nasıl yapılır?',
    a: [
      'Evde bakımda; uygun şampuan ve bakım ürünleri, geniş dişli tarakla nazik tarama ve yüksek ısıdan kaçınmak temel kurallardır. Alkol oranı yüksek ürünler saç sistemini kurutabilir.',
      'Merkezde yapılan düzenli bakımda saç sistemi çıkarılıp temizlenir, cilt temizliği yapılır ve sistem yeniden uygulanır. Bakım sıklığı kullandığınız sisteme, cilt yapınıza ve günlük alışkanlıklarınıza göre belirlenir.',
    ],
  },
  {
    id: 'deniz-havuz',
    q: 'Protez saçla denize ve havuza girilir mi?',
    a: [
      'Girilebilir; ancak tuzlu su ve klor saç sistemini daha hızlı yıpratabilir. Denizden ya da havuzdan çıktıktan sonra saçı temiz suyla durulamanız ve nazikçe yıkamanız önerilir. Yaz dönemi için bakım planınızı uzmanınızla konuşun.',
    ],
  },
  {
    id: 'spor',
    q: 'Protez saçla spor yapılabilir mi?',
    a: [
      'Evet. Terleme yapıştırıcıyı etkileyebileceği için spor alışkanlıklarınızı ilk görüşmede belirtmeniz önemlidir; uygulama yöntemi ve bakım sıklığı buna göre planlanır. Spordan sonra saçı ve saç derisini nazikçe temizlemek yeterlidir.',
    ],
  },
  {
    id: 'uyku',
    q: 'Protez saçla uyunur mu?',
    a: [
      'Sabit uygulanan sistemlerle uyuyabilirsiniz. Saçın daha az sürtünmesi ve dolaşmaması için saten ya da ipek yastık kılıfı tercih edebilirsiniz.',
    ],
  },
  {
    id: 'belli-olur-mu',
    q: 'Protez saç belli olur mu?',
    a: [
      'Doğal görünüm; saç çizgisinin, yoğunluğun, rengin ve kesimin size göre planlanmasına bağlıdır. Bu yüzden ilk görüşmede yüz yapınızı, mevcut saçınızı ve beklentinizi birlikte değerlendiriyoruz.',
    ],
  },
  {
    id: 'omur',
    q: 'Protez saçın ömrü ne kadar?',
    a: [
      'Saç sisteminin ömrü; taban malzemesine, saçın türüne, kullanım şekline ve bakımın düzenine göre değişir. Düzenli bakım, sistemin ömrünü uzatan en önemli etkendir. Size uygun sistemin yaklaşık kullanım süresini ilk görüşmede konuşabiliriz.',
    ],
  },
  {
    id: 'isi-fon',
    q: 'Protez saça fön, düzleştirici veya boya uygulanır mı?',
    a: [
      'Düşük ya da orta ısıda fön çekilebilir. Düzleştirici, maşa ve boya gibi işlemler saç sistemine zarar verebileceği için bunları kendiniz uygulamadan önce mutlaka uzmanınıza danışın.',
    ],
  },
  {
    id: 'kasinti',
    q: 'Protez saç kaşıntı yapar mı?',
    a: [
      'Saç derisinin düzenli temizlenmemesi ya da bakımın gecikmesi kaşıntıya yol açabilir. Kaşıntı ya da tahriş fark ederseniz saçı sertçe kaşımayın, bir sonraki bakım randevusunu beklemeden bize ulaşın. Cilt hassasiyetiniz varsa ilk görüşmede belirtin.',
    ],
  },
  {
    id: 'fiyat',
    q: 'Protez saç fiyatları neye göre değişir?',
    a: [
      'Fiyat; seçilen saç sisteminin türüne, saçın yoğunluğuna, uygulama alanına ve bakım ihtiyacına göre değişir. Size özel güncel fiyat bilgisini WhatsApp ya da telefon üzerinden öğrenebilirsiniz.',
    ],
  },
];
