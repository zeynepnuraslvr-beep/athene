
/* ==================================================
   ATHENÉ
   DİJİTAL TARİH, SANAT VE BİLİM ARAŞTIRMA PLATFORMU
   Oluşturan: Zeynep Nur Aslıvar
================================================== */


/* ==================================================
   01 — ARAŞTIRMA VERİ TABANI
================================================== */

const arastirmaVeritabani = {

   
history: {
    kategori: "TARİH LABORATUVARI",
    baslik: "Medeniyetlerin Tarihsel İncelenmesi",
    icerik: `
        <h3>1. Tarih Biliminin Tanımı ve Kapsamı</h3>

        <p>
            Tarih; geçmişte yaşamış insan topluluklarının
            faaliyetlerini, siyasi yapılarını, ekonomik
            ilişkilerini ve kültürel üretimlerini zaman ve
            mekân çerçevesinde inceleyen bir bilim alanıdır.
            Tarihsel bilgi, geçmişe ait kanıtların
            sistematik biçimde değerlendirilmesiyle oluşturulur.
        </p>

        <p>
            Tarih yalnızca olayların kronolojik sıralamasından
            ibaret değildir. Olayların nedenlerini, sonuçlarını,
            birbirleriyle ilişkilerini ve toplumlar üzerindeki
            etkilerini de araştırır.
        </p>

        <h3>2. Tarihsel Dönemler</h3>

        <h4>Prehistorya (Tarih Öncesi Dönemler)</h4>
        <p>
            Yazının kullanılmasından önceki dönemleri kapsar.
            Bu dönemlerin incelenmesinde arkeolojik buluntular,
            fosiller, taş aletler, yerleşim kalıntıları ve
            mağara resimleri önemli kanıtlardır.
        </p>

        <ul>
            <li><strong>Paleolitik:</strong> Avcı-toplayıcı yaşamın yaygın olduğu Eski Taş Çağı.</li>
            <li><strong>Mezolitik:</strong> Bazı bölgelerde avcı-toplayıcı yaşamın değişim gösterdiği Orta Taş Çağı.</li>
            <li><strong>Neolitik:</strong> Tarımın, hayvan evcilleştirmenin ve yerleşik yaşamın geliştiği dönem.</li>
            <li><strong>Kalkolitik:</strong> Taş aletlerle birlikte bakır kullanımının yaygınlaştığı dönem.</li>
            <li><strong>Tunç Çağı:</strong> Tunç üretiminin ve gelişmiş kent toplumlarının önem kazandığı dönem.</li>
            <li><strong>Demir Çağı:</strong> Demir teknolojisinin farklı toplumlarda yaygınlaştığı dönem.</li>
        </ul>

        <h4>Antik Çağ</h4>
        <p>
            Yazılı kaynakların ve erken devlet yapılarının
            geliştiği dönemleri kapsar. Mezopotamya, Mısır,
            Anadolu, Yunan ve Roma uygarlıkları bu dönemin
            araştırılmasında önemli örneklerdir.
        </p>

        <h4>Orta Çağ</h4>
        <p>
            Avrupa, Asya ve Afrika'da farklı siyasi,
            ekonomik ve kültürel yapıların şekillendiği
            geniş bir tarihsel dönemdir. Bizans, İslam
            dünyası, Türk devletleri ve Avrupa feodal
            yapıları araştırmanın önemli konuları arasındadır.
        </p>

        <h4>Yeni Çağ ve Yakın Çağ</h4>
        <p>
            Coğrafi keşifler, Rönesans, Reform, bilimsel
            gelişmeler, sanayileşme, devrimler ve modern
            ulus devletlerin ortaya çıkışı bu dönemlerin
            başlıca araştırma alanlarıdır.
        </p>

        <h3>3. Önemli Medeniyetler</h3>

        <h4>Mezopotamya</h4>
        <p>
            Dicle ve Fırat nehirleri arasındaki bölge,
            erken kentleşme, yazı sistemleri, hukuk
            uygulamaları ve devlet örgütlenmeleri
            bakımından tarih araştırmalarında önemli
            bir yere sahiptir.
        </p>

        <ul>
            <li>Sümerler: Çivi yazısının erken örnekleriyle tanınır.</li>
            <li>Akadlar: Mezopotamya'da geniş siyasi birlik kuran erken devletlerden biridir.</li>
            <li>Babiller: Hammurabi Kanunları ile bilinir.</li>
            <li>Asurlar: Ticaret ağları ve yazılı arşivleriyle öne çıkar.</li>
        </ul>

        <h4>Antik Mısır</h4>
        <p>
            Nil Nehri çevresinde gelişen Mısır uygarlığı;
            merkezi yönetimi, piramitleri, tapınakları,
            hiyeroglif yazısı ve ölüm sonrası yaşama ilişkin
            inançlarıyla tanınır.
        </p>

        <h4>Antik Yunan</h4>
        <p>
            Polis adı verilen şehir devletleri, felsefe,
            tiyatro, tarih yazıcılığı ve farklı yönetim
            deneyimleriyle dünya tarihini etkilemiştir.
            Atina ve Sparta önemli örneklerdir.
        </p>

        <h4>Roma</h4>
        <p>
            Roma; cumhuriyet yönetimi, imparatorluk sistemi,
            hukuk, mühendislik, mimari ve geniş ulaşım
            ağlarıyla Akdeniz dünyasında etkili olmuştur.
        </p>

        <h4>Anadolu Uygarlıkları</h4>
        <p>
            Anadolu; Hititler, Frigler, Lidyalılar,
            Urartular, İyonlar ve daha birçok topluluğun
            siyasi ve kültürel faaliyetlerine ev sahipliği
            yapmıştır.
        </p>

        <h3>4. Tarihsel Araştırma Yöntemleri</h3>

        <h4>Kaynak Eleştirisi</h4>
        <p>
            Tarihçi, kullandığı kaynağın kim tarafından,
            ne zaman, hangi amaçla ve hangi koşullarda
            üretildiğini araştırır. Kaynağın özgünlüğü,
            güvenilirliği ve temsil gücü değerlendirilir.
        </p>

        <h4>Arkeolojik Araştırma</h4>
        <p>
            Arkeoloji, geçmiş toplumları maddi kalıntılar
            aracılığıyla inceler. Kazı, yüzey araştırması,
            belgeleme, stratigrafik analiz ve laboratuvar
            incelemeleri temel yöntemler arasındadır.
        </p>

        <h4>Stratigrafi</h4>
        <p>
            Arkeolojik alanlarda tabakaların oluşum sırasını
            ve birbirleriyle ilişkilerini inceleme yöntemidir.
            Bozulmamış bir tabakalanmada daha alttaki
            buluntular genellikle daha eski oluşumlara aittir.
            Ancak tabakaların karışması ve sonradan yapılan
            müdahaleler bu ilişkinin ayrıca değerlendirilmesini
            gerektirir.
        </p>

        <h4>Karbon-14 Tarihleme</h4>
        <p>
            Organik kalıntıların yaşını tahmin etmek için
            kullanılan radyometrik tarihleme yöntemidir.
            Özellikle odun, kömür, kemik ve bitki kalıntıları
            gibi uygun örneklerde uygulanır. Sonuçlar
            kalibrasyon ve arkeolojik bağlamla birlikte
            değerlendirilmelidir.
        </p>

        <h3>5. Tarihsel Araştırmada Önemli Kavramlar</h3>

        <ul>
            <li><strong>Birincil kaynak:</strong> İncelenen dönemden kalan veya o dönemde üretilen belge ve nesneler.</li>
            <li><strong>İkincil kaynak:</strong> Birincil kaynakları yorumlayan sonraki araştırmalar.</li>
            <li><strong>Kronoloji:</strong> Olayların zaman içindeki sıralanması.</li>
            <li><strong>Epigrafi:</strong> Yazıtları inceleyen bilim dalı.</li>
            <li><strong>Nümizmatik:</strong> Sikke ve madeni paraları inceleyen alan.</li>
            <li><strong>Paleografi:</strong> Eski yazıların biçimlerini ve gelişimini inceleyen alan.</li>
            <li><strong>Diplomatik:</strong> Tarihî belgelerin biçimini, yapısını ve özgünlüğünü inceleyen alan.</li>
            <li><strong>Antropoloji:</strong> İnsanı biyolojik ve kültürel yönleriyle inceleyen bilim alanı.</li>
        </ul>

        <h3>6. Tarih Araştırmasında Örnek Vaka: Göbeklitepe</h3>

        <p>
            Şanlıurfa yakınlarında bulunan Göbeklitepe,
            Neolitik döneme ait anıtsal mimarisi ve
            T biçimli taş dikilitaşlarıyla tanınır.
            Alan, erken toplulukların mimari üretimi,
            sembolik dünyası ve toplumsal örgütlenmesi
            hakkında önemli veriler sunar.
        </p>

        <p>
            Göbeklitepe'nin araştırılması, avcı-toplayıcı
            toplulukların karmaşık anıtsal yapılar
            oluşturabilme kapasitesini anlamak açısından
            önemlidir. Ancak buluntuların işlevi ve
            toplumsal anlamı konusunda bilimsel tartışmalar
            devam etmektedir.
        </p>

        <h3>7. Araştırma ve Bilgi Güvenilirliği</h3>

        <p>
            Tarihsel bir iddia değerlendirilirken kanıtın
            niteliği, kaynağın üretildiği koşullar,
            arkeolojik bağlam ve farklı araştırmaların
            sonuçları birlikte ele alınmalıdır.
        </p>

        <ul>
            <li><strong>Yerleşik bilgi:</strong> Birden fazla kanıt ve araştırmayla güçlü biçimde desteklenen sonuçlar.</li>
            <li><strong>Bilimsel yorum:</strong> Kanıtlara dayanan ancak farklı açıklamalara açık değerlendirmeler.</li>
            <li><strong>Tartışmalı konu:</strong> Araştırmacılar arasında görüş birliği bulunmayan meseleler.</li>
        </ul>

        <h3>8. Akademik Kaynaklar ve İleri Okuma</h3>

        <ul>
            <li>UNESCO Dünya Mirası Merkezi – Dünya mirası alanları ve kültürel miras.</li>
            <li>British Museum – Antik uygarlık koleksiyonları ve araştırmaları.</li>
            <li>Metropolitan Museum of Art – Heilbrunn Timeline of Art History.</li>
            <li>Oxford History of the Ancient Near East – Eski Yakın Doğu araştırmaları.</li>
            <li>Ian Hodder – Reading the Past: Current Approaches to Interpretation in Archaeology.</li>
        </ul>

        <p>
            <strong>Laboratuvar notu:</strong>
            Bu içerik akademik araştırmaya giriş niteliğindedir.
            Tarihleme, dönemlendirme ve tarihsel yorumlar
            bölgeye ve mevcut kanıtlara göre değişebilir.
        </p>
    `
},



    
art: {
    kategori: "SANAT LABORATUVARI",
    baslik: "Sanat Tarihi, Estetik ve Görsel Kültür",
    icerik: `
        <h3>1. Sanat Tarihinin Tanımı</h3>

        <p>
            Sanat tarihi; resim, heykel, mimari, seramik,
            tekstil, süsleme ve diğer görsel üretimleri
            tarihsel ve kültürel bağlamları içinde inceleyen
            akademik bir disiplindir.
        </p>

        <p>
            Bir sanat eserini anlamak için yalnızca görünüşüne
            değil; üretildiği döneme, sanatçısına, kullanılan
            malzemeye, tekniğe, sipariş veren kişiye ve
            eserin toplumsal işlevine de bakılır.
        </p>

        <h3>2. Sanatın Tarihsel Gelişimi</h3>

        <h4>Prehistorik Sanat</h4>
        <p>
            Tarih öncesi toplulukların mağara resimleri,
            kaya sanatları, küçük heykelcikleri ve süs
            eşyaları erken dönem görsel üretiminin önemli
            örnekleridir. Lascaux ve Chauvet mağaraları
            Avrupa'daki tanınmış mağara resmi alanlarındandır.
        </p>

        <h4>Mezopotamya ve Mısır Sanatı</h4>
        <p>
            Mezopotamya sanatında kabartmalar, silindir
            mühürler, tapınak mimarisi ve anıtsal heykeller
            önemli yer tutar. Mısır sanatında ise mezar
            mimarisi, duvar resimleri, hiyeroglifler ve
            idealize edilmiş insan tasvirleri öne çıkar.
        </p>

        <h4>Antik Yunan Sanatı</h4>
        <p>
            Antik Yunan sanatında insan bedeni, oran,
            denge ve ideal güzellik anlayışı önemli
            konulardır. Heykel sanatında Arkaik, Klasik
            ve Helenistik dönemler farklı üslup özellikleri
            gösterir.
        </p>

        <ul>
            <li><strong>Arkaik Dönem:</strong> Katı duruşlar ve stilize insan figürleri.</li>
            <li><strong>Klasik Dönem:</strong> Denge, oran ve idealize edilmiş anatomi.</li>
            <li><strong>Helenistik Dönem:</strong> Hareket, duygu ve dramatik anlatım.</li>
        </ul>

        <h4>Roma Sanatı</h4>
        <p>
            Roma sanatında portre heykelciliği, tarihsel
            kabartmalar, mozaikler, freskler ve anıtsal
            mimari gelişmiştir. Kemer, tonoz ve kubbe
            kullanımı Roma mimarisinin önemli özellikleridir.
        </p>

        <h4>Bizans Sanatı</h4>
        <p>
            Bizans sanatında kilise mimarisi, mozaik,
            ikonalar ve dini duvar resimleri önemli
            yer tutar. Altın zeminli mozaikler ve
            sembolik figür anlatımları yaygındır.
        </p>

        <h4>İslam Sanatı</h4>
        <p>
            İslam sanatında mimari, hat, tezhip, geometrik
            süsleme, bitkisel motifler ve seramik sanatları
            gelişmiştir. Bölgelere ve dönemlere göre
            figüratif sanatın kullanımı farklılık gösterir.
        </p>

        <h4>Selçuklu Sanatı</h4>
        <p>
            Selçuklu sanatında taş işçiliği, çini,
            geometrik kompozisyonlar, mukarnas ve
            bitkisel süslemeler dikkat çeker. Medrese,
            cami, kervansaray ve türbeler mimari
            üretimin önemli örnekleridir.
        </p>

        <h4>Gotik Sanat</h4>
        <p>
            Gotik mimari; sivri kemer, kaburgalı tonoz,
            uçan payanda ve büyük vitray pencerelerle
            tanınır. Yüksek ve aydınlık iç mekân anlayışı
            dönemin önemli özelliklerindendir.
        </p>

        <h4>Rönesans</h4>
        <p>
            14. yüzyılda İtalya'da belirginleşen Rönesans,
            Antik Yunan ve Roma kültürüne duyulan ilginin
            yeniden güçlendiği bir sanat ve düşünce
            hareketidir. Perspektif, anatomi, oran ve
            gözleme dayalı temsil yöntemleri gelişmiştir.
        </p>

        <h4>Barok</h4>
        <p>
            Barok sanat; hareket, dramatik ışık-gölge,
            güçlü duygusal anlatım ve görsel ihtişamla
            ilişkilendirilir. Resim, heykel ve mimaride
            dinamik kompozisyonlar öne çıkar.
        </p>

        <h4>Rokoko</h4>
        <p>
            Rokoko, özellikle 18. yüzyıl Avrupa'sında
            etkili olmuş; zarif süslemeler, kıvrımlı
            formlar, pastel renkler ve dekoratif
            ayrıntılarla tanınmıştır.
        </p>

        <h4>Neoklasisizm ve Romantizm</h4>
        <p>
            Neoklasisizm, Antik Çağ'ın düzen ve ölçü
            anlayışına yönelirken Romantizm duygu,
            doğa, hayal gücü ve bireysel deneyimi
            ön plana çıkarmıştır.
        </p>

        <h4>Modern ve Çağdaş Sanat</h4>
        <p>
            Modern sanat, geleneksel temsil biçimlerini
            sorgulayan farklı akımları kapsar. Empresyonizm,
            Kübizm, Sürrealizm, Dışavurumculuk ve
            Soyut Sanat bu gelişimin önemli parçalarıdır.
            Çağdaş sanat ise günümüzün farklı malzeme,
            düşünce ve ifade biçimlerini içerir.
        </p>

        <h3>3. Sanatın Temel Dalları</h3>

        <ul>
            <li><strong>Resim:</strong> İki boyutlu yüzeylerde renk, çizgi ve biçimle anlatım.</li>
            <li><strong>Heykel:</strong> Üç boyutlu biçimlerin taş, metal, ahşap ve benzeri malzemelerle oluşturulması.</li>
            <li><strong>Mimari:</strong> Yapıların işlev, estetik, teknik ve mekânsal özelliklerinin tasarlanması.</li>
            <li><strong>Seramik:</strong> Kil esaslı malzemelerin biçimlendirilip pişirilmesiyle üretilen sanat ve kullanım nesneleri.</li>
            <li><strong>Mozaik:</strong> Küçük taş, cam veya seramik parçalarının bir yüzey üzerinde birleştirilmesi.</li>
            <li><strong>Hat:</strong> Yazının estetik kurallar doğrultusunda biçimlendirilmesi.</li>
            <li><strong>Tezhip:</strong> El yazması eserlerin altın ve renkli motiflerle süslenmesi.</li>
        </ul>

        <h3>4. Sanat Eseri Nasıl Analiz Edilir?</h3>

        <h4>Biçimsel Analiz</h4>
        <p>
            Eserin çizgi, renk, biçim, doku, kompozisyon,
            ışık ve mekân özellikleri incelenir.
        </p>

        <h4>İkonografik Analiz</h4>
        <p>
            Eserde yer alan figürlerin, nesnelerin ve
            sembollerin taşıdığı anlamlar araştırılır.
            Mitolojik, dini ve tarihsel göndermeler
            değerlendirilir.
        </p>

        <h4>Teknik ve Malzeme Analizi</h4>
        <p>
            Eserin hangi malzemelerle ve hangi üretim
            teknikleriyle oluşturulduğu incelenir.
            Tuval, fresk, tempera, yağlı boya, mermer
            yontu ve bronz döküm farklı teknik
            örnekleridir.
        </p>

        <h4>Tarihsel ve Toplumsal Analiz</h4>
        <p>
            Eserin üretildiği dönemin siyasi, ekonomik,
            dini ve kültürel koşulları araştırılır.
            Sanatçının, hamilerin ve izleyicilerin
            eserin oluşumundaki rolleri değerlendirilir.
        </p>

        <h3>5. Temel Sanat Terimleri</h3>

        <ul>
            <li><strong>Perspektif:</strong> Üç boyutlu mekânın iki boyutlu yüzeyde aktarılması.</li>
            <li><strong>Kompozisyon:</strong> Görsel öğelerin eser içinde düzenlenişi.</li>
            <li><strong>Kontraposto:</strong> İnsan figüründe ağırlığın bir bacağa verilmesiyle oluşan duruş.</li>
            <li><strong>Fresk:</strong> Islak sıva üzerine pigmentlerle yapılan duvar resmi tekniği.</li>
            <li><strong>Tempera:</strong> Pigmentlerin yumurta gibi bağlayıcılarla karıştırılmasıyla hazırlanan boya tekniği.</li>
            <li><strong>Chiaroscuro:</strong> Işık ve gölge karşıtlığıyla hacim etkisi oluşturma yöntemi.</li>
            <li><strong>İkonografi:</strong> Sanat eserlerindeki konu, figür ve sembollerin incelenmesi.</li>
            <li><strong>İkonoloji:</strong> Görsel anlatımların daha geniş kültürel ve düşünsel anlamlarının yorumlanması.</li>
        </ul>

        <h3>6. Önemli Sanatçılar ve Eserleri</h3>

        <h4>Leonardo da Vinci</h4>
        <p>
            Rönesans döneminin çok yönlü sanatçı ve
            araştırmacılarındandır. Mona Lisa ve
            Son Akşam Yemeği eserleriyle tanınır.
            Sfumato tekniğinin gelişiminde önemli
            bir yere sahiptir.
        </p>

        <h4>Michelangelo</h4>
        <p>
            Heykel, resim ve mimari alanlarında üretim
            yapmıştır. Davut heykeli, Pietà ve
            Sistina Şapeli tavan freskleri önemli
            eserleri arasındadır.
        </p>

        <h4>Raffaello</h4>
        <p>
            Rönesans'ın denge, uyum ve kompozisyon
            anlayışını yansıtan sanatçılardandır.
            Atina Okulu adlı freski önemli eseridir.
        </p>

        <h4>Caravaggio</h4>
        <p>
            Barok resmin gelişiminde etkili olmuş,
            dramatik ışık-gölge kullanımıyla
            tanınmıştır.
        </p>

        <h4>Claude Monet</h4>
        <p>
            Empresyonizmin önde gelen sanatçılarındandır.
            Işık ve atmosfer değişimlerini farklı
            renk ve fırça kullanımlarıyla incelemiştir.
        </p>

        <h3>7. Örnek Eser İncelemesi: Mona Lisa</h3>

        <p><strong>Sanatçı:</strong> Leonardo da Vinci</p>
        <p><strong>Dönem:</strong> Yüksek Rönesans</p>
        <p><strong>Teknik:</strong> Ahşap panel üzerine yağlı boya</p>
        <p><strong>Konum:</strong> Louvre Müzesi, Paris</p>

        <p>
            Mona Lisa, figürün sakin duruşu, portre
            kompozisyonu ve arka plandaki manzarasıyla
            tanınır. Yüz ve çevresindeki geçişlerde
            belirgin çizgiler yerine yumuşak ton
            geçişleri kullanılmıştır.
        </p>

        <p>
            Sfumato olarak adlandırılan bu yaklaşım,
            biçimlerin keskin sınırlar olmadan
            birbirine geçmesini sağlar. Eserin
            yorumlanmasında portre geleneği,
            Rönesans estetiği ve dönemin insan
            anlayışı dikkate alınır.
        </p>

        <h3>8. Sanat Araştırmalarında Kullanılan Yöntemler</h3>

        <ul>
            <li><strong>Üslup analizi:</strong> Eserin biçimsel özelliklerini belirli sanatçı ve dönemlerle karşılaştırma.</li>
            <li><strong>Karşılaştırmalı analiz:</strong> Farklı eserler, dönemler ve kültürler arasındaki benzerlikleri inceleme.</li>
            <li><strong>Teknik inceleme:</strong> Malzeme, üretim ve restorasyon yöntemlerini araştırma.</li>
            <li><strong>Arşiv araştırması:</strong> Sipariş belgeleri, envanterler, mektuplar ve tarihî kayıtları inceleme.</li>
            <li><strong>Arkeometrik analiz:</strong> Eserlerin malzeme ve üretim özelliklerini bilimsel yöntemlerle inceleme.</li>
        </ul>

        <h3>9. Akademik Kaynaklar ve İleri Okuma</h3>

        <ul>
            <li>Smarthistory – Sanat tarihi ve eser analizleri.</li>
            <li>The Metropolitan Museum of Art – Heilbrunn Timeline of Art History.</li>
            <li>National Gallery – Sanatçı ve eser araştırmaları.</li>
            <li>Getty Research Institute – Sanat tarihi ve kültürel miras araştırmaları.</li>
            <li>E. H. Gombrich – The Story of Art.</li>
            <li>Erwin Panofsky – Studies in Iconology.</li>
        </ul>

        <p>
            <strong>Laboratuvar notu:</strong>
            Sanat eserlerinin tarihlendirilmesi, sanatçı
            atıfları ve sembolik anlamları farklı
            araştırmalarda tartışılabilir. Kesin bilgiler,
            akademik yorumlar ve varsayımlar birbirinden
            ayrılarak değerlendirilmelidir.
        </p>
    `
},


    
literature: {
    kategori: "EDEBİYAT LABORATUVARI",
    baslik: "Dünya Edebiyatı, Edebî Akımlar ve Metin İncelemesi",
    icerik: `
        <h3>1. Edebiyatın Tanımı ve Kapsamı</h3>

        <p>
            Edebiyat; duygu, düşünce, hayal ve deneyimlerin
            dil aracılığıyla estetik bir biçimde ifade
            edilmesini inceleyen sanat ve araştırma alanıdır.
            Edebî eserler, üretildikleri toplumların tarihini,
            kültürünü, değerlerini ve düşünce dünyasını
            anlamak için önemli kaynaklardır.
        </p>

        <p>
            Edebiyat araştırmaları; metinlerin biçimini,
            dilini, anlatım tekniklerini, temalarını,
            karakterlerini ve tarihsel bağlamlarını inceler.
        </p>

        <h3>2. Edebiyatın Tarihsel Gelişimi</h3>

        <h4>Antik Yunan Edebiyatı</h4>
        <p>
            Antik Yunan edebiyatı destan, tragedya, komedya
            ve felsefi metinlerin gelişiminde önemli bir
            yere sahiptir. Homeros'a atfedilen İlyada ve
            Odysseia, Batı edebiyatının temel destanları
            arasında kabul edilir.
        </p>

        <ul>
            <li><strong>Homeros:</strong> İlyada ve Odysseia ile tanınır.</li>
            <li><strong>Sophokles:</strong> Kral Oidipus ve Antigone adlı tragedyalarıyla bilinir.</li>
            <li><strong>Aristophanes:</strong> Antik Yunan komedyasının önemli temsilcilerindendir.</li>
        </ul>

        <h4>Antik Roma Edebiyatı</h4>
        <p>
            Roma edebiyatı, Yunan edebiyatından etkilenmiş
            olmakla birlikte kendine özgü şiir, tarih,
            hitabet ve tiyatro gelenekleri geliştirmiştir.
        </p>

        <ul>
            <li><strong>Vergilius:</strong> Aeneis destanının yazarıdır.</li>
            <li><strong>Ovidius:</strong> Dönüşümler (Metamorphoses) eseriyle tanınır.</li>
            <li><strong>Cicero:</strong> Hitabet ve düşünce yazılarıyla öne çıkar.</li>
        </ul>

        <h4>Orta Çağ Edebiyatı</h4>
        <p>
            Orta Çağ'da Avrupa'da dini metinler, şövalye
            anlatıları, destanlar ve alegorik eserler
            gelişmiştir. Farklı coğrafyalarda Arapça,
            Farsça ve diğer dillerde zengin edebî
            gelenekler ortaya çıkmıştır.
        </p>

        <p>
            Dante Alighieri'nin İlahi Komedya eseri,
            Orta Çağ düşüncesi ile Rönesans'a geçiş
            arasındaki kültürel dünyayı anlamak açısından
            önemli bir yapıttır.
        </p>

        <h4>Rönesans Edebiyatı</h4>
        <p>
            Rönesans döneminde insan, bireysellik,
            klasik kültür ve dünyevi deneyim edebiyatta
            daha görünür hâle gelmiştir. Şiir, tiyatro
            ve düzyazı türlerinde önemli gelişmeler
            yaşanmıştır.
        </p>

        <ul>
            <li>William Shakespeare – Hamlet, Macbeth, Romeo ve Juliet.</li>
            <li>Miguel de Cervantes – Don Kişot.</li>
            <li>Francesco Petrarca – Soneleriyle tanınır.</li>
        </ul>

        <h4>17. ve 18. Yüzyıl Edebiyatı</h4>
        <p>
            Klasisizm, Aydınlanma düşüncesi ve toplumsal
            eleştiri bu dönemin önemli özelliklerindendir.
            Akıl, düzen, ahlak ve insan doğası edebiyatın
            başlıca tartışma konuları arasındadır.
        </p>

        <h4>19. Yüzyıl Edebiyatı</h4>
        <p>
            Romantizm, Realizm ve Natüralizm gibi akımlar
            gelişmiştir. Birey, toplum, sınıf farklılıkları,
            doğa ve gündelik yaşam edebî eserlerin
            temel konuları hâline gelmiştir.
        </p>

        <h4>20. Yüzyıl ve Çağdaş Edebiyat</h4>
        <p>
            Modernizm, bilinç akışı, parçalı anlatı,
            yabancılaşma ve zamanın farklı biçimlerde
            kullanılması gibi tekniklerle edebiyatta
            yeni anlatım biçimleri oluşturmuştur.
            Postmodern edebiyat ise metinlerarasılık,
            üstkurmaca ve anlatının sorgulanması gibi
            yaklaşımlarla gelişmiştir.
        </p>

        <h3>3. Türk Edebiyatının Tarihsel Gelişimi</h3>

        <h4>İslamiyet Öncesi Türk Edebiyatı</h4>
        <p>
            Sözlü gelenek önemli bir yere sahiptir.
            Destanlar, koşuklar, savlar ve sagular
            dönemin temel ürünleri arasında sayılır.
            Orhun Yazıtları ise Türk dili ve tarihi
            açısından önemli yazılı belgelerdir.
        </p>

        <h4>İslamiyet Etkisindeki Türk Edebiyatı</h4>
        <p>
            Türklerin İslamiyet'i benimsemesiyle birlikte
            Arap ve Fars edebiyatlarının etkisi artmıştır.
            Mesnevi, gazel, kaside ve rubai gibi nazım
            biçimleri Türk edebiyatında kullanılmıştır.
        </p>

        <ul>
            <li>Yusuf Has Hacib – Kutadgu Bilig.</li>
            <li>Kaşgarlı Mahmud – Divânu Lugâti't-Türk.</li>
            <li>Ahmed Yesevî – Divan-ı Hikmet.</li>
            <li>Mevlânâ – Mesnevi.</li>
        </ul>

        <h4>Divan Edebiyatı</h4>
        <p>
            Divan edebiyatı, klasik Osmanlı şiir geleneğini
            temsil eder. Aruz ölçüsü, mazmunlar, güçlü
            imge dünyası ve belirli nazım biçimleri
            bu geleneğin temel özelliklerindendir.
        </p>

        <ul>
            <li><strong>Fuzûlî:</strong> Aşk ve tasavvuf temaları.</li>
            <li><strong>Bâkî:</strong> Şiirde söyleyiş gücü ve estetik.</li>
            <li><strong>Nedîm:</strong> Lale Devri ve mahallîleşme eğilimi.</li>
            <li><strong>Şeyh Galip:</strong> Sebk-i Hindî etkisi ve sembolik anlatım.</li>
        </ul>

        <h4>Halk Edebiyatı</h4>
        <p>
            Halk edebiyatı, sözlü kültürle güçlü bağlara
            sahiptir. Sade dil, hece ölçüsü, halkın
            gündelik yaşamı ve geleneksel anlatılar
            önemli özellikleridir.
        </p>

        <ul>
            <li>Yunus Emre – Tasavvufi şiirler.</li>
            <li>Karacaoğlan – Aşk ve doğa şiirleri.</li>
            <li>Köroğlu – Kahramanlık ve halk anlatıları.</li>
            <li>Âşık Veysel – İnsan, doğa ve yaşam temaları.</li>
        </ul>

        <h4>Tanzimat Edebiyatı</h4>
        <p>
            19. yüzyılda gelişen Tanzimat edebiyatı,
            Batılı edebî türlerin Türk edebiyatına
            girmesinde etkili olmuştur. Roman, tiyatro,
            makale ve eleştiri gibi türler yaygınlaşmıştır.
        </p>

        <ul>
            <li>Şinasi – Şair Evlenmesi.</li>
            <li>Namık Kemal – İntibah, Cezmi.</li>
            <li>Recaizade Mahmud Ekrem – Araba Sevdası.</li>
            <li>Samipaşazade Sezai – Sergüzeşt.</li>
        </ul>

        <h4>Servetifünun Edebiyatı</h4>
        <p>
            Batılılaşma, bireysel duyarlılık, ağır ve
            sanatlı dil ile psikolojik çözümlemeler
            bu dönemin öne çıkan özelliklerindendir.
        </p>

        <ul>
            <li>Tevfik Fikret – Rübab-ı Şikeste.</li>
            <li>Halit Ziya Uşaklıgil – Aşk-ı Memnu.</li>
            <li>Mehmet Rauf – Eylül.</li>
        </ul>

        <h4>Millî Edebiyat</h4>
        <p>
            Türkçenin sadeleşmesi, millî kimlik,
            Anadolu ve toplumsal konular ön plana
            çıkmıştır.
        </p>

        <ul>
            <li>Ömer Seyfettin – Hikâyeleri.</li>
            <li>Mehmet Emin Yurdakul – Millî şiirleri.</li>
            <li>Halide Edib Adıvar – Ateşten Gömlek.</li>
            <li>Yakup Kadri Karaosmanoğlu – Yaban.</li>
        </ul>

        <h4>Cumhuriyet Dönemi Türk Edebiyatı</h4>
        <p>
            Cumhuriyet döneminde toplumcu gerçekçilik,
            bireysel şiir anlayışları, modern roman,
            köy edebiyatı ve deneysel anlatım gibi
            farklı yönelimler gelişmiştir.
        </p>

        <ul>
            <li>Nazım Hikmet – Toplumcu şiir.</li>
            <li>Yaşar Kemal – İnce Memed.</li>
            <li>Sabahattin Ali – Kürk Mantolu Madonna.</li>
            <li>Oğuz Atay – Tutunamayanlar.</li>
            <li>Orhan Pamuk – Benim Adım Kırmızı.</li>
        </ul>

        <h3>4. Başlıca Edebî Akımlar</h3>

        <h4>Klasisizm</h4>
        <p>
            Akıl, ölçü, düzen ve kurallı anlatım
            anlayışını öne çıkarır. Antik Yunan ve
            Roma kültüründen etkilenmiştir.
        </p>

        <h4>Romantizm</h4>
        <p>
            Duygu, hayal gücü, özgürlük, doğa ve
            bireysel deneyimi ön plana çıkarır.
            Victor Hugo ve Goethe önemli temsilcileridir.
        </p>

        <h4>Realizm</h4>
        <p>
            Toplumu ve insan yaşamını gözleme dayalı
            biçimde anlatmayı amaçlar. Balzac ve
            Flaubert önemli temsilcileridir.
        </p>

        <h4>Natüralizm</h4>
        <p>
            İnsan davranışlarını kalıtım, çevre ve
            toplumsal koşullar çerçevesinde ele alır.
            Émile Zola önemli temsilcilerindendir.
        </p>

        <h4>Sembolizm</h4>
        <p>
            Doğrudan anlatım yerine semboller,
            çağrışımlar, müzikalite ve imgelerden
            yararlanır. Charles Baudelaire ve
            Stéphane Mallarmé önemli isimlerdir.
        </p>

        <h4>Modernizm</h4>
        <p>
            Geleneksel anlatı yapısını sorgular.
            Bilinç akışı, iç monolog, parçalı zaman
            ve çoklu bakış açıları gibi teknikleri
            kullanabilir.
        </p>

        <h4>Postmodernizm</h4>
        <p>
            Gerçeklik ve kurgu arasındaki ilişkiyi
            sorgular. Metinlerarasılık, üstkurmaca,
            ironi ve çoğul anlatı biçimleri öne çıkar.
        </p>

        <h3>5. Edebî Türler</h3>

        <ul>
            <li><strong>Roman:</strong> Kişi, olay, zaman ve mekân çevresinde gelişen uzun anlatı türü.</li>
            <li><strong>Hikâye:</strong> Genellikle daha sınırlı olay ve kişi kadrosuna sahip anlatı türü.</li>
            <li><strong>Şiir:</strong> Duygu, düşünce ve imgelerin estetik dil aracılığıyla ifade edilmesi.</li>
            <li><strong>Tiyatro:</strong> Sahne üzerinde canlandırılmak üzere yazılan edebî tür.</li>
            <li><strong>Deneme:</strong> Yazarın bir konu üzerindeki kişisel düşüncelerini aktardığı tür.</li>
            <li><strong>Biyografi:</strong> Bir kişinin yaşamını anlatan eser.</li>
            <li><strong>Otobiyografi:</strong> Kişinin kendi yaşamını anlattığı eser.</li>
            <li><strong>Destan:</strong> Bir toplumun tarihî ve kültürel belleğinde önemli yer tutan kahramanlık anlatısı.</li>
        </ul>

        <h3>6. Metin İnceleme Yöntemleri</h3>

        <h4>Biçimsel İnceleme</h4>
        <p>
            Metnin yapısı, bölümleri, anlatıcı seçimi,
            dil özellikleri, üslubu ve anlatım teknikleri
            değerlendirilir.
        </p>

        <h4>Tema ve Motif Analizi</h4>
        <p>
            Metnin temel düşüncesi, tekrar eden
            imgeleri, sembolleri ve edebî temaları
            belirlenir.
        </p>

        <h4>Tarihsel ve Toplumsal İnceleme</h4>
        <p>
            Eserin üretildiği dönemin siyasi, ekonomik,
            kültürel ve toplumsal koşulları araştırılır.
        </p>

        <h4>Karakter Analizi</h4>
        <p>
            Karakterlerin amaçları, çatışmaları,
            psikolojik özellikleri, değişimleri ve
            diğer karakterlerle ilişkileri incelenir.
        </p>

        <h3>7. Temel Edebiyat Kavramları</h3>

        <ul>
            <li><strong>İmge:</strong> Sözcüklerle zihinde oluşturulan duyusal veya düşünsel tasarım.</li>
            <li><strong>Metafor:</strong> Bir kavramın başka bir kavram üzerinden anlatılması.</li>
            <li><strong>Allegori:</strong> Soyut düşüncelerin simgesel bir anlatımla aktarılması.</li>
            <li><strong>İroni:</strong> Söylenen ile kastedilen arasında anlam farkı oluşturulması.</li>
            <li><strong>İç monolog:</strong> Karakterin düşüncelerinin doğrudan aktarılması.</li>
            <li><strong>Bilinç akışı:</strong> Zihindeki düşünce ve çağrışımların serbest akışının aktarılması.</li>
            <li><strong>Metinlerarasılık:</strong> Bir metnin başka metinlerle kurduğu ilişkiler.</li>
            <li><strong>Üstkurmaca:</strong> Eserin kendi kurmaca yapısına dikkat çekmesi.</li>
            <li><strong>Motif:</strong> Bir eserde tekrar eden anlamlı unsur.</li>
        </ul>

        <h3>8. Örnek Eser İncelemesi: Don Kişot</h3>

        <p><strong>Yazar:</strong> Miguel de Cervantes</p>
        <p><strong>Yayın dönemi:</strong> 1605 ve 1615'te yayımlanan iki bölüm.</p>
        <p><strong>Tür:</strong> Roman.</p>
        <p><strong>Edebî bağlam:</strong> Şövalye romanslarının eleştirisi ve erken modern roman geleneği.</p>

        <p>
            Don Kişot, şövalye anlatılarından etkilenerek
            kendisini gezgin şövalye olarak gören bir
            karakterin maceralarını konu alır. Eser,
            ideal ile gerçeklik arasındaki çatışmayı,
            toplumsal değişimi ve insanın hayal dünyasını
            mizahi bir anlatımla ele alır.
        </p>

        <p>
            Don Kişot ile Sancho Panza arasındaki ilişki,
            farklı dünya görüşlerinin karşılaşmasını
            temsil eden önemli bir anlatı unsurudur.
        </p>

        <h3>9. Akademik Kaynaklar ve İleri Okuma</h3>

        <ul>
            <li>Project Gutenberg – Klasik edebiyat eserleri.</li>
            <li>British Library – Edebiyat koleksiyonları ve araştırmaları.</li>
            <li>Oxford Reference – Edebiyat kavramları ve yazarlar.</li>
            <li>Encyclopaedia Britannica – Edebiyat tarihi ve akımlar.</li>
            <li>M. H. Abrams – A Glossary of Literary Terms.</li>
            <li>Erich Auerbach – Mimesis: The Representation of Reality in Western Literature.</li>
            <li>Northrop Frye – Anatomy of Criticism.</li>
        </ul>

        <p>
            <strong>Laboratuvar notu:</strong>
            Edebî dönemlendirmeler ve akım tanımları
            akademik kaynaklara göre farklılık gösterebilir.
            Bir yazarın yalnızca tek bir akıma ait olduğu
            varsayılmamalı; eserleri kendi tarihsel ve
            edebî bağlamlarında değerlendirilmelidir.
        </p>
    `
},



   
psychology: {
    kategori: "PSİKOLOJİ LABORATUVARI",
    baslik: "İnsan Zihni, Davranış ve Bilişsel Süreçler",
    icerik: `
        <h3>1. Psikolojinin Tanımı ve Bilimsel Kapsamı</h3>

        <p>
            Psikoloji; insan ve hayvan davranışlarını,
            zihinsel süreçleri, duyguları, bilişi ve
            bireyler arasındaki farklılıkları bilimsel
            yöntemlerle inceleyen disiplindir.
        </p>

        <p>
            Psikoloji araştırmaları gözlem, deney,
            görüşme, anket, psikometrik ölçüm ve
            nörobilimsel yöntemlerden yararlanabilir.
            Bulgular araştırma tasarımı, örneklem,
            ölçüm araçları ve istatistiksel analizler
            çerçevesinde değerlendirilir.
        </p>

        <h3>2. Psikolojinin Tarihsel Gelişimi</h3>

        <h4>Felsefi Kökenler</h4>
        <p>
            Psikolojinin bilimsel bir disiplin hâline
            gelmesinden önce zihin, bilinç, algı ve
            insan doğası gibi konular felsefe içinde
            tartışılmıştır. Platon, Aristoteles,
            Descartes ve John Locke bu düşünsel
            geçmişin önemli isimlerindendir.
        </p>

        <h4>Deneysel Psikolojinin Doğuşu</h4>
        <p>
            Wilhelm Wundt, 1879 yılında Leipzig'de
            psikoloji için bir deneysel laboratuvar
            kurmuştur. Bu gelişme, psikolojinin
            bağımsız bir deneysel bilim alanı olarak
            kurumsallaşmasında önemli kabul edilir.
        </p>

        <h4>Yapısalcılık</h4>
        <p>
            Bilinçli deneyimin temel bileşenlerini
            incelemeye yönelmiştir. Edward Titchener,
            bu yaklaşımın önde gelen temsilcilerindendir.
        </p>

        <h4>İşlevselcilik</h4>
        <p>
            Zihinsel süreçlerin ve davranışların
            organizmanın çevresine uyum sağlamasındaki
            işlevini araştırmıştır. William James,
            yaklaşımın önemli isimlerindendir.
        </p>

        <h4>Psikanalitik Yaklaşım</h4>
        <p>
            Sigmund Freud tarafından geliştirilen
            psikanalitik yaklaşım; bilinçdışı süreçler,
            erken çocukluk deneyimleri, çatışmalar ve
            savunma mekanizmaları üzerinde durur.
            Freud'un görüşleri psikoloji tarihinde
            etkili olmuş, birçok yönü bilimsel açıdan
            eleştirilmiş ve yeniden değerlendirilmiştir.
        </p>

        <h4>Davranışçılık</h4>
        <p>
            Davranışçılık, gözlemlenebilir davranışları
            ve öğrenme süreçlerini merkeze alır.
            Ivan Pavlov, John B. Watson ve B. F. Skinner
            bu yaklaşımın önemli isimlerindendir.
        </p>

        <h4>Gestalt Psikolojisi</h4>
        <p>
            Algının tek tek parçalardan ziyade
            örgütlenmiş bütünler üzerinden anlaşılması
            gerektiğini savunur. Max Wertheimer,
            Wolfgang Köhler ve Kurt Koffka önemli
            temsilcileridir.
        </p>

        <h4>Hümanistik Psikoloji</h4>
        <p>
            İnsan deneyimi, özgür irade, kişisel gelişim
            ve kendini gerçekleştirme konularına
            odaklanır. Carl Rogers ve Abraham Maslow
            bu yaklaşımın tanınmış isimleridir.
        </p>

        <h4>Bilişsel Devrim</h4>
        <p>
            20. yüzyılın ortalarından itibaren dikkat,
            bellek, dil, problem çözme ve bilgi işleme
            süreçleri psikolojide yeniden merkezi
            araştırma konuları hâline gelmiştir.
        </p>

        <h3>3. Psikolojinin Temel Alt Alanları</h3>

        <h4>Bilişsel Psikoloji</h4>
        <p>
            Dikkat, algı, bellek, dil, karar verme,
            problem çözme ve düşünme süreçlerini inceler.
        </p>

        <h4>Gelişim Psikolojisi</h4>
        <p>
            İnsan gelişimini yaşam boyu fiziksel,
            bilişsel, duygusal ve sosyal değişimler
            açısından araştırır.
        </p>

        <h4>Sosyal Psikoloji</h4>
        <p>
            İnsanların düşünce, duygu ve davranışlarının
            başkalarının varlığından ve toplumsal
            koşullardan nasıl etkilendiğini inceler.
        </p>

        <h4>Klinik Psikoloji</h4>
        <p>
            Psikolojik sorunların değerlendirilmesi,
            önlenmesi ve psikolojik müdahale süreçleriyle
            ilgilenir. Bilimsel değerlendirme ve etik
            ilkeler bu alanın temel parçalarıdır.
        </p>

        <h4>Endüstri ve Örgüt Psikolojisi</h4>
        <p>
            İş ortamındaki davranışları, motivasyonu,
            liderliği, iş doyumunu, ekip ilişkilerini
            ve örgütsel süreçleri araştırır.
        </p>

        <h4>Nöropsikoloji</h4>
        <p>
            Beyin ve sinir sistemi işlevleri ile
            bilişsel ve davranışsal süreçler arasındaki
            ilişkileri inceler.
        </p>

        <h4>Eğitim Psikolojisi</h4>
        <p>
            Öğrenme, öğretim, motivasyon, gelişim ve
            değerlendirme süreçlerini araştırır.
        </p>

        <h3>4. Beyin ve Sinir Sisteminin Psikolojik Süreçlerle İlişkisi</h3>

        <p>
            Sinir sistemi, organizmanın çevreden bilgi
            almasını, bu bilgiyi işlemesini ve uygun
            tepkiler üretmesini sağlar. Beynin farklı
            bölgeleri çeşitli işlevlerde rol oynar;
            ancak karmaşık zihinsel süreçler çoğunlukla
            birbirine bağlı ağların ortak çalışmasıyla
            gerçekleşir.
        </p>

        <ul>
            <li><strong>Frontal lob:</strong> Planlama, karar verme, hareket ve yürütücü işlevlerle ilişkilidir.</li>
            <li><strong>Parietal lob:</strong> Bedensel duyuların ve mekânsal bilginin işlenmesinde rol oynar.</li>
            <li><strong>Temporal lob:</strong> İşitsel işlemleme, dil ve bellekle ilişkili süreçlerde görev alır.</li>
            <li><strong>Oksipital lob:</strong> Görsel bilginin işlenmesinde temel rol oynar.</li>
            <li><strong>Hipokampus:</strong> Yeni anıların oluşturulması ve mekânsal bellekle ilişkilidir.</li>
            <li><strong>Amigdala:</strong> Duygusal önem taşıyan bilgilerin işlenmesinde rol oynar.</li>
            <li><strong>Beyincik:</strong> Hareket koordinasyonu ve motor öğrenme süreçlerinde önemlidir.</li>
        </ul>

        <h3>5. Öğrenme Kuramları</h3>

        <h4>Klasik Koşullanma</h4>
        <p>
            Ivan Pavlov'un çalışmalarıyla tanınan
            klasik koşullanma, başlangıçta nötr olan
            bir uyaranın başka bir uyaranla eşleşmesi
            sonucunda belirli bir tepki oluşturmasını
            açıklar.
        </p>

        <h4>Edimsel Koşullanma</h4>
        <p>
            B. F. Skinner'ın çalışmalarıyla geliştirilen
            edimsel koşullanma, davranışların sonuçlarına
            göre değişebildiğini açıklar. Pekiştirme
            davranışın görülme olasılığını artırabilir;
            ceza ise azaltmayı amaçlar.
        </p>

        <h4>Gözlem Yoluyla Öğrenme</h4>
        <p>
            Albert Bandura'nın sosyal öğrenme yaklaşımı,
            bireylerin başkalarının davranışlarını ve
            bu davranışların sonuçlarını gözlemleyerek
            öğrenebildiğini vurgular.
        </p>

        <h3>6. Bellek ve Bilişsel Süreçler</h3>

        <h4>Duyusal Bellek</h4>
        <p>
            Duyusal bilgiler çok kısa süreli olarak
            tutulur. Görsel ve işitsel duyusal bellek
            bunun örnekleridir.
        </p>

        <h4>Çalışma Belleği</h4>
        <p>
            Bilgilerin kısa süre boyunca zihinde
            tutulmasını ve aynı anda işlenmesini sağlar.
            Karmaşık düşünme ve problem çözme süreçlerinde
            önemlidir.
        </p>

        <h4>Uzun Süreli Bellek</h4>
        <p>
            Bilginin uzun süreli olarak saklanmasını
            kapsar. Açık bellek ve örtük bellek gibi
            farklı sistemleri içerir.
        </p>

        <ul>
            <li><strong>Epizodik bellek:</strong> Kişisel yaşantılara ilişkin anılar.</li>
            <li><strong>Semantik bellek:</strong> Genel bilgiler ve kavramlar.</li>
            <li><strong>Prosedürel bellek:</strong> Beceriler ve alışkanlıklar.</li>
        </ul>

        <h3>7. Duygular ve Motivasyon</h3>

        <p>
            Duygular; fizyolojik tepkiler, öznel
            deneyimler, bilişsel değerlendirmeler ve
            davranış eğilimleriyle ilişkili çok
            bileşenli süreçlerdir.
        </p>

        <p>
            Motivasyon, davranışın başlamasını,
            yönünü ve sürdürülmesini etkileyen
            süreçleri kapsar.
        </p>

        <h4>Maslow'un İhtiyaçlar Hiyerarşisi</h4>
        <p>
            Abraham Maslow, insan ihtiyaçlarını
            fizyolojik ihtiyaçlar, güvenlik, ait olma,
            saygı ve kendini gerçekleştirme gibi
            başlıklarla açıklayan bir model önermiştir.
            Bu model etkili olmakla birlikte ihtiyaçların
            her insanda katı ve değişmez bir sırayla
            ilerlediği düşüncesi araştırmalarda
            tartışılmaktadır.
        </p>

        <h3>8. Kişilik Kuramları</h3>

        <h4>Psikodinamik Yaklaşım</h4>
        <p>
            Kişiliğin gelişiminde bilinçdışı süreçlerin,
            erken deneyimlerin ve içsel çatışmaların
            rolünü vurgular.
        </p>

        <h4>Özellik Yaklaşımı</h4>
        <p>
            Kişiliği görece kalıcı özellikler üzerinden
            inceler. Beş Faktör Modeli; açıklık,
            sorumluluk, dışadönüklük, uyumluluk ve
            nevrotiklik boyutlarını kapsar.
        </p>

        <h4>Hümanistik Yaklaşım</h4>
        <p>
            Bireyin kişisel anlam arayışı, özgünlüğü,
            seçimleri ve gelişme potansiyeline odaklanır.
        </p>

        <h3>9. Sosyal Psikoloji ve İnsan Davranışı</h3>

        <ul>
            <li><strong>Uyma davranışı:</strong> Bireyin grup normlarına göre davranışını değiştirmesi.</li>
            <li><strong>İtaat:</strong> Otorite konumundaki bir kişinin talimatına uyma davranışı.</li>
            <li><strong>Önyargı:</strong> Bir kişi veya grup hakkında yeterli kanıta dayanmayan ön değerlendirme.</li>
            <li><strong>Kalıpyargı:</strong> Bir grup hakkındaki genelleştirilmiş inançlar.</li>
            <li><strong>Atıf:</strong> İnsan davranışlarının nedenlerini açıklama süreci.</li>
            <li><strong>Bilişsel çelişki:</strong> İnançlar, tutumlar veya davranışlar arasındaki tutarsızlığın oluşturduğu gerilim.</li>
        </ul>

        <h3>10. Psikolojide Önemli Araştırmalar</h3>

        <h4>Pavlov'un Koşullanma Çalışmaları</h4>
        <p>
            Köpeklerin sindirim tepkileri üzerine
            yapılan araştırmalar, öğrenilmiş tepkilerin
            incelenmesinde önemli bir deneysel temel
            oluşturmuştur.
        </p>

        <h4>Bandura'nın Bobo Doll Çalışması</h4>
        <p>
            Çocukların yetişkin modellerin davranışlarını
            gözlemlemesi üzerine yürütülen çalışmalar,
            gözlem yoluyla öğrenme konusunda etkili
            bulgular sağlamıştır. Deneylerin tarihsel
            ve etik koşulları da ayrıca incelenmelidir.
        </p>

        <h4>Stroop Etkisi</h4>
        <p>
            Kelimenin anlamı ile yazı renginin
            çeliştiği durumlarda verilen tepkinin
            değişmesini inceleyen deneysel görevdir.
            Seçici dikkat ve bilişsel kontrol
            araştırmalarında kullanılır.
        </p>

        <h3>11. Psikolojide Araştırma Yöntemleri</h3>

        <ul>
            <li><strong>Deneysel yöntem:</strong> Değişkenler arasındaki nedensel ilişkileri kontrollü koşullarda araştırır.</li>
            <li><strong>Korelasyonel yöntem:</strong> Değişkenlerin birlikte değişme derecesini inceler; tek başına nedensellik göstermez.</li>
            <li><strong>Gözlem:</strong> Davranışları doğal veya kontrollü ortamlarda sistematik biçimde kaydeder.</li>
            <li><strong>Anket:</strong> Katılımcıların görüş, tutum ve deneyimlerine ilişkin veri toplar.</li>
            <li><strong>Vaka çalışması:</strong> Bir kişi, grup veya olayın ayrıntılı incelenmesini sağlar.</li>
            <li><strong>Boylamsal araştırma:</strong> Aynı bireyleri veya grupları zaman içinde izler.</li>
            <li><strong>Kesitsel araştırma:</strong> Farklı grupları belirli bir zaman noktasında karşılaştırır.</li>
        </ul>

        <h3>12. Psikolojik Araştırmalarda Etik</h3>

        <p>
            İnsanlarla yürütülen psikoloji araştırmaları
            gönüllü katılım, bilgilendirilmiş onam,
            mahremiyet, zarar vermeme ve bilimsel
            dürüstlük ilkelerine uygun olmalıdır.
        </p>

        <p>
            Katılımcıların araştırmadan ayrılma hakkı
            korunmalı; hassas bilgiler güvenli biçimde
            saklanmalıdır. Araştırma sonuçları
            çarpıtılmamalı ve yöntem sınırlılıkları
            açıkça belirtilmelidir.
        </p>

        <h3>13. Akademik Kaynaklar ve İleri Okuma</h3>

        <ul>
            <li>American Psychological Association – Psikoloji araştırmaları ve sözlük.</li>
            <li>British Psychological Society – Psikoloji ve araştırma etiği.</li>
            <li>National Institute of Mental Health – Ruh sağlığı araştırmaları.</li>
            <li>OpenStax Psychology – Açık erişimli psikoloji ders kitabı.</li>
            <li>David G. Myers – Psychology.</li>
            <li>Daniel Kahneman – Thinking, Fast and Slow.</li>
            <li>Ulric Neisser – Cognitive Psychology.</li>
        </ul>

        <p>
            <strong>Laboratuvar notu:</strong>
            Psikolojik kuramlar aynı bilimsel kanıt
            düzeyine sahip değildir. Tarihsel etkisi
            yüksek bir kuram, günümüzde bütünüyle
            doğrulanmış kabul edilmemelidir.
            Araştırma sonuçları örneklem, yöntem ve
            kültürel bağlam dikkate alınarak
            değerlendirilmelidir.
        </p>
    `
},



    
science: {
    kategori: "BİLİM LABORATUVARI",
    baslik: "Doğa, Evren ve Bilimsel Keşifler",
    icerik: `
        <h3>1. Bilimin Tanımı ve Bilimsel Düşünce</h3>

        <p>
            Bilim; doğal ve toplumsal olayları sistematik
            gözlem, ölçüm, deney, akıl yürütme ve kanıt
            değerlendirmesi yoluyla anlamaya çalışan
            bilgi üretme faaliyetidir.
        </p>

        <p>
            Bilimsel bilgi yeni kanıtlarla geliştirilebilir
            ve gerektiğinde değiştirilebilir. Bilimsel
            araştırmanın temelinde sınanabilir sorular,
            açık yöntemler, tekrarlanabilirlik ve eleştirel
            değerlendirme bulunur.
        </p>

        <h3>2. Bilimsel Yöntem</h3>

        <h4>Gözlem</h4>
        <p>
            Araştırılan olay veya sistem hakkında
            sistematik bilgi toplanmasıdır. Gözlemler
            doğrudan yapılabileceği gibi ölçüm
            cihazlarıyla da gerçekleştirilebilir.
        </p>

        <h4>Araştırma Sorusu</h4>
        <p>
            Gözlemlerden hareketle açıklanması veya
            araştırılması gereken problem belirlenir.
            İyi bir araştırma sorusu açık ve
            incelenebilir olmalıdır.
        </p>

        <h4>Hipotez</h4>
        <p>
            Araştırma sorusuna yönelik sınanabilir
            bir açıklama veya öngörüdür. Hipotezler
            araştırma verileriyle desteklenebilir
            ya da desteklenmeyebilir.
        </p>

        <h4>Deney ve Veri Toplama</h4>
        <p>
            Araştırmacılar uygun yöntemlerle veri
            toplar. Deneysel araştırmalarda bağımsız
            ve bağımlı değişkenler belirlenir;
            mümkün olduğunda kontrol koşulları
            oluşturulur.
        </p>

        <h4>Analiz ve Sonuç</h4>
        <p>
            Veriler uygun matematiksel ve istatistiksel
            yöntemlerle analiz edilir. Sonuçlar
            araştırma sorusu, hipotez ve yöntem
            sınırlılıkları çerçevesinde yorumlanır.
        </p>

        <h3>3. Fizik</h3>

        <p>
            Fizik; maddeyi, enerjiyi, hareketi,
            kuvvetleri ve doğanın temel yasalarını
            inceleyen bilim dalıdır.
        </p>

        <h4>Klasik Mekanik</h4>
        <p>
            Cisimlerin hareketini ve bu hareketi
            etkileyen kuvvetleri inceler. Newton'un
            hareket yasaları klasik mekaniğin
            temel yapı taşlarındandır.
        </p>

        <ul>
            <li><strong>Birinci yasa:</strong> Net kuvvet sıfırsa cisim durma veya sabit hızla hareket durumunu korur.</li>
            <li><strong>İkinci yasa:</strong> Net kuvvet, kütle ile ivmenin çarpımına eşittir: F = m × a.</li>
            <li><strong>Üçüncü yasa:</strong> Etki ve tepki kuvvetleri eşit büyüklükte ve zıt yönlüdür; farklı cisimlere etki eder.</li>
        </ul>

        <h4>Termodinamik</h4>
        <p>
            Isı, sıcaklık, enerji ve iş arasındaki
            ilişkileri araştırır.
        </p>

        <ul>
            <li><strong>Sıfırıncı yasa:</strong> Isıl dengedeki sistemlerin sıcaklık ilişkisini tanımlar.</li>
            <li><strong>Birinci yasa:</strong> Enerjinin korunumu ilkesinin termodinamik sistemlere uygulanmasıdır.</li>
            <li><strong>İkinci yasa:</strong> Yalıtılmış sistemlerde toplam entropi azalmama eğilimindedir.</li>
            <li><strong>Üçüncü yasa:</strong> Mutlak sıfıra yaklaşırken ideal kristalin entropisi sıfıra yaklaşır.</li>
        </ul>

        <h4>Elektromanyetizma</h4>
        <p>
            Elektrik yükleri, elektrik ve manyetik
            alanlar, akım ve elektromanyetik dalgalar
            arasındaki ilişkileri inceler.
        </p>

        <h4>Kuantum Fiziği</h4>
        <p>
            Atom ve atom altı ölçekteki fiziksel
            sistemleri inceler. Enerjinin kuantalanması,
            dalga-parçacık ikiliği ve olasılıksal
            ölçüm sonuçları bu alanın temel
            kavramları arasındadır.
        </p>

        <h4>Görelilik Kuramı</h4>
        <p>
            Albert Einstein'ın özel ve genel görelilik
            kuramları uzay, zaman, hareket ve kütleçekim
            anlayışını değiştirmiştir. Özel görelilik
            ışık hızının tüm eylemsiz gözlemciler için
            aynı olması ilkesine dayanır. Genel
            görelilik kütleçekimini uzay-zamanın
            geometrisiyle açıklar.
        </p>

        <h3>4. Kimya</h3>

        <p>
            Kimya; maddenin bileşimini, yapısını,
            özelliklerini ve geçirdiği dönüşümleri
            inceleyen bilim dalıdır.
        </p>

        <h4>Atomun Yapısı</h4>
        <p>
            Atom; proton ve nötronlardan oluşan bir
            çekirdek ile bu çekirdek çevresindeki
            elektronlardan meydana gelir. Proton
            sayısı elementin atom numarasını belirler.
        </p>

        <h4>Periyodik Tablo</h4>
        <p>
            Elementler artan atom numarasına göre
            düzenlenir. Benzer kimyasal özellik
            gösteren elementler genellikle aynı
            grupta yer alır.
        </p>

        <h4>Kimyasal Bağlar</h4>
        <ul>
            <li><strong>İyonik bağ:</strong> Zıt yüklü iyonlar arasındaki elektrostatik çekim.</li>
            <li><strong>Kovalent bağ:</strong> Atomlar arasında elektron çiftlerinin paylaşılması.</li>
            <li><strong>Metalik bağ:</strong> Metal atomlarının değerlik elektronlarıyla ilişkili bağlanma modeli.</li>
        </ul>

        <h4>Kimyasal Tepkimeler</h4>
        <p>
            Kimyasal tepkimelerde atomlar yeniden
            düzenlenir ve yeni maddeler oluşabilir.
            Kapalı sistemlerde toplam kütle korunur.
        </p>

        <h4>Asitler ve Bazlar</h4>
        <p>
            Asit ve bazlar farklı kimyasal özelliklere
            sahip madde gruplarıdır. Brønsted-Lowry
            yaklaşımında asit proton veren, baz
            proton alan tür olarak tanımlanır.
        </p>

        <h4>Organik Kimya</h4>
        <p>
            Karbon bileşiklerinin önemli bir bölümünü
            inceler. Hidrokarbonlar, alkoller,
            karboksilik asitler ve polimerler
            bu alanın başlıca konularıdır.
        </p>

        <h3>5. Biyoloji</h3>

        <p>
            Biyoloji; canlıların yapısını, işlevlerini,
            gelişimini, evrimini ve çevreleriyle
            ilişkilerini inceleyen bilim dalıdır.
        </p>

        <h4>Hücre Biyolojisi</h4>
        <p>
            Hücre, canlıların temel yapısal ve
            işlevsel birimidir. Hücre zarı, sitoplazma
            ve genetik materyal hücresel organizasyonun
            temel bileşenlerindendir.
        </p>

        <ul>
            <li><strong>Çekirdek:</strong> Ökaryot hücrelerde genetik materyalin büyük bölümünü barındırır.</li>
            <li><strong>Mitokondri:</strong> Hücresel enerji dönüşümünde önemli rol oynar.</li>
            <li><strong>Ribozom:</strong> Protein sentezinin gerçekleştiği yapıdır.</li>
            <li><strong>Endoplazmik retikulum:</strong> Protein ve lipit üretimi ile taşınmasında görev alır.</li>
            <li><strong>Golgi aygıtı:</strong> Moleküllerin işlenmesi ve paketlenmesinde rol oynar.</li>
            <li><strong>Kloroplast:</strong> Bitki ve bazı alg hücrelerinde fotosentezi gerçekleştirir.</li>
        </ul>

        <h4>Genetik</h4>
        <p>
            Genetik, kalıtımı ve canlılardaki
            genetik çeşitliliği araştırır. DNA,
            genler, kromozomlar ve mutasyonlar
            temel inceleme konularıdır.
        </p>

        <h4>DNA ve RNA</h4>
        <p>
            DNA, kalıtsal bilginin depolanmasında
            görev alır. RNA ise genetik bilginin
            ifade edilmesi ve protein sentezi gibi
            süreçlerde farklı görevler üstlenir.
        </p>

        <h4>Evrimsel Biyoloji</h4>
        <p>
            Evrim, popülasyonların kalıtsal
            özelliklerinin nesiller boyunca
            değişmesidir. Doğal seçilim, genetik
            sürüklenme, mutasyon ve gen akışı
            evrimsel değişime katkıda bulunan
            süreçlerdir.
        </p>

        <h4>Ekoloji</h4>
        <p>
            Canlıların birbirleriyle ve çevreleriyle
            ilişkilerini inceler. Ekosistemler,
            besin ağları, biyolojik çeşitlilik
            ve madde döngüleri temel konulardır.
        </p>

        <h3>6. Astronomi ve Uzay Bilimleri</h3>

        <p>
            Astronomi; yıldızları, gezegenleri,
            galaksileri, kara delikleri ve evrenin
            yapısını gözlem ve fiziksel modeller
            aracılığıyla inceleyen bilim dalıdır.
        </p>

        <h4>Güneş Sistemi</h4>
        <p>
            Güneş Sistemi; Güneş, sekiz gezegen,
            cüce gezegenler, uydular, asteroitler,
            kuyruklu yıldızlar ve diğer küçük
            gök cisimlerinden oluşur.
        </p>

        <ul>
            <li><strong>Merkür:</strong> Güneş'e en yakın gezegen.</li>
            <li><strong>Venüs:</strong> Yoğun atmosferi ve güçlü sera etkisiyle bilinir.</li>
            <li><strong>Dünya:</strong> Bildiğimiz yaşamın bulunduğu gezegen.</li>
            <li><strong>Mars:</strong> Geçmişte sıvı su bulunmuş olabileceğine ilişkin güçlü jeolojik kanıtlar barındırır.</li>
            <li><strong>Jüpiter:</strong> Güneş Sistemi'nin en büyük gezegeni.</li>
            <li><strong>Satürn:</strong> Belirgin halka sistemiyle tanınır.</li>
            <li><strong>Uranüs:</strong> Eksen eğikliği bakımından sıra dışı bir gezegendir.</li>
            <li><strong>Neptün:</strong> Güneş'e en uzak sekizinci gezegendir.</li>
        </ul>

        <h4>Yıldızların Yaşam Döngüsü</h4>
        <p>
            Yıldızlar, gaz ve toz bulutlarının
            kütleçekim etkisiyle yoğunlaşması
            sonucunda oluşur. Yaşamlarının sonu
            başlangıç kütlelerine bağlı olarak
            beyaz cüce, nötron yıldızı veya
            kara delik gibi kalıntılarla
            sonuçlanabilir.
        </p>

        <h4>Galaksiler</h4>
        <p>
            Galaksiler; yıldızlar, gaz, toz ve
            karanlık madde içeren büyük kütleçekimsel
            sistemlerdir. Samanyolu, Güneş Sistemi'nin
            içinde bulunduğu galaksidir.
        </p>

        <h4>Büyük Patlama Modeli</h4>
        <p>
            Büyük Patlama modeli, evrenin yaklaşık
            13,8 milyar yıl önce çok sıcak ve yoğun
            bir durumdan genişlemeye başladığını
            açıklayan güncel kozmolojik modeldir.
            Kozmik mikrodalga arka plan ışıması
            ve galaksilerin uzaklaşması modelin
            önemli kanıtları arasındadır.
        </p>

        <h3>7. Matematik ve İstatistik</h3>

        <p>
            Matematik; sayı, yapı, uzay, değişim
            ve soyut ilişkileri inceleyen temel
            bilim alanıdır. Bilimsel araştırmalarda
            ölçüm, modelleme ve veri analizinin
            temel araçlarından biridir.
        </p>

        <ul>
            <li><strong>Cebir:</strong> Semboller ve değişkenler arasındaki ilişkileri inceler.</li>
            <li><strong>Geometri:</strong> Şekilleri, uzayı ve ölçü ilişkilerini araştırır.</li>
            <li><strong>Kalkülüs:</strong> Değişim ve birikim süreçlerini matematiksel olarak inceler.</li>
            <li><strong>Olasılık:</strong> Belirsiz olayların matematiksel analizini yapar.</li>
            <li><strong>İstatistik:</strong> Verilerin toplanması, analizi ve yorumlanmasını sağlar.</li>
        </ul>

        <h3>8. Yer Bilimleri</h3>

        <p>
            Yer bilimleri, Dünya'nın yapısını,
            oluşumunu, tarihini ve dinamik
            süreçlerini inceler.
        </p>

        <h4>Jeoloji</h4>
        <p>
            Yer kabuğunun yapısını, kayaçları,
            mineralleri, fosilleri ve jeolojik
            süreçleri araştırır.
        </p>

        <h4>Tektonik</h4>
        <p>
            Dünya'nın litosferini oluşturan
            levhaların hareketlerini ve bu
            hareketlerle ilişkili deprem,
            volkanizma ve dağ oluşumu gibi
            süreçleri inceler.
        </p>

        <h4>İklim Bilimi</h4>
        <p>
            Atmosfer ve iklim sisteminin uzun
            dönemli özelliklerini, değişkenliğini
            ve iklim değişikliğini araştırır.
        </p>

        <h3>9. Bilim Tarihindeki Önemli İsimler</h3>

        <ul>
            <li><strong>Aristoteles:</strong> Doğa felsefesi ve mantık alanındaki çalışmalarıyla etkili olmuştur.</li>
            <li><strong>İbnü'l-Heysem:</strong> Optik alanındaki deneysel çalışmalarıyla tanınır.</li>
            <li><strong>El-Bîrûnî:</strong> Astronomi, matematik ve yer bilimlerine katkılar sunmuştur.</li>
            <li><strong>Galileo Galilei:</strong> Gözlemsel astronomi ve hareket araştırmalarıyla bilinir.</li>
            <li><strong>Isaac Newton:</strong> Klasik mekanik ve evrensel kütleçekim yasasıyla tanınır.</li>
            <li><strong>Marie Curie:</strong> Radyoaktivite araştırmalarına önemli katkılar sağlamıştır.</li>
            <li><strong>Albert Einstein:</strong> Özel ve genel görelilik kuramlarını geliştirmiştir.</li>
            <li><strong>Rosalind Franklin:</strong> DNA'nın yapısının anlaşılmasına katkı sağlayan X-ışını kırınımı verileri üretmiştir.</li>
            <li><strong>Charles Darwin:</strong> Doğal seçilim yoluyla evrim kuramının gelişiminde belirleyici olmuştur.</li>
        </ul>

        <h3>10. Bilimsel Araştırmalarda Önemli Kavramlar</h3>

        <ul>
            <li><strong>Teori:</strong> Çok sayıda kanıtla desteklenen, olayları açıklayan kapsamlı bilimsel çerçeve.</li>
            <li><strong>Hipotez:</strong> Sınanabilir açıklama veya öngörü.</li>
            <li><strong>Model:</strong> Bir sistemin belirli yönlerini temsil eden açıklama veya matematiksel yapı.</li>
            <li><strong>Değişken:</strong> Araştırmada farklı değerler alabilen özellik.</li>
            <li><strong>Kontrol grubu:</strong> Deneysel koşulla karşılaştırma yapılmasını sağlayan grup.</li>
            <li><strong>Tekrarlanabilirlik:</strong> Araştırma yönteminin ve analizinin yeniden uygulanabilmesi.</li>
            <li><strong>Belirsizlik:</strong> Ölçüm veya sonuçların kesin olmayan yönlerinin nicel ifadesi.</li>
            <li><strong>Hakem değerlendirmesi:</strong> Bilimsel çalışmanın alan uzmanlarınca değerlendirilmesi.</li>
        </ul>

        <h3>11. Örnek Bilimsel Vaka: Erken Evrenin İncelenmesi</h3>

        <p>
            Kozmik mikrodalga arka plan ışıması,
            erken evrenden günümüze ulaşan
            elektromanyetik ışımanın önemli
            bir kanıtıdır. Bu ışıma, evrenin
            erken dönem koşulları hakkında
            bilgi sağlar.
        </p>

        <p>
            COBE, WMAP ve Planck gibi uzay
            görevleri bu ışımanın özelliklerini
            ölçerek kozmoloji araştırmalarına
            önemli katkılar sağlamıştır.
            Ölçümler, evrenin yaşı ve bileşimi
            gibi parametrelerin hesaplanmasında
            kullanılmıştır.
        </p>

        <h3>12. Bilimsel Etik ve Güvenilirlik</h3>

        <p>
            Bilimsel araştırmalarda verilerin
            doğru kaydedilmesi, sonuçların
            çarpıtılmaması, kaynakların belirtilmesi
            ve araştırma yöntemlerinin açıkça
            paylaşılması gerekir.
        </p>

        <ul>
            <li>Veri uydurma ve veri çarpıtma kabul edilemez.</li>
            <li>Başka araştırmacıların fikirleri ve bulguları kaynak gösterilmelidir.</li>
            <li>Ölçüm hataları ve yöntem sınırlılıkları açıklanmalıdır.</li>
            <li>Bilimsel iddialar kanıtın gücüyle orantılı ifade edilmelidir.</li>
        </ul>

        <h3>13. Akademik Kaynaklar ve İleri Okuma</h3>

        <ul>
            <li>NASA – Uzay bilimleri ve astronomi araştırmaları.</li>
            <li>ESA – Avrupa Uzay Ajansı bilim görevleri.</li>
            <li>CERN – Parçacık fiziği araştırmaları.</li>
            <li>National Academies – Bilimsel araştırma ve bilim eğitimi.</li>
            <li>OpenStax – Fizik, biyoloji ve kimya açık ders kitapları.</li>
            <li>Nature – Bilimsel araştırmalar ve makaleler.</li>
            <li>Science – Bilimsel yayınlar ve araştırma haberleri.</li>
        </ul>

        <p>
            <strong>Laboratuvar notu:</strong>
            Bilimsel açıklamalar kanıt düzeylerine
            göre değerlendirilmelidir. Yerleşik
            bilimsel kuramlar, araştırma hipotezleri
            ve henüz doğrulanmamış varsayımlar
            birbirinden ayrılmalıdır. Sayısal
            sonuçlar ölçüm belirsizliği ve
            kullanılan model dikkate alınarak
            yorumlanmalıdır.
        </p>
    `
},



   
civilization: {
    kategori: "MEDENİYETLER LABORATUVARI",
    baslik: "Uygarlıklar, Kültürler ve Toplumsal Yapılar",
    icerik: `
        <h3>1. Medeniyet Kavramı</h3>

        <p>
            Medeniyet, insan topluluklarının tarih boyunca
            geliştirdiği siyasi, ekonomik, toplumsal,
            kültürel, teknolojik ve düşünsel yapıların
            bütününü incelemek için kullanılan kapsamlı
            bir kavramdır.
        </p>

        <p>
            Bir uygarlığın gelişimini anlamak için yalnızca
            hükümdarları ve savaşları değil; üretim
            biçimlerini, ticaret ağlarını, şehirlerini,
            inanç sistemlerini, eğitim kurumlarını,
            sanatını ve gündelik yaşamını da incelemek gerekir.
        </p>

        <h3>2. İlk Yerleşimler ve Tarım Devrimi</h3>

        <p>
            İnsan topluluklarının avcı-toplayıcı yaşamdan
            yerleşik üretim biçimlerine geçişi, farklı
            bölgelerde ve farklı zamanlarda gerçekleşmiştir.
            Tarım ve hayvan evcilleştirme süreçleri,
            nüfus yapısını, yerleşimleri ve toplumsal
            örgütlenmeyi önemli ölçüde değiştirmiştir.
        </p>

        <h4>Neolitik Dönüşüm</h4>
        <ul>
            <li>Bitki yetiştiriciliğinin gelişmesi.</li>
            <li>Hayvanların evcilleştirilmesi.</li>
            <li>Kalıcı veya mevsimsel yerleşimlerin yaygınlaşması.</li>
            <li>Depolama ve üretim tekniklerinin gelişmesi.</li>
            <li>Yeni toplumsal iş bölümlerinin ortaya çıkması.</li>
        </ul>

        <h4>Önemli Yerleşimler</h4>

        <p><strong>Göbeklitepe:</strong> Şanlıurfa'da bulunan, anıtsal taş yapılarıyla tanınan Neolitik dönem arkeolojik alanıdır.</p>

        <p><strong>Çatalhöyük:</strong> Konya yakınlarında bulunan, yoğun yerleşim dokusu, duvar resimleri ve mimari özellikleriyle tanınan Neolitik yerleşimdir.</p>

        <p><strong>Jericho:</strong> Levant bölgesindeki erken yerleşim tarihini incelemek açısından önemli arkeolojik alanlardan biridir.</p>

        <h3>3. Mezopotamya Medeniyetleri</h3>

        <p>
            Mezopotamya, Dicle ve Fırat nehirleri
            çevresinde gelişen kent toplumları ve
            devlet yapılarıyla eski Yakın Doğu
            tarihinin önemli merkezlerinden biridir.
        </p>

        <h4>Sümerler</h4>
        <p>
            Güney Mezopotamya'da kent devletleri
            oluşturmuşlardır. Çivi yazısının erken
            örnekleri, tapınak ekonomisi, yönetim
            kayıtları ve edebî metinleriyle tanınırlar.
        </p>

        <h4>Akadlar</h4>
        <p>
            Mezopotamya'da geniş bir siyasi birlik
            kuran erken devletlerden biridir.
            Sargon dönemindeki genişleme, bölgenin
            siyasi tarihinde önemli bir gelişmedir.
        </p>

        <h4>Babiller</h4>
        <p>
            Babil, özellikle Hammurabi dönemiyle
            tanınır. Hammurabi Kanunları, eski
            Mezopotamya hukuk ve toplum yapısının
            incelenmesinde önemli bir yazılı kaynaktır.
        </p>

        <h4>Asurlar</h4>
        <p>
            Asur devleti, geniş ticaret bağlantıları,
            idari örgütlenmesi, askerî gücü ve
            çivi yazılı arşivleriyle öne çıkar.
            Ninova'daki Asurbanipal Kütüphanesi
            önemli bir yazılı belge koleksiyonudur.
        </p>

        <h3>4. Antik Mısır Medeniyeti</h3>

        <p>
            Nil Nehri çevresinde gelişen Antik Mısır,
            uzun süreli siyasi gelenekleri, anıtsal
            mimarisi, yazı sistemi ve dini uygulamalarıyla
            eski dünyanın önemli uygarlıklarından biridir.
        </p>

        <h4>Yönetim ve Toplum</h4>
        <p>
            Firavun, Mısır devletinin siyasi ve
            dini düzeninde merkezi konumdaydı.
            Toplumda yönetici sınıflar, rahipler,
            askerler, kâtipler, zanaatkârlar ve
            tarımsal üreticiler bulunuyordu.
        </p>

        <h4>Din ve Ölüm Sonrası Yaşam</h4>
        <p>
            Mısır dini çok tanrılı bir yapıya sahipti.
            Osiris, İsis, Horus ve Ra önemli tanrılar
            arasındaydı. Ölüm sonrası yaşama ilişkin
            inançlar mezar mimarisini ve mumyalama
            uygulamalarını etkilemiştir.
        </p>

        <h4>Mimari</h4>
        <p>
            Piramitler, tapınaklar, dikilitaşlar ve
            mezar kompleksleri Mısır mimarisinin
            önemli örnekleridir. Gize piramitleri,
            Eski Krallık döneminin anıtsal
            mimarisini temsil eder.
        </p>

        <h3>5. Antik Yunan Medeniyeti</h3>

        <p>
            Antik Yunan dünyası, şehir devletleri,
            felsefe, siyaset düşüncesi, tiyatro,
            mimari ve sanat üretimiyle Akdeniz
            tarihini etkilemiştir.
        </p>

        <h4>Polis Sistemi</h4>
        <p>
            Polis, Antik Yunan'da şehir devleti
            biçimindeki siyasi toplulukları ifade eder.
            Atina, Sparta, Korint ve Thebai önemli
            polis örnekleridir.
        </p>

        <h4>Atina</h4>
        <p>
            Atina, özellikle demokratik kurumların
            tarihsel gelişimi, felsefe, tiyatro ve
            sanat üretimiyle tanınır. Ancak Atina
            demokrasisine katılım özgür yetişkin
            erkek yurttaşlarla sınırlıydı; kadınlar,
            köleler ve yabancılar siyasi haklara
            sahip değildi.
        </p>

        <h4>Sparta</h4>
        <p>
            Sparta, askerî eğitim, disiplin ve
            kendine özgü siyasi kurumlarıyla
            tanınır. Toplumsal yapısında Spartalı
            yurttaşlar, perioikoi ve helotlar
            gibi farklı statü grupları bulunuyordu.
        </p>

        <h4>Felsefe ve Bilim</h4>
        <ul>
            <li>Sokrates – Etik ve sorgulama yöntemi.</li>
            <li>Platon – İdealar kuramı ve siyaset felsefesi.</li>
            <li>Aristoteles – Mantık, doğa felsefesi ve biyoloji.</li>
            <li>Hipokrat – Antik tıp geleneği.</li>
            <li>Öklid – Geometri.</li>
            <li>Arşimet – Matematik ve mekanik.</li>
        </ul>

        <h3>6. Roma Medeniyeti</h3>

        <p>
            Roma, İtalya'da ortaya çıkmış; cumhuriyet
            ve imparatorluk dönemlerinde Akdeniz
            havzasının büyük bölümünde etkili olmuş
            siyasi ve kültürel bir güçtür.
        </p>

        <h4>Roma Cumhuriyeti</h4>
        <p>
            Roma Cumhuriyeti'nde senato, magistralar
            ve halk meclisleri siyasi sistemin
            temel kurumları arasındaydı. Siyasi
            yetki ve yurttaşlık hakları zaman
            içinde değişim göstermiştir.
        </p>

        <h4>Roma İmparatorluğu</h4>
        <p>
            Augustus'un iktidarıyla imparatorluk
            düzeni belirginleşmiştir. Roma; yollar,
            su kemerleri, kent planlaması, hukuk
            ve askerî örgütlenme alanlarında
            geniş bir miras bırakmıştır.
        </p>

        <h4>Roma Mimarisi</h4>
        <ul>
            <li>Kemer ve tonoz sistemleri.</li>
            <li>Beton kullanımının geliştirilmesi.</li>
            <li>Amfitiyatrolar ve hamam kompleksleri.</li>
            <li>Forumlar ve bazilikalar.</li>
            <li>Su kemerleri ve yollar.</li>
        </ul>

        <h3>7. Anadolu Medeniyetleri</h3>

        <p>
            Anadolu, coğrafi konumu nedeniyle tarih
            boyunca farklı kültürlerin, ticaret
            ağlarının ve siyasi güçlerin kesiştiği
            bir bölge olmuştur.
        </p>

        <h4>Hititler</h4>
        <p>
            Orta Anadolu merkezli Hitit devleti,
            diplomasi, hukuk, arşivcilik ve
            siyasi örgütlenmesiyle tanınır.
            Hattuşa önemli başkentlerinden biridir.
            Mısır ile yapılan Kadeş Antlaşması,
            eski Yakın Doğu diplomasisi açısından
            önemli bir belgedir.
        </p>

        <h4>Frigler</h4>
        <p>
            Orta Anadolu'da etkili olan Frigler,
            kaya anıtları, tümülüsleri, metal
            işçiliği ve Midas geleneğiyle tanınır.
        </p>

        <h4>Lidyalılar</h4>
        <p>
            Batı Anadolu'da gelişen Lidya devleti,
            sikke kullanımı ve ticari faaliyetleriyle
            bilinir. Sardes önemli merkezlerindendir.
        </p>

        <h4>Urartular</h4>
        <p>
            Doğu Anadolu merkezli Urartu devleti,
            kale mimarisi, sulama sistemleri,
            madencilik ve taş işçiliğiyle öne çıkar.
        </p>

        <h4>İyonlar</h4>
        <p>
            Batı Anadolu kıyılarında gelişen İyon
            kentleri, deniz ticareti, mimari ve
            felsefi düşünce tarihi açısından
            önemli merkezler oluşturmuştur.
        </p>

        <h3>8. Türk ve İslam Medeniyetleri</h3>

        <h4>Göktürkler</h4>
        <p>
            Göktürk Kağanlığı, Türk siyasi tarihi
            açısından önemli bir devlet yapısıdır.
            Orhun Yazıtları, dönemin siyasi
            düşüncesini, yönetim anlayışını ve
            toplumsal ilişkilerini anlamak için
            temel kaynaklar arasındadır.
        </p>

        <h4>Karahanlılar</h4>
        <p>
            Karahanlılar, Türk-İslam tarihinin
            önemli devletlerinden biridir.
            Türkçe yazılı eserlerin gelişimi
            açısından da önemli bir dönemi temsil eder.
        </p>

        <h4>Büyük Selçuklular</h4>
        <p>
            Büyük Selçuklu Devleti, geniş coğrafyada
            siyasi ve idari bir yapı kurmuştur.
            Medreseler, kervansaraylar, camiler
            ve şehir kurumları dönemin kültürel
            hayatında önemli yer tutmuştur.
        </p>

        <h4>Anadolu Selçukluları</h4>
        <p>
            Anadolu Selçukluları döneminde ticaret
            yolları, kervansaraylar, medreseler,
            camiler, darüşşifalar ve şehir mimarisi
            gelişmiştir. Konya, devletin önemli
            siyasi ve kültürel merkezlerinden biri
            olmuştur.
        </p>

        <h4>Osmanlı İmparatorluğu</h4>
        <p>
            Osmanlı Devleti, farklı dönemlerde
            Balkanlar, Anadolu, Orta Doğu ve
            Kuzey Afrika'da etkili olmuş çok
            kültürlü bir imparatorluktu.
            Yönetim, hukuk, vakıf sistemi,
            ticaret, mimari ve sanat alanlarında
            kapsamlı kurumlar geliştirmiştir.
        </p>

        <h4>İslam Bilim ve Kültür Tarihi</h4>
        <p>
            Orta Çağ İslam dünyasında matematik,
            astronomi, tıp, coğrafya, felsefe ve
            optik alanlarında önemli çalışmalar
            yapılmıştır.
        </p>

        <ul>
            <li>El-Harezmi – Matematik ve cebir.</li>
            <li>İbn Sina – Tıp ve felsefe.</li>
            <li>İbnü'l-Heysem – Optik ve deneysel araştırma.</li>
            <li>El-Bîrûnî – Astronomi, matematik ve coğrafya.</li>
            <li>El-Cezerî – Mekanik ve otomatik düzenekler.</li>
        </ul>

        <h3>9. Avrupa Medeniyeti ve Dönüşümler</h3>

        <h4>Orta Çağ Avrupa'sı</h4>
        <p>
            Orta Çağ Avrupa'sında feodal ilişkiler,
            krallıklar, şehirler, kilise kurumları
            ve manastır kültürü farklı bölgelerde
            değişen biçimlerde gelişmiştir.
        </p>

        <h4>Rönesans</h4>
        <p>
            Rönesans, özellikle İtalya'da başlayan
            ve Avrupa'nın farklı bölgelerine yayılan
            kültürel ve düşünsel dönüşüm sürecidir.
            Antik kaynaklara ilgi, sanat üretimi
            ve bilimsel gözlem bu dönemin önemli
            özelliklerindendir.
        </p>

        <h4>Reform</h4>
        <p>
            16. yüzyılda Avrupa'da Hristiyanlık
            içindeki dini ve kurumsal dönüşümler
            sonucunda Protestan gelenekler ortaya
            çıkmış ve Avrupa'nın siyasi yapısı
            etkilenmiştir.
        </p>

        <h4>Sanayi Devrimi</h4>
        <p>
            18. yüzyılın ikinci yarısında Britanya'da
            belirginleşen sanayileşme süreci,
            üretim biçimlerini, kentleşmeyi,
            ulaşımı, iş gücünü ve toplumsal
            ilişkileri değiştirmiştir.
        </p>

        <h3>10. Medeniyetlerin Karşılaştırmalı İncelenmesi</h3>

        <p>
            Farklı uygarlıkları karşılaştırırken
            benzerlikleri ve farklılıkları tek
            bir ölçüte indirgememek gerekir.
            Coğrafya, kaynaklar, siyasi kurumlar,
            toplumsal yapı ve tarihsel koşullar
            birlikte değerlendirilmelidir.
        </p>

        <ul>
            <li><strong>Yönetim:</strong> Krallık, imparatorluk, cumhuriyet, şehir devleti ve diğer siyasi yapılar.</li>
            <li><strong>Ekonomi:</strong> Tarım, hayvancılık, zanaat, ticaret ve vergi sistemleri.</li>
            <li><strong>Din ve inanç:</strong> İnanç sistemleri, ritüeller, kutsal mekânlar ve dini kurumlar.</li>
            <li><strong>Bilim:</strong> Matematik, tıp, astronomi, mühendislik ve eğitim.</li>
            <li><strong>Mimari:</strong> Kent planlaması, anıtsal yapılar, konutlar ve altyapı.</li>
            <li><strong>Sanat:</strong> Resim, heykel, seramik, müzik ve süsleme gelenekleri.</li>
            <li><strong>Toplum:</strong> Aile yapısı, sınıflar, yurttaşlık ve toplumsal roller.</li>
        </ul>

        <h3>11. Arkeoloji ve Maddi Kültür</h3>

        <p>
            Arkeoloji, geçmiş toplumları geride
            bıraktıkları maddi kalıntılar aracılığıyla
            araştırır. Yerleşimler, mezarlar,
            seramikler, aletler, sikkeler,
            mimari kalıntılar ve organik buluntular
            temel araştırma malzemeleridir.
        </p>

        <h4>Yüzey Araştırması</h4>
        <p>
            Arkeolojik alanlarda yüzeyde görülebilen
            buluntular sistematik olarak kaydedilir.
            Yerleşim dağılımı ve kültürel peyzaj
            hakkında bilgi elde edilebilir.
        </p>

        <h4>Arkeolojik Kazı</h4>
        <p>
            Kazı, arkeolojik tabakaların ve
            buluntuların kontrollü biçimde
            ortaya çıkarılmasıdır. Her buluntunun
            konumu, derinliği ve ilişkili olduğu
            tabakalar belgelenmelidir.
        </p>

        <h4>Stratigrafi</h4>
        <p>
            Tabakaların oluşum sırasını ve
            birbirleriyle ilişkilerini inceleyen
            yöntemdir. Tabakalanma bozulmuşsa
            bu durum ayrıca değerlendirilmelidir.
        </p>

        <h4>Arkeometri</h4>
        <p>
            Arkeolojik malzemelerin bilimsel
            analizinde fizik, kimya, biyoloji
            ve malzeme biliminden yararlanılır.
            Seramik analizleri, izotop çalışmaları
            ve tarihleme yöntemleri bu alana örnektir.
        </p>

        <h3>12. Örnek Medeniyet İncelemesi: Anadolu Selçukluları</h3>

        <p><strong>Coğrafya:</strong> Anadolu</p>
        <p><strong>Önemli merkez:</strong> Konya</p>
        <p><strong>Yönetim:</strong> Sultan merkezli hanedan devleti</p>
        <p><strong>Ekonomi:</strong> Tarım, zanaat ve uluslararası ticaret</p>
        <p><strong>Mimari:</strong> Medrese, cami, türbe, kervansaray ve darüşşifa</p>

        <p>
            Anadolu Selçukluları döneminde ticaret
            yollarının güvenliği ve konaklama
            altyapısı önem kazanmıştır. Kervansaraylar,
            tüccarların ve yolcuların ihtiyaçlarını
            karşılayan kurumlar olarak işlev görmüştür.
        </p>

        <p>
            Taş işçiliği, geometrik süsleme,
            mukarnas, çini ve ahşap işçiliği
            dönemin sanat ve mimari üretiminde
            öne çıkan unsurlardır.
        </p>

        <p>
            Konya'daki Alaeddin Camii, Karatay
            Medresesi ve İnce Minareli Medrese,
            Anadolu Selçuklu mimarisinin
            incelenmesinde önemli örneklerdir.
        </p>

        <h3>13. Akademik Kaynaklar ve İleri Okuma</h3>

        <ul>
            <li>UNESCO World Heritage Centre – Kültürel ve doğal miras.</li>
            <li>British Museum – Eski uygarlık koleksiyonları.</li>
            <li>Metropolitan Museum of Art – Heilbrunn Timeline of Art History.</li>
            <li>Oriental Institute, University of Chicago – Eski Yakın Doğu araştırmaları.</li>
            <li>Encyclopaedia Britannica – Dünya tarihi ve uygarlıklar.</li>
            <li>Marc Van De Mieroop – A History of the Ancient Near East.</li>
            <li>Peter N. Stearns – World History: The Basics.</li>
        </ul>

        <p>
            <strong>Laboratuvar notu:</strong>
            Medeniyetler birbirinden tamamen bağımsız
            ve değişmez yapılar değildir. Ticaret,
            göç, savaş, diplomasi, din ve kültürel
            etkileşim yoluyla sürekli dönüşmüşlerdir.
            Uygarlıklar karşılaştırılırken anakronizmden
            ve tek yönlü gelişme varsayımlarından
            kaçınılmalıdır.
        </p>
    `
   
    }
};

