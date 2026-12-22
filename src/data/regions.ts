// Bölgesel protez saç sayfaları (ALCEIX, 2026-12). Her bölgenin metni kendine özgüdür;
// fiyat, garanti veya kesin sonuç vaadi yazılmaz.
export type Region = {
  slug: string;
  name: string;
  from: string;
  title: string;
  description: string;
  intro: string;
  detail: string;
  route: string;
  neighbours: string[];
  faqs: [string, string][];
};

export const regions: Region[] = [
  {
    slug: 'kadikoy',
    from: 'Kadıköy’den',
    name: 'Kadıköy',
    title: 'Kadıköy Protez Saç Merkezi',
    description: 'Kadıköy Hasanpaşa’daki merkezimizde kişiye özel protez saç uygulaması, kesim ve düzenli bakım. Yakup Çakan ile ücretsiz ön görüşme planlayın.',
    intro: 'Merkezimiz Kadıköy Hasanpaşa’da, Kurbağalıdere Caddesi üzerinde. 2017’den bu yana Kadıköy’de protez saç uygulaması, kesim ve bakım hizmeti veriyoruz.',
    detail: 'Moda, Fenerbahçe, Göztepe, Acıbadem, Koşuyolu ya da Bostancı fark etmez; Kadıköy’ün her noktasından merkezimize kısa sürede ulaşabilirsiniz. İlk görüşmede saç yapınızı, beklentinizi ve günlük alışkanlıklarınızı konuşuyor, size uygun saç sistemini birlikte planlıyoruz.',
    route: 'Söğütlüçeşme ve Ayrılık Çeşmesi aktarma noktalarına yakınız. Kadıköy merkezden, Moda’dan ve Acıbadem’den kısa bir taksi ya da otobüs yolculuğuyla gelebilirsiniz.',
    neighbours: ['uskudar', 'atasehir', 'maltepe'],
    faqs: [
      ['Kadıköy’de protez saç merkeziniz tam olarak nerede?', 'Hasanpaşa Mah. Kurbağalıdere Cad. No:17 K:1, Kadıköy / İstanbul adresindeyiz. Sayfadaki “Yol tarifi al” bağlantısıyla haritada açabilirsiniz.'],
      ['Kadıköy’de protez saç uygulaması ne kadar sürer?', 'Süre, seçilen sisteme ve kesim ihtiyacına göre değişir. İlk görüşmede size özel planı ve tahmini süreyi netleştiriyoruz.'],
      ['Randevusuz gelebilir miyim?', 'Size ayrılmış zamanda daha rahat ilgilenebilmek için telefon ya da WhatsApp üzerinden randevu almanızı öneriyoruz.'],
    ],
  },
  {
    slug: 'atasehir',
    from: 'Ataşehir’den',
    name: 'Ataşehir',
    title: 'Ataşehir Protez Saç Uygulaması',
    description: 'Ataşehir’e yakın, Kadıköy’deki merkezimizde kişiye özel protez saç uygulaması, kesim ve bakım. Ataşehir’den kolay ulaşım, randevulu görüşme.',
    intro: 'Ataşehir’de yaşıyor ya da çalışıyorsanız, protez saç uygulaması ve bakımı için Kadıköy Hasanpaşa’daki merkezimiz size en yakın seçeneklerden biri.',
    detail: 'Finans merkezi ve iş yoğunluğuyla bilinen Ataşehir’de vakit değerli. Bu yüzden randevularımızı önceden planlıyor, bekleme süresini en aza indiriyoruz. İş çıkışı ya da hafta sonu için uygun saatleri birlikte belirleyebiliriz.',
    route: 'Ataşehir’den Kozyatağı ve Göztepe üzerinden kara yoluyla kısa sürede ulaşabilirsiniz. Toplu taşımada M4 hattıyla Ayrılık Çeşmesi yönüne gelip merkezimize kısa bir aktarmayla ulaşabilirsiniz.',
    neighbours: ['kadikoy', 'umraniye', 'maltepe'],
    faqs: [
      ['Ataşehir’den merkezinize ne kadar sürede gelirim?', 'Trafiğe göre değişmekle birlikte Ataşehir’in büyük bölümünden kısa bir yolculukla ulaşabilirsiniz. Yola çıkmadan önce harita uygulamasından güncel süreye bakmanızı öneririz.'],
      ['İş çıkışı randevu alabilir miyim?', 'Uygun gün ve saatleri telefon ya da WhatsApp üzerinden birlikte planlayabiliriz.'],
      ['Bakım için her seferinde gelmem gerekiyor mu?', 'Merkezde yapılan düzenli bakımın yanında evde yapmanız gerekenleri de anlatıyoruz. Bakım sıklığı kullandığınız sisteme göre belirlenir.'],
    ],
  },
  {
    slug: 'uskudar',
    from: 'Üsküdar’dan',
    name: 'Üsküdar',
    title: 'Üsküdar Protez Saç Uygulaması',
    description: 'Üsküdar’a komşu Kadıköy merkezimizde kişiye özel protez saç uygulaması, kesim ve düzenli bakım. Marmaray ile kolay ulaşım, ön görüşme için arayın.',
    intro: 'Üsküdar, Kadıköy’e komşu ve merkezimize ulaşımı en kolay ilçelerden biri. Altunizade, Acıbadem, Bağlarbaşı ya da Üsküdar merkezden kısa sürede yanımızdasınız.',
    detail: 'Protez saçta doğal görünüm; saç çizgisinin, yoğunluğun ve kesimin yüzünüze uygun planlanmasıyla başlar. Üsküdar’dan gelen danışanlarımızla da önce tanışıyor, beklentilerini dinliyor ve süreci adım adım birlikte planlıyoruz.',
    route: 'Marmaray ile Üsküdar’dan Ayrılık Çeşmesi ya da Söğütlüçeşme yönüne birkaç durakta gelebilirsiniz. Altunizade ve Acıbadem tarafından kara yoluyla da kısa bir mesafedeyiz.',
    neighbours: ['kadikoy', 'umraniye', 'atasehir'],
    faqs: [
      ['Üsküdar’dan toplu taşımayla nasıl gelirim?', 'Marmaray ile Ayrılık Çeşmesi ya da Söğütlüçeşme yönüne gelip kısa bir aktarmayla merkezimize ulaşabilirsiniz.'],
      ['İlk görüşmede neler konuşuyoruz?', 'Saç yapınızı, beklentinizi, günlük alışkanlıklarınızı ve size uygun saç sistemi seçeneklerini konuşuyoruz.'],
      ['Kadın protez saç uygulaması yapıyor musunuz?', 'Saç seyrelmesi yaşayan kadın danışanlarımız için de kişiye özel çözümleri ilk görüşmede birlikte değerlendiriyoruz.'],
    ],
  },
  {
    slug: 'maltepe',
    from: 'Maltepe’den',
    name: 'Maltepe',
    title: 'Maltepe Protez Saç Uygulaması',
    description: 'Maltepe’den kolay ulaşılan Kadıköy merkezimizde kişiye özel protez saç uygulaması, saç protezi kesimi ve bakım. Randevu ve ön görüşme için arayın.',
    intro: 'Maltepe, Cevizli, Altayçeşme ya da Bağlarbaşı’ndan protez saç için Kadıköy’e gelmek sandığınızdan kolay. Sahil yolu ve raylı sistemle merkezimize kısa sürede ulaşabilirsiniz.',
    detail: 'Uygulamadan sonra en önemli konu düzenli bakım. Maltepe’den gelen danışanlarımız için bakım randevularını önceden planlıyor, saç sisteminin temizliği ve yenilenmesi hakkında net bir takvim oluşturuyoruz.',
    route: 'Marmaray ile Maltepe’den Söğütlüçeşme yönüne ya da M4 hattıyla Ayrılık Çeşmesi yönüne gelebilirsiniz. Kara yoluyla E-5 ve sahil yolu üzerinden de ulaşım kolay.',
    neighbours: ['kartal', 'atasehir', 'kadikoy'],
    faqs: [
      ['Maltepe’den gelirken hangi ulaşımı önerirsiniz?', 'Raylı sistem (Marmaray ya da M4) trafiğe takılmadan gelmenin en pratik yolu. Araçla gelecekseniz yola çıkmadan güncel trafiğe bakmanızı öneririz.'],
      ['Bakım randevuları ne sıklıkla olur?', 'Bakım sıklığı kullandığınız saç sistemine, cilt yapınıza ve günlük alışkanlıklarınıza göre belirlenir. İlk uygulamadan sonra size özel bir takvim çıkarıyoruz.'],
      ['Fiyat bilgisi alabilir miyim?', 'Fiyat, tercih edilen saç sistemine ve uygulama ihtiyacına göre değişir. Güncel bilgi için telefon ya da WhatsApp üzerinden bize ulaşabilirsiniz.'],
    ],
  },
  {
    slug: 'umraniye',
    from: 'Ümraniye’den',
    name: 'Ümraniye',
    title: 'Ümraniye Protez Saç Uygulaması',
    description: 'Ümraniye’den ulaşımı kolay Kadıköy merkezimizde kişiye özel protez saç uygulaması, kesim ve düzenli bakım. Ön görüşme ve randevu için bize ulaşın.',
    intro: 'Ümraniye ve çevresinden gelen danışanlarımız için Kadıköy’deki merkezimizde protez saç uygulaması, kesim ve bakım hizmeti sunuyoruz.',
    detail: 'Her danışanın saç yapısı ve beklentisi farklı. Bu yüzden hazır bir kalıp yerine, saç renginden yoğunluğa ve kesime kadar her detayı sizinle birlikte planlıyoruz. Ümraniye’den bir kez geldiğinizde ilk görüşmede bütün süreci netleştiriyoruz.',
    route: 'M5 Üsküdar–Çekmeköy hattıyla Üsküdar’a, oradan Marmaray ile Ayrılık Çeşmesi ya da Söğütlüçeşme yönüne gelebilirsiniz. Kara yoluyla Kozyatağı ve Göztepe üzerinden de ulaşım mümkün.',
    neighbours: ['atasehir', 'uskudar', 'kadikoy'],
    faqs: [
      ['Ümraniye’den toplu taşımayla merkezinize nasıl gelirim?', 'M5 hattıyla Üsküdar’a, ardından Marmaray ile Ayrılık Çeşmesi ya da Söğütlüçeşme yönüne gelip kısa bir aktarmayla merkezimize ulaşabilirsiniz.'],
      ['Protez saç doğal görünür mü?', 'Doğal görünüm; saç çizgisi, yoğunluk, renk ve kesimin size göre planlanmasına bağlıdır. Bu detayları ilk görüşmede birlikte değerlendiriyoruz.'],
      ['Uygulamadan sonra destek veriyor musunuz?', 'Evet. Evde bakım önerilerini anlatıyor, merkezdeki bakım randevularınızı birlikte planlıyoruz.'],
    ],
  },
  {
    slug: 'kartal',
    from: 'Kartal’dan',
    name: 'Kartal',
    title: 'Kartal Protez Saç Uygulaması',
    description: 'Kartal’dan raylı sistemle kolay ulaşılan Kadıköy merkezimizde kişiye özel protez saç uygulaması, kesim ve bakım. Randevu için hemen arayın.',
    intro: 'Kartal’dan protez saç uygulaması ve bakımı için Kadıköy’deki merkezimize gelen danışanlarımızın çoğu raylı sistemi tercih ediyor; trafiğe takılmadan, planlı bir şekilde.',
    detail: 'Protez saçta ilk adım tanışmak. Kartal’dan gelecek danışanlarımızla önce telefon ya da WhatsApp üzerinden kısa bir ön görüşme yapıp sorularını yanıtlıyor, merkezdeki ilk görüşmeyi buna göre planlıyoruz.',
    route: 'M4 Kadıköy–Tavşantepe hattıyla Kartal’dan Ayrılık Çeşmesi yönüne ya da Marmaray ile Söğütlüçeşme yönüne gelebilirsiniz. Kara yoluyla E-5 üzerinden de ulaşım kolay.',
    neighbours: ['pendik', 'maltepe', 'atasehir'],
    faqs: [
      ['Kartal’dan geliyorum, önce telefonda bilgi alabilir miyim?', 'Elbette. Telefon ya da WhatsApp üzerinden sorularınızı yanıtlıyor, merkezdeki görüşmeyi birlikte planlıyoruz.'],
      ['Protez saç ile spor yapabilir miyim?', 'Günlük aktivitelerinizi ilk görüşmede konuşuyoruz; saç sistemi ve uygulama yöntemi buna göre planlanır, kullanım önerilerini ayrıntılı anlatıyoruz.'],
      ['Saç sistemini ne zaman yenilemek gerekir?', 'Yenileme zamanı sistemin türüne ve kullanım şekline göre değişir. Düzenli bakım randevularında durumu birlikte takip ediyoruz.'],
    ],
  },
  {
    slug: 'pendik',
    from: 'Pendik’ten',
    name: 'Pendik',
    title: 'Pendik Protez Saç Uygulaması',
    description: 'Pendik’ten Marmaray ile kolay ulaşılan Kadıköy merkezimizde kişiye özel protez saç uygulaması, kesim ve düzenli bakım. Ön görüşme için arayın.',
    intro: 'Pendik’ten protez saç için uzun bir yol düşünmeyin. Marmaray ile aktarmasız bir yolculukla Kadıköy’deki merkezimize ulaşabilirsiniz.',
    detail: 'Uzaktan gelen danışanlarımız için ilk görüşmeyi verimli geçirmeye özen gösteriyoruz: beklentinizi, saç yapınızı ve günlük alışkanlıklarınızı konuşuyor, uygulama ve bakım planını aynı gün netleştiriyoruz.',
    route: 'Marmaray ile Pendik’ten Söğütlüçeşme yönüne doğrudan gelebilirsiniz. Kara yoluyla E-5 ya da sahil yolu üzerinden de ulaşım mümkün.',
    neighbours: ['kartal', 'maltepe', 'kadikoy'],
    faqs: [
      ['Pendik’ten merkezinize en kolay nasıl gelirim?', 'Marmaray en pratik seçenek: Pendik’ten Söğütlüçeşme yönüne gelip kısa bir mesafeyle merkezimize ulaşabilirsiniz.'],
      ['İlk görüşme ne kadar sürer?', 'Sorularınıza ve ihtiyacınıza göre değişir. Acele etmeden, süreci tam anlamanız için yeterli zamanı ayırıyoruz.'],
      ['Protez saç bakımında evde nelere dikkat etmeliyim?', 'Yıkama, tarama ve ürün seçimi hakkında bilgileri uygulamadan sonra ayrıntılı anlatıyoruz. Bakım rehberimize de sitemizden ulaşabilirsiniz.'],
    ],
  },
  {
    slug: 'beykoz',
    from: 'Beykoz’dan',
    name: 'Beykoz',
    title: 'Beykoz Protez Saç Uygulaması',
    description: 'Beykoz, Kavacık ve Çubuklu’dan Kadıköy’deki merkezimize protez saç uygulaması, kesim ve bakım için gelin. Ulaşım bilgisi ve randevu için arayın.',
    intro: 'Beykoz’dan şehir içine inmek plan ister. Bu yüzden Kavacık, Çubuklu, Paşabahçe ve Beykoz merkezden gelen danışanlarımızla önce telefonda konuşuyor, tek gelişte mümkün olduğunca çok adımı tamamlamayı hedefliyoruz.',
    detail: 'Yola çıkmadan önce saç kaybınızın birkaç fotoğrafını WhatsApp’tan gönderebilirsiniz. Böylece görüşmeye hangi sistemlerin konuşulacağını bilerek başlarız. Fotoğraf kesin karar için yetmez ama ilk soruların çoğunu yanıtlar.',
    route: 'Sahil hattındaki otobüslerle Üsküdar’a, oradan Marmaray ile Ayrılık Çeşmesi ya da Söğütlüçeşme yönüne gelebilirsiniz. Araçla Kavacık üzerinden Kadıköy yönüne inebilirsiniz.',
    neighbours: ['uskudar', 'umraniye', 'cekmekoy'],
    faqs: [
      ['Beykoz’dan gelmeden önce fotoğraf gönderebilir miyim?', 'Evet. Önden, tepeden ve yandan çekilmiş fotoğraflar ön değerlendirmeyi kolaylaştırır. Kesin plan yine merkezde yapılır.'],
      ['Bakım randevusunu yoğun olmayan saate alabilir miyim?', 'Uygun gün ve saatleri birlikte bakıp planlıyoruz. Trafik açısından tercih ettiğiniz aralığı yazmanız yeterli.'],
      ['Beykoz’da şubeniz var mı?', 'Hayır, tek merkezimiz Kadıköy Hasanpaşa’dadır.'],
    ],
  },
  {
    slug: 'cekmekoy',
    from: 'Çekmeköy’den',
    name: 'Çekmeköy',
    title: 'Çekmeköy Protez Saç Uygulaması',
    description: 'Çekmeköy’den metro ve Marmaray ile ulaşılan Kadıköy merkezimizde kişiye özel protez saç, kesim ve bakım. Ön görüşme ve randevu için bize yazın.',
    intro: 'Çekmeköy, Taşdelen ve Alemdağ’dan protez saç için gelen danışanlarımızı Kadıköy’deki merkezimizde karşılıyoruz. Metro hattı sayesinde trafiğe girmeden ulaşmak mümkün.',
    detail: 'Orman ve açık havada zaman geçirmeyi, koşmayı ya da bisiklete binmeyi seviyorsanız bunu ilk görüşmede söyleyin. Ter, rüzgâr ve şapka kullanımı, hangi taban ve sabitleme yönteminin size uyacağını değiştirir.',
    route: 'M5 hattıyla Çekmeköy’den Üsküdar’a, oradan Marmaray ile Ayrılık Çeşmesi ya da Söğütlüçeşme yönüne gelebilirsiniz.',
    neighbours: ['umraniye', 'sancaktepe', 'beykoz'],
    faqs: [
      ['Açık havada spor yaparken protez saç sorun olur mu?', 'Sistem ve sabitleme yöntemi alışkanlıklarınıza göre seçilir. Spor sonrası temizlik ve bakım adımlarını da ayrıca anlatıyoruz.'],
      ['Çekmeköy’den toplu taşımayla kaç aktarma gerekir?', 'M5’ten Üsküdar’da Marmaray’a geçmeniz yeterli. İndiğiniz durakta merkezimize kısa bir mesafe kalır.'],
      ['Çekmeköy’de şubeniz var mı?', 'Hayır, uygulama ve bakım Kadıköy Hasanpaşa’daki merkezimizde yapılır.'],
    ],
  },
  {
    slug: 'sancaktepe',
    from: 'Sancaktepe’den',
    name: 'Sancaktepe',
    title: 'Sancaktepe Protez Saç Uygulaması',
    description: 'Sancaktepe, Sarıgazi ve Samandıra’dan Kadıköy’deki merkezimize protez saç uygulaması ve bakım için gelin. Ulaşım, randevu ve ön görüşme bilgisi.',
    intro: 'Sarıgazi, Samandıra ve Yenidoğan’dan gelen danışanlarımız için protez saç uygulaması, kesim ve bakımı Kadıköy Hasanpaşa’daki merkezimizde yapıyoruz.',
    detail: 'Protez saçı ilk kez deneyecekseniz en çok merak edilen konu toplam maliyettir. İlk uygulamanın yanında bakım ve yenileme giderini de sorun. Görüşmede bunları ayrı ayrı anlatıyor, bütçenize göre seçenekleri karşılaştırıyoruz.',
    route: 'M5 metro hattıyla Üsküdar yönüne, ardından Marmaray ile Ayrılık Çeşmesi ya da Söğütlüçeşme yönüne gelebilirsiniz. Araçla Ataşehir ve Göztepe üzerinden ulaşabilirsiniz.',
    neighbours: ['cekmekoy', 'umraniye', 'atasehir'],
    faqs: [
      ['Fiyat dışında hangi giderleri hesaba katmalıyım?', 'Bakım randevuları, evde kullanılacak ürünler ve zamanı geldiğinde yenileme. Üçünü de ilk görüşmede ayrı ayrı konuşuyoruz.'],
      ['İlk görüşmede uygulamaya karar vermek zorunda mıyım?', 'Hayır. Bilgi alıp düşünmek için zaman ayırabilirsiniz.'],
      ['Sancaktepe’de şubeniz var mı?', 'Hayır, merkezimiz Kadıköy Hasanpaşa’dadır.'],
    ],
  },
  {
    slug: 'tuzla',
    from: 'Tuzla’dan',
    name: 'Tuzla',
    title: 'Tuzla Protez Saç Uygulaması',
    description: 'Tuzla’dan Marmaray ile aktarmasız ulaşılan Kadıköy merkezimizde protez saç uygulaması, kesim ve bakım. Tersane ve saha çalışanları için öneriler.',
    intro: 'Tuzla, Anadolu Yakası’nın ucunda ama Marmaray sayesinde Kadıköy’e aktarmasız bağlı. Tuzla, İçmeler ve Aydıntepe’den gelen danışanlarımız trene binip merkezimize kısa bir mesafede iniyor.',
    detail: 'Tersanede, atölyede ya da sahada çalışıyorsanız baret, toz ve ter günün parçasıdır. Bu koşullarda dayanıklılık, çok ince bir tabandan daha önemli olabilir. Çalışma saatlerinizi ve kullandığınız ekipmanı anlatmanız doğru seçimi kolaylaştırır.',
    route: 'Marmaray ile Tuzla ya da İçmeler’den Söğütlüçeşme yönüne doğrudan gelebilirsiniz. Araçla E-5 ya da sahil yolunu kullanabilirsiniz.',
    neighbours: ['pendik', 'kartal', 'maltepe'],
    faqs: [
      ['Baret takarken protez saç kullanılabilir mi?', 'Birçok kişi kullanıyor, ancak sürtünme yıpranmayı hızlandırabilir. Sistem seçimi ve bakım sıklığı buna göre planlanır.'],
      ['Vardiyalı çalışıyorum, randevu nasıl ayarlanır?', 'Boş günlerinizi yazın, uygun saatleri birlikte belirleyelim.'],
      ['Tuzla’da şubeniz var mı?', 'Hayır, uygulamalar Kadıköy’deki merkezimizde yapılır.'],
    ],
  },
  {
    slug: 'avrupa-yakasi',
    from: 'Avrupa Yakası’ndan',
    name: 'Avrupa Yakası',
    title: 'Avrupa Yakası’ndan Protez Saç Merkezi',
    description: 'Avrupa Yakası’ndan Marmaray, metrobüs veya vapurla ulaşılan Kadıköy’deki protez saç merkezi. Şişli, Beşiktaş, Bakırköy ve Fatih’ten yol tarifi.',
    intro: 'Protez saç için karşıya geçmeye değer mi? Şişli, Beşiktaş, Bakırköy ve Fatih’ten gelen danışanlarımızın sorduğu ilk soru bu. Raylı sistem ve vapur sayesinde köprü trafiğine girmeden Kadıköy’e gelebilirsiniz.',
    detail: 'Uzaktan gelecekler için asıl mesele ilk uygulama değil, düzenli bakımdır. Karar vermeden önce bakım için ne sıklıkta gelmeniz gerekeceğini sorun ve bunu takviminize göre değerlendirin. Size yakın bir merkez daha pratik olacaksa bunu da açıkça konuşuruz.',
    route: 'Marmaray ile Bakırköy, Yenikapı ve Sirkeci’den Söğütlüçeşme yönüne aktarmasız gelebilirsiniz. Metrobüsün son durağı da Söğütlüçeşme’dir. Beşiktaş, Karaköy ve Eminönü’nden Kadıköy vapuru kalkar.',
    neighbours: ['kadikoy', 'uskudar', 'atasehir'],
    faqs: [
      ['Avrupa Yakası’nda şubeniz var mı?', 'Hayır, tek merkezimiz Kadıköy Hasanpaşa’dadır.'],
      ['Şişli’den en kolay nasıl gelirim?', 'Mecidiyeköy veya Zincirlikuyu’dan metrobüse binip Söğütlüçeşme’de inmek en pratik yollardan biridir.'],
      ['Bakım için her seferinde karşıya geçmem gerekir mi?', 'Evde yapabileceğiniz adımları öğretiyoruz. Yine de düzenli merkez bakımı gerekir, sıklığı sisteminize göre belirlenir.'],
    ],
  },
];

export const getRegion = (slug: string) => regions.find(r => r.slug === slug);
