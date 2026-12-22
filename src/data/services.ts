// Hizmet sayfaları (ALCEIX, 22.12.2026) — /erkek-protez-sac, /kadin-protez-sac, /protez-sac-uygulamasi.
// Fiyat, garanti veya kesin sonuç vaadi yazılmaz; bilgiler merkezin sitedeki mevcut anlatımıyla uyumludur.
export type ServicePage = {
  slug: string; name: string; eyebrow: string; h1: [string, string]; title: string; description: string; intro: string; message: string;
  sections: { title: string; paragraphs: string[]; list?: string[] }[];
  faqs: [string, string][];
};

export const servicePages: ServicePage[] = [
  {
    slug: 'erkek-protez-sac', name: 'Erkek protez saç', eyebrow: 'ERKEKLER İÇİN', h1: ['Erkek protez saç,', 'kendi tarzınla.'],
    title: 'Erkek Protez Saç Uygulaması Kadıköy',
    description: 'Tepe açıklığı, geri çekilen saç çizgisi ve yaygın seyrelme için erkek protez saç. Kadıköy’de kişiye özel kesim, uygulama ve bakım, ön görüşme için arayın.',
    intro: 'Tepede açılma, alında geri çekilme ya da genel seyrelme. Erkeklerde saç kaybı farklı biçimlerde ilerler, protez saç da buna göre planlanır. Kadıköy’deki merkezimizde sistemi yan saçlarınızla uyumlu keser, günlük stilinize göre şekillendiririz.',
    message: 'Merhaba Yakup Bey, erkek protez saç uygulaması için randevu almak istiyorum.',
    sections: [
      { title: 'Saç kaybının yeri planı belirler', paragraphs: ['Yalnızca tepesi açılan biriyle ön saç çizgisi gerileyen birinin ihtiyacı aynı değildir. Tepe bölgesinde mevcut saçla kaynaşma, ön bölgede ise saç çizgisinin görünümü öne çıkar.'], list: ['Tepe açıklığında bölgesel sistem', 'Ön çizgi gerilemesinde alın hattının doğal planlanması', 'Yaygın seyrelmede daha geniş kaplama', 'Yan ve ense saçıyla geçişin kesimle yumuşatılması'] },
      { title: 'Doğal görünümü kesim tamamlar', paragraphs: ['Sistem ne kadar iyi olursa olsun, kesim yan saçlarla uyuşmuyorsa göze çarpar. Uygulamadan sonra saçı sizin üzerinizde keser, yoğunluğu inceltir ve geçişleri ayarlarız. Beğendiğiniz bir kesimin fotoğrafını getirmeniz konuşmayı kolaylaştırır.', 'Yaşınıza göre fazla yoğun bir saç ya da çok düz bir alın hattı yapay durabilir. Bu yüzden saç çizgisini ve yoğunluğu ölçülü tutmayı öneririz.'] },
      { title: 'İş, spor ve kask', paragraphs: ['Gün boyu şapka ya da baret takıyor, düzenli spor yapıyor veya motosiklet kullanıyorsanız ilk görüşmede söyleyin. Terleme ve sürtünme, sabitleme yöntemini ve bakım sıklığını etkiler.'] },
      { title: 'Karar vermeden önce sorun', paragraphs: ['Hangi sistemin önerildiğini, bakımın ne sıklıkta olacağını, yenileme zamanını ve fiyata nelerin dahil olduğunu netleştirin. İlk görüşmede uygulamaya karar vermek zorunda değilsiniz.'] },
    ],
    faqs: [
      ['Saçımın kalan kısmı kazınır mı?', 'Hazırlık, seçilen sisteme ve bölgeye göre değişir. Hangi alanda ne yapılacağını uygulamadan önce açıkça anlatıyoruz.'],
      ['Sakalıma ve yan saçlarıma renk uyar mı?', 'Renk ve beyaz oranı mevcut saçınıza bakılarak seçilir. Yan saçlarınızda beyaz varsa bunu da plana katıyoruz.'],
      ['Saçımı geriye tarayabilir miyim?', 'Geriye tarama ön hattı görünür kılar. Bu stili istiyorsanız sistemi baştan buna göre seçmek gerekir, ilk görüşmede belirtin.'],
    ],
  },
  {
    slug: 'kadin-protez-sac', name: 'Kadın protez saç', eyebrow: 'KADINLAR İÇİN', h1: ['Kadın protez saç,', 'sana özel, sessizce.'],
    title: 'Kadın Protez Saç Uygulaması Kadıköy',
    description: 'Tepe seyrelmesi ve ayrık açılması için kadın protez saç. Kadıköy’de kişiye özel renk, uzunluk ve yoğunluk planı, sakin bir ön görüşmeyle başlıyoruz.',
    intro: 'Kadınlarda seyrelme çoğu zaman ayrık çizgisinin genişlemesiyle fark edilir. Amaç her zaman yeni bir saç değil, var olanı tamamlamaktır. Kadıköy’deki merkezimizde rengi, uzunluğu ve yoğunluğu kendi saçınıza göre birlikte planlıyoruz.',
    message: 'Merhaba, kadın protez saç uygulaması hakkında bilgi ve randevu almak istiyorum.',
    sections: [
      { title: 'Seyrelmeye göre çözüm', paragraphs: ['Kendi saçınız yeterince güçlüyse yalnızca tepe bölgesini tamamlayan bir parça yeterli olabilir. Kayıp daha genişse daha büyük bir sistem gerekir. Hangisinin uygun olduğunu saçınızı görmeden söylemek doğru olmaz.'], list: ['Ayrık çizgisi ve tepe için bölgesel parça', 'Hacim kaybında kendi saçınızla karışan yoğunluk', 'Geniş kayıplarda tam sistem'] },
      { title: 'Renk, uzunluk ve ayrık', paragraphs: ['Boyalı, balyajlı ya da beyazı olan saçta tek renk bir parça belli olur. Dip ve uç rengine ayrı ayrı bakarız. Ayrığınızı hangi yönde kullandığınız, saçınızı toplayıp toplamadığınız ve kâkül isteyip istemediğiniz de seçimi değiştirir.'] },
      { title: 'Önce doktora danışmanız gereken durumlar', paragraphs: ['Saçınız kısa sürede ve belirgin biçimde dökülmeye başladıysa, kafa derinizde yara, kızarıklık veya ağrı varsa önce bir dermatoloğa görünün. Protez saç görünümü tamamlar, dökülmenin nedenini tedavi etmez.', 'Tıbbi tedavi görüyorsanız uygulama zamanını doktorunuzla konuşarak belirlemenizi öneririz.'] },
      { title: 'Görüşmeye nasıl hazırlanmalı?', paragraphs: ['Seyrelmeden önceki bir fotoğrafınızı ve beğendiğiniz bir saç stilini getirebilirsiniz. Yanınızda bir yakınınızla da gelebilirsiniz. Sorularınızı önceden WhatsApp’tan yazarsanız görüşmeye hazırlıklı başlarız.'] },
    ],
    faqs: [
      ['Kendi saçım uzamaya devam eder mi?', 'Protez saç bir görünüm uygulamasıdır, kendi saçınız uzamayı sürdürür. Bu yüzden bakım randevularında uyum yeniden gözden geçirilir.'],
      ['Saçımı toplayabilir miyim?', 'Seçilen sisteme bağlıdır. Sık sık topluyorsanız bunu baştan söyleyin, kenar ve bağlantı bölgeleri buna göre planlansın.'],
      ['Protez saça fön çekebilir miyim?', 'Isı ayarı ve ürün seçimi önemlidir. Kullandığınız sisteme uygun sıcaklığı ve adımları uygulamadan sonra gösteriyoruz.'],
    ],
  },
  {
    slug: 'protez-sac-uygulamasi', name: 'Protez saç uygulaması', eyebrow: 'ADIM ADIM', h1: ['Protez saç uygulaması,', 'adım adım.'],
    title: 'Protez Saç Uygulaması Nasıl Yapılır?',
    description: 'Protez saç uygulaması nasıl yapılır? Ön görüşme, ölçü, renk seçimi, sabitleme, kesim ve bakım adımları. Kadıköy’deki merkezimizde süreç böyle ilerliyor.',
    intro: 'Protez saç, saçın olmadığı ya da seyrekleştiği alana sabitlenen, sizin renginize ve kesiminize göre hazırlanan bir saç sistemidir. Cerrahi bir işlem değildir. Merkezimizde süreç altı adımda ilerler.',
    message: 'Merhaba Yakup Bey, protez saç uygulama süreci için ön görüşme planlamak istiyorum.',
    sections: [
      { title: '1. Ön görüşme', paragraphs: ['Saç kaybının yerini, günlük hayatınızı ve beklentinizi konuşuruz. Cildinizde hassasiyet, alerji ya da açık yara varsa bu aşamada söylemeniz önemlidir.'] },
      { title: '2. Ölçü ve taban seçimi', paragraphs: ['Uygulama alanı ölçülür. Tabanın yapısı görünümü, hava geçirgenliğini ve dayanıklılığı etkiler. İnce tabanlar daha doğal durur ama daha dikkatli kullanım ister, kalın tabanlar daha dayanıklıdır.'] },
      { title: '3. Renk ve yoğunluk', paragraphs: ['Renk, yan ve ense saçınıza bakılarak gün ışığına yakın bir ortamda seçilir. Yoğunluğu yaşınıza ve mevcut saçınıza yakın tutmak doğallığın en önemli kuralıdır.'] },
      { title: '4. Hazırlık ve sabitleme', paragraphs: ['Bölge temizlenir, kurutulur ve sistem yerleştirilir. Sabitlemede bant, yapıştırıcı ya da başka yöntemler kullanılabilir. Yöntem cildinize ve alışkanlıklarınıza göre seçilir.'] },
      { title: '5. Kesim ve şekillendirme', paragraphs: ['Saç, sizin üzerinizde kesilir. Yanlarla geçiş, alın hattı ve hacim ayarlanır. Aynada her açıdan bakmanız ve istemediğiniz bir ayrıntıyı söylemeniz için zaman ayırırız.'] },
      { title: '6. Evde kullanım ve bakım planı', paragraphs: ['Yıkama, tarama ve uyku alışkanlıklarını gösterir, ilk bakım randevusunu belirleriz.'], list: ['Yıkarken ovalamayın, saçın yönünde ilerleyin', 'Islak saçı sert taramayın', 'Yağlı ürünleri taban ve bant çevresine sürmeyin', 'Kızarıklık ya da kaşıntı olursa sistemi çıkarmak için bizi arayın, geçmezse doktora görünün'] },
    ],
    faqs: [
      ['Uygulama aynı gün biter mi?', 'Seçilen sisteme bağlıdır. Hazır bir sistemin kesimiyle kişiye özel üretilen bir sistemin süresi farklıdır, planı ön görüşmede netleştiriyoruz.'],
      ['Uygulama sırasında acı olur mu?', 'Cerrahi bir işlem yapılmaz. Hassas bir cildiniz varsa ürün seçimi için önceden söylemeniz gerekir.'],
      ['Vazgeçersem çıkarılabilir mi?', 'Evet, sistem çıkarılabilir. Yapıştırıcı kullanıldıysa saça ve cilde zarar vermemesi için merkezde çıkarılmasını öneririz.'],
    ],
  },
];

export const getServicePage = (slug: string) => servicePages.find(s => s.slug === slug);