/* ==================================================
   02 — ARAŞTIRMA ARŞİVİ
================================================== */


const arsivVeritabani = {

    renaissance: {
        kategori: "TARİH · 14.–16. YÜZYIL",
        baslik: "Rönesans Dönemi",

        icerik: `
            <h3>Tarihsel Arka Plan</h3>

            <p>
                Rönesans, Avrupa'da gelişen geniş
                kapsamlı kültürel, sanatsal ve düşünsel
                bir hareketti. İlk olarak İtalya'da
                belirginleşmiş ve daha sonra Avrupa'nın
                farklı bölgelerine yayılmıştır.
            </p>

            <h3>Temel Özellikleri</h3>

            <ul>
                <li>Antik Çağ kültürüne yeniden ilgi.</li>
                <li>Sanatsal tekniklerde gelişmeler.</li>
                <li>Hümanist düşüncenin yaygınlaşması.</li>
                <li>Bilimsel araştırmalarda ilerlemeler.</li>
                <li>Eğitim ve kültür alanında dönüşümler.</li>
            </ul>

            <h3>Araştırma Sorusu</h3>

            <p>
                Klasik dönem metinlerinin yeniden
                incelenmesi Avrupa düşünce dünyasını
                nasıl etkilemiştir?
            </p>
        `,

        kaynaklar: [
            {
                ad: "Metropolitan Sanat Müzesi",
                adres: "https://www.metmuseum.org/toah/"
            }
        ]
    },


    baroque: {
        kategori: "SANAT · 17. YÜZYIL",
        baslik: "Barok Sanatı",

        icerik: `
            <h3>Sanatsal Özellikler</h3>

            <p>
                Barok sanatı, 16. yüzyılın sonlarında
                gelişmeye başlamış ve 17. yüzyılda
                Avrupa'nın farklı bölgelerinde etkili
                olmuştur.
            </p>

            <h3>Temel Özellikleri</h3>

            <ul>
                <li>Dramatik kompozisyonlar.</li>
                <li>Hareket ve dinamizm.</li>
                <li>Işık ve gölge karşıtlığı.</li>
                <li>Güçlü duygusal anlatım.</li>
                <li>Gösterişli mimari ve süsleme.</li>
            </ul>

            <h3>Eser Analizi</h3>

            <p>
                Barok eserler; kompozisyon, ışık,
                malzeme, konu ve tarihsel bağlam
                açısından incelenebilir.
            </p>
        `,

        kaynaklar: [
            {
                ad: "Metropolitan Sanat Müzesi",
                adres: "https://www.metmuseum.org/toah/"
            }
        ]
    },


    romanticism: {
        kategori: "EDEBİYAT · 18.–19. YÜZYIL",
        baslik: "Romantizm Akımı",

        icerik: `
            <h3>Edebî ve Düşünsel Arka Plan</h3>

            <p>
                Romantizm, 18. yüzyılın sonlarında
                Avrupa'da gelişen düşünsel ve sanatsal
                bir akımdır.
            </p>

            <h3>Başlıca Temaları</h3>

            <ul>
                <li>Hayal gücü ve duygu.</li>
                <li>Doğa ve bireysel deneyim.</li>
                <li>Özgürlük ve bireysellik.</li>
                <li>Yüce kavramı.</li>
                <li>Tarihsel ve ulusal kimlik.</li>
            </ul>

            <h3>Araştırma Sorusu</h3>

            <p>
                Romantik dönem yazarları insanın
                doğayla ilişkisini hangi edebî
                yöntemlerle anlatmıştır?
            </p>
        `
    },


    memory: {
        kategori: "PSİKOLOJİ · BİLİŞSEL SÜREÇLER",
        baslik: "İnsan Belleği",

        icerik: `
            <h3>Bellek Nedir?</h3>

            <p>
                Bellek, bilginin kodlanması,
                saklanması ve gerektiğinde
                geri çağrılmasıyla ilişkili
                bilişsel süreçleri ifade eder.
            </p>

            <h3>Önemli Araştırma Alanları</h3>

            <ul>
                <li>Çalışma belleği.</li>
                <li>Uzun süreli bellek.</li>
                <li>Hatırlama ve tanıma.</li>
                <li>Unutma süreçleri.</li>
                <li>Belleğin yeniden yapılandırılması.</li>
            </ul>

            <h3>Araştırma İlkesi</h3>

            <p>
                Bellek, yaşantıların kusursuz bir
                kaydı değildir. Araştırmalar dikkat,
                bağlam ve diğer bilişsel süreçlerin
                hatırlama üzerindeki etkilerini inceler.
            </p>
        `
    },


    heliocentric: {
        kategori: "BİLİM · ASTRONOMİ",
        baslik: "Güneş Merkezli Evren Modeli",

        icerik: `
            <h3>Tarihsel Gelişim</h3>

            <p>
                Güneş merkezli model, Güneş'i
                gezegen sisteminin merkezine yakın
                bir konumda ele alır ve Dünya'nın
                da diğer gezegenler gibi Güneş
                çevresinde dolandığını açıklar.
            </p>

            <h3>Önemli Bilim İnsanları</h3>

            <ul>
                <li>Nicolaus Copernicus.</li>
                <li>Galileo Galilei.</li>
                <li>Johannes Kepler.</li>
                <li>Isaac Newton.</li>
            </ul>

            <h3>Bilimsel Gelişim</h3>

            <p>
                Modern astronominin gelişiminde
                matematiksel modeller, gökbilim
                gözlemleri ve kütle çekim kuramı
                önemli rol oynamıştır.
            </p>

            <p>
                Modern bilimsel açıklamada gezegenler,
                Güneş Sistemi'nin kütle merkezi çevresinde
                hareket eder. Bu merkez çoğunlukla
                Güneş'in yakınındadır.
            </p>
        `,

        kaynaklar: [
            {
                ad: "NASA Güneş Sistemi Araştırmaları",
                adres: "https://science.nasa.gov/solar-system/"
            }
        ]
    },


    archaeology: {
        kategori: "TARİH · ARKEOLOJİ",
        baslik: "Arkeolojik Araştırma Yöntemleri",

        icerik: `
            <h3>Arkeolojik İnceleme</h3>

            <p>
                Arkeoloji, geçmiş insan topluluklarını
                maddi kalıntılar ve bu kalıntıların
                bulundukları bağlamlar üzerinden inceler.
            </p>

            <h3>Temel Araştırma Yöntemleri</h3>

            <ul>
                <li>Yüzey araştırması.</li>
                <li>Tabakalı kazı yöntemleri.</li>
                <li>Buluntu kayıt ve belgeleme.</li>
                <li>Fotoğrafik belgeleme.</li>
                <li>Bilimsel tarihlendirme teknikleri.</li>
                <li>Çevresel arkeoloji.</li>
            </ul>

            <h3>Stratigrafi</h3>

            <p>
                Stratigrafi, arkeolojik tabakalar
                ve birikimler arasındaki ilişkileri
                inceler. Bu ilişkiler geçmişte
                meydana gelen olayların göreli
                sıralamasını oluşturmaya yardımcı olur.
            </p>
        `,

        kaynaklar: [
            {
                ad: "Metropolitan Sanat Müzesi",
                adres: "https://www.metmuseum.org/toah/"
            }
        ]
    }

};


/* ==================================================
   03 — ARAŞTIRMA PENCERESİ
================================================== */

const modalOverlay = document.getElementById("modalOverlay");

const modalTitle = document.getElementById("modalTitle");

const modalCategory = document.getElementById("modalCategory");

const modalContent = document.getElementById("modalContent");


function arastirmaPenceresiAc(kategori, baslik, icerik, kaynaklar = []) {

    modalCategory.textContent = kategori;

    modalTitle.textContent = baslik;

    modalContent.innerHTML = icerik;

    if (kaynaklar.length > 0) {

        const kaynakBolumu = document.createElement("div");

        const kaynakBasligi = document.createElement("h3");

        kaynakBasligi.textContent = "Araştırma Kaynakları";

        kaynakBolumu.appendChild(kaynakBasligi);

        kaynaklar.forEach(kaynak => {

            const baglanti = document.createElement("a");

            baglanti.href = kaynak.adres;

            baglanti.textContent = kaynak.ad;

            baglanti.target = "_blank";

            baglanti.rel = "noopener noreferrer";

            baglanti.style.display = "block";

            baglanti.style.margin = "10px 0";

            kaynakBolumu.appendChild(baglanti);

        });

        modalContent.appendChild(kaynakBolumu);

    }

    modalOverlay.classList.add("show");

    modalOverlay.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    document.getElementById("modalClose").focus();

}


function arastirmaPenceresiKapat() {

    modalOverlay.classList.remove("show");

    modalOverlay.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


document.getElementById("modalClose")
    .addEventListener("click", arastirmaPenceresiKapat);


document.getElementById("modalDone")
    .addEventListener("click", arastirmaPenceresiKapat);


modalOverlay.addEventListener("click", function(event) {

    if (event.target === modalOverlay) {

        arastirmaPenceresiKapat();

    }

});


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        arastirmaPenceresiKapat();

    }

});


/* ==================================================
   04 — LABORATUVAR AÇMA SİSTEMİ
================================================== */

document.querySelectorAll("[data-lab]").forEach(button => {

    button.addEventListener("click", function() {

        const laboratuvarAdi = this.dataset.lab;

        const laboratuvar = arastirmaVeritabani[laboratuvarAdi];

        if (!laboratuvar) return;

        arastirmaPenceresiAc(
            laboratuvar.kategori,
            laboratuvar.baslik,
            laboratuvar.icerik
        );

    });

});


/* ==================================================
   05 — ARAŞTIRMA ARŞİVİ AÇMA SİSTEMİ
================================================== */

document.querySelectorAll(".archive-detail").forEach(button => {

    button.addEventListener("click", function() {

        const konu = this.dataset.topic;

        const arastirma = arsivVeritabani[konu];

        if (!arastirma) return;

        arastirmaPenceresiAc(
            arastirma.kategori,
            arastirma.baslik,
            arastirma.icerik,
            arastirma.kaynaklar || []
        );

    });

});


/* ==================================================
   06 — ARAMA SİSTEMİ
================================================== */

const aramaKutusu = document.getElementById("searchInput");

const aramaButonu = document.getElementById("searchButton");

const arsivKartlari = document.querySelectorAll(".archive-card");

const sonucYok = document.getElementById("noResults");


function arsivdeAra() {

    const sorgu = aramaKutusu.value
        .trim()
        .toLocaleLowerCase("tr-TR");

    let gorunenSayisi = 0;

    arsivKartlari.forEach(kart => {

        const baslik = kart.querySelector("h3")
            .textContent.toLocaleLowerCase("tr-TR");

        const aciklama = kart.querySelector("p")
            .textContent.toLocaleLowerCase("tr-TR");

        const aramaTerimleri = (kart.dataset.search || "")
            .toLocaleLowerCase("tr-TR");

        const kategori = (kart.dataset.category || "")
            .toLocaleLowerCase("tr-TR");

        const butunMetin =
            baslik + " " +
            aciklama + " " +
            aramaTerimleri + " " +
            kategori;

        const eslesme = butunMetin.includes(sorgu);

        kart.style.display = eslesme ? "" : "none";

        if (eslesme) gorunenSayisi++;

    });

    sonucYok.classList.toggle(
        "hidden",
        gorunenSayisi !== 0
    );

}


aramaButonu.addEventListener("click", arsivdeAra);

aramaKutusu.addEventListener("input", arsivdeAra);

aramaKutusu.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        arsivdeAra();

    }

});


/* ==================================================
   07 — KATEGORİ FİLTRELEME SİSTEMİ
================================================== */

const filtreButonlari = document.querySelectorAll(".filter-button");


filtreButonlari.forEach(button => {

    button.addEventListener("click", function() {

        filtreButonlari.forEach(buton => {

            buton.classList.remove("active");

        });

        this.classList.add("active");

        const secilenKategori = this.dataset.filter;

        let gorunenSayisi = 0;

        arsivKartlari.forEach(kart => {

            const kategori = kart.dataset.category;

            const eslesme =
                secilenKategori === "all" ||
                kategori === secilenKategori;

            kart.style.display = eslesme ? "" : "none";

            if (eslesme) gorunenSayisi++;

        });

        sonucYok.classList.toggle(
            "hidden",
            gorunenSayisi !== 0
        );

        aramaKutusu.value = "";

    });

});


/* ==================================================
   08 — MEDENİYET SİMÜLATÖRÜ
================================================== */

const degiskenler = {

    education: document.getElementById("education"),

    trade: document.getElementById("trade"),

    culture: document.getElementById("culture"),

    technology: document.getElementById("technology"),

    population: document.getElementById("population")

};


const ciktiAlanlari = {

    education: document.getElementById("educationValue"),

    trade: document.getElementById("tradeValue"),

    culture: document.getElementById("cultureValue"),

    technology: document.getElementById("technologyValue"),

    population: document.getElementById("populationValue")

};


const agirliklar = {

    education: 0.25,

    trade: 0.20,

    culture: 0.20,

    technology: 0.20,

    population: 0.15

};


const puanAlani = document.getElementById("score");

const ilerlemeCubugu = document.getElementById("progressFill");

const sonucMesaji = document.getElementById("simulationMessage");


function degiskenDegerleriniAl() {

    return {

        education: Number(degiskenler.education.value),

        trade: Number(degiskenler.trade.value),

        culture: Number(degiskenler.culture.value),

        technology: Number(degiskenler.technology.value),

        population: Number(degiskenler.population.value)

    };

}


function gelisimPuaniHesapla(degerler) {

    const puan =

        degerler.education * agirliklar.education +

        degerler.trade * agirliklar.trade +

        degerler.culture * agirliklar.culture +

        degerler.technology * agirliklar.technology +

        degerler.population * agirliklar.population;

    return Math.round(puan);

}


function gelisimAciklamasi(puan) {

    if (puan >= 80) {

        return "Model, yüksek bir gelişim endeksine işaret ediyor.";

    }

    if (puan >= 60) {

        return "Model, görece yüksek bir gelişim düzeyine işaret ediyor.";

    }

    if (puan >= 40) {

        return "Model, orta düzeyde bir gelişim endeksine işaret ediyor.";

    }

    if (puan >= 20) {

        return "Model, düşük bir gelişim endeksine işaret ediyor.";

    }

    return "Model, çok düşük bir gelişim endeksine işaret ediyor.";

}


function degiskenCiktilariniGuncelle() {

    Object.keys(degiskenler).forEach(anahtar => {

        ciktiAlanlari[anahtar].textContent =
            degiskenler[anahtar].value;

    });

}



function simulasyonuCalistir() {

    const degerler = degiskenDegerleriniAl();

    const puan = gelisimPuaniHesapla(degerler);

    puanAlani.textContent = puan;

    ilerlemeCubugu.style.width = puan + "%";

    sonucMesaji.textContent = gelisimAciklamasi(puan);

    simulasyonRaporuOlustur(degerler, puan);

}

function simulasyonRaporuOlustur(degerler, puan) {

    const alanlar = {
        education: "Eğitim",
        trade: "Ticaret",
        culture: "Kültür",
        technology: "Teknoloji",
        population: "Nüfus"
    };

    const siraliAlanlar = Object.entries(degerler)
        .sort((a, b) => b[1] - a[1]);

    const enGuclu = siraliAlanlar[0];
    const enZayif = siraliAlanlar[siraliAlanlar.length - 1];

    let seviye = "";

    if (puan >= 80) {
        seviye = "Çok yüksek gelişim";
    } else if (puan >= 60) {
        seviye = "Yüksek gelişim";
    } else if (puan >= 40) {
        seviye = "Orta düzey gelişim";
    } else if (puan >= 20) {
        seviye = "Düşük gelişim";
    } else {
        seviye = "Çok düşük gelişim";
    }

    const rapor = `
        <div class="simulation-report" id="simulationReport">

            <h3>Medeniyet Gelişim Raporu</h3>

            <p>
                <strong>Genel gelişim seviyesi:</strong>
                ${seviye}
            </p>

            <p>
                <strong>Toplam gelişim puanı:</strong>
                ${puan}/100
            </p>

            <h4>Alanların Ayrıntılı Analizi</h4>

            ${Object.entries(degerler).map(([anahtar, deger]) => `
                <div class="report-item">
                    <div class="report-item-heading">
                        <strong>${alanlar[anahtar]}</strong>
                        <span>${deger}/100</span>
                    </div>

                    <div class="report-bar">
                        <div style="width: ${deger}%"></div>
                    </div>
                </div>
            `).join("")}

            <h4>Güçlü Alan</h4>

            <p>
                ${alanlar[enGuclu[0]]}
                alanı ${enGuclu[1]}/100 puanla
                simülasyonun en yüksek değerine sahiptir.
            </p>

            <h4>Geliştirilmesi Gereken Alan</h4>

            <p>
                ${alanlar[enZayif[0]]}
                alanı ${enZayif[1]}/100 puanla
                en düşük değere sahiptir.
            </p>

            <h4>Bilimsel Model Notu</h4>

            <p>
                Bu rapor, belirlenen ağırlıklarla hesaplanan
                varsayımsal bir gelişim modelinin sonucudur.
                Gerçek tarihsel uygarlıkların gelişmişliğini
                ölçen bilimsel bir ölçek değildir.
            </p>

        </div>
    `;

    let raporAlani = document.getElementById("simulationReport");

    if (!raporAlani) {

        sonucMesaji.insertAdjacentHTML("afterend", rapor);

    } else {

        raporAlani.outerHTML = rapor;

    }

}



Object.keys(degiskenler).forEach(anahtar => {

    degiskenler[anahtar].addEventListener("input", function() {

        degiskenCiktilariniGuncelle();

        simulasyonuCalistir();

    });

});


document.getElementById("runSimulation")
    .addEventListener("click", function() {

        simulasyonuCalistir();

        this.textContent = "Simülasyon Güncellendi ✓";

        setTimeout(() => {

            this.textContent = "Simülasyonu Başlat ↗";

        }, 1500);

    });


document.getElementById("resetSimulation")
    .addEventListener("click", function() {

        const varsayilanDegerler = {

            education: 60,

            trade: 50,

            culture: 70,

            technology: 45,

            population: 65

        };

        Object.keys(varsayilanDegerler).forEach(anahtar => {

            degiskenler[anahtar].value =
                varsayilanDegerler[anahtar];

        });

        degiskenCiktilariniGuncelle();

        simulasyonuCalistir();

        document.getElementById("runSimulation")
            .textContent = "Simülasyonu Başlat ↗";

    });


/* ==================================================
   09 — MOBİL MENÜ
================================================== */

const menuButonu = document.getElementById("menuButton");

const gezinmeAlani = document.querySelector(".navigation");


menuButonu.addEventListener("click", function() {

    const acikMi = gezinmeAlani.classList.toggle("open");

    menuButonu.setAttribute(
        "aria-expanded",
        String(acikMi)
    );

    menuButonu.textContent = acikMi ? "×" : "☰";

});


document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function() {

        gezinmeAlani.classList.remove("open");

        menuButonu.textContent = "☰";

        menuButonu.setAttribute("aria-expanded", "false");

    });

});


/* ==================================================
   10 — AKTİF MENÜ TAKİBİ
================================================== */

const gezinmeBaglantilari = document.querySelectorAll(".nav-link");

const sayfaBolumleri = document.querySelectorAll("main section[id]");


function aktifMenuyuGuncelle() {

    let aktifBolum = "home";

    sayfaBolumleri.forEach(bolum => {

        const bolumUst = bolum.offsetTop - 150;

        if (window.scrollY >= bolumUst) {

            aktifBolum = bolum.id;

        }

    });

    gezinmeBaglantilari.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + aktifBolum
        );

    });

}


window.addEventListener(
    "scroll",
    aktifMenuyuGuncelle,
    { passive: true }
);


/* ==================================================
   11 — UYGULAMA BAŞLATMA
================================================== */

function atheneBaslat() {

    degiskenCiktilariniGuncelle();

    simulasyonuCalistir();

    aktifMenuyuGuncelle();

    console.log(
        "ATHENÉ araştırma platformu başarıyla başlatıldı."
    );

    console.log(
        "Tarih | Sanat | Edebiyat | Psikoloji | Bilim | Medeniyet Simülatörü"
    );

}


atheneBaslat();

/* ==========================================
   ATHENÉ — LABORATUVAR SİSTEMİ DÜZELTMESİ
   ========================================== */

(function atheneLaboratuvarSistemi() {

    function laboratuvarlariBaslat() {

        // Araştırma veritabanı kontrolü
        if (typeof arastirmaVeritabani === "undefined") {
            console.error("ATHENÉ: Araştırma veritabanı bulunamadı.");
            return;
        }

        // Modal elemanlarını bul
        const modal = document.getElementById("modalOverlay");
        const modalBaslik = document.getElementById("modalTitle");
        const modalKategori = document.getElementById("modalCategory");
        const modalIcerik = document.getElementById("modalContent");
        const kapatButonu = document.getElementById("modalClose");
        const tamamButonu = document.getElementById("modalDone");

        if (
            !modal ||
            !modalBaslik ||
            !modalKategori ||
            !modalIcerik
        ) {
            console.error("ATHENÉ: Araştırma penceresinin HTML elemanları eksik.");
            return;
        }

        // Araştırma penceresini aç
        function pencereyiAc(laboratuvarAdi) {

            const laboratuvar = arastirmaVeritabani[laboratuvarAdi];

            if (!laboratuvar) {
                console.error(
                    "ATHENÉ: Laboratuvar içeriği bulunamadı:",
                    laboratuvarAdi
                );
                return;
            }

            modalKategori.textContent =
                laboratuvar.kategori || "ATHENÉ ARAŞTIRMA";

            modalBaslik.textContent =
                laboratuvar.baslik || "Araştırma";

            modalIcerik.innerHTML =
                laboratuvar.icerik || "Bu laboratuvar için içerik henüz eklenmemiş.";

            // Önceki kaynak listesini temizle
            const eskiKaynak = modalIcerik.querySelector(".athene-kaynaklar");

            if (eskiKaynak) {
                eskiKaynak.remove();
            }

            // Kaynakları göster
            if (
                Array.isArray(laboratuvar.kaynaklar) &&
                laboratuvar.kaynaklar.length > 0
            ) {

                const kaynakBolumu = document.createElement("section");
                kaynakBolumu.className = "athene-kaynaklar";

                const kaynakBasligi = document.createElement("h3");
                kaynakBasligi.textContent = "Araştırma Kaynakları";

                kaynakBolumu.appendChild(kaynakBasligi);

                laboratuvar.kaynaklar.forEach(kaynak => {

                    if (!kaynak.ad || !kaynak.adres) return;

                    const baglanti = document.createElement("a");

                    baglanti.href = kaynak.adres;
                    baglanti.textContent = kaynak.ad;
                    baglanti.target = "_blank";
                    baglanti.rel = "noopener noreferrer";

                    kaynakBolumu.appendChild(baglanti);

                });

                modalIcerik.appendChild(kaynakBolumu);
            }

            // Pencereyi görünür yap
            modal.classList.add("show");
            modal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";

            if (kapatButonu) {
                kapatButonu.focus();
            }
        }

        // Araştırma penceresini kapat
        function pencereyiKapat() {

            modal.classList.remove("show");
            modal.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";

        }

        // Kartlara tıklama olayları
        document.querySelectorAll("[data-lab]").forEach(buton => {

            // Aynı olayın tekrar eklenmesini önle
            if (buton.dataset.atheneLabReady === "true") return;

            buton.dataset.atheneLabReady = "true";

            buton.addEventListener("click", function (event) {

                const laboratuvarAdi = this.dataset.lab;

                // Medeniyet simülasyonu ayrı bir modüldür
                if (laboratuvarAdi === "civilization") return;

                event.preventDefault();

                pencereyiAc(laboratuvarAdi);

            });

        });

        // Kapatma düğmeleri
        if (kapatButonu && !kapatButonu.dataset.atheneReady) {

            kapatButonu.dataset.atheneReady = "true";

            kapatButonu.addEventListener("click", pencereyiKapat);

        }

        if (tamamButonu && !tamamButonu.dataset.atheneReady) {

            tamamButonu.dataset.atheneReady = "true";

            tamamButonu.addEventListener("click", pencereyiKapat);

        }

        // Pencerenin dışına tıklayınca kapat
        if (!modal.dataset.atheneReady) {

            modal.dataset.atheneReady = "true";

            modal.addEventListener("click", function (event) {

                if (event.target === modal) {
                    pencereyiKapat();
                }

            });

        }

        // ESC tuşuyla kapat
        if (!document.body.dataset.atheneEscapeReady) {

            document.body.dataset.atheneEscapeReady = "true";

            document.addEventListener("keydown", function (event) {

                if (
                    event.key === "Escape" &&
                    modal.classList.contains("show")
                ) {
                    pencereyiKapat();
                }

            });

        }

        console.log("ATHENÉ: Laboratuvar sistemi hazır.");

    }

    // Sayfa yüklenince başlat
    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            laboratuvarlariBaslat,
            { once: true }
        );

    } else {

        laboratuvarlariBaslat();

    }

})();
