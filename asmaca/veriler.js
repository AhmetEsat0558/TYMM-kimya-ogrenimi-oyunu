// Kelimeleri BÜYÜK harfle yazın (Q, W, X, rakam ve tire yok).
const TEMALAR = [
  {
    "ad": "Etkileşim",
    "bolumler": [
      {
        "no": "1.1",
        "ad": "Kimya Hayattır",
        "oyunlar": [
          {
            "ad": "Günlük Hayatta Kimya",
            "arkaplan": "t1-b1-o1.svg",
            "kelimeler": {
              "SABUN": "Yağların bazlarla tepkimesinden elde edilen temizlik maddesi.",
              "DETERJAN": "Sert sularda da köpürebilen yapay temizlik maddesi.",
              "ŞAMPUAN": "Saç temizliğinde kullanılan sıvı ürün.",
              "DİŞ MACUNU": "Fırçayla kullanılan, içinde çoğu zaman florür bulunan ürün.",
              "ÇAMAŞIR SUYU": "Sodyum hipoklorit içeren ağartıcı ve dezenfektan.",
              "SOFRA TUZU": "Yemeklere eklenen, büyük kısmı sodyum klorür olan madde.",
              "SİRKE": "Yapısında asetik asit bulunan mutfak sıvısı.",
              "KARBONAT": "Hamur kabartmada kullanılan beyaz toz.",
              "İLAÇ": "Hastalıkları önlemek veya tedavi etmek için kullanılan ürün.",
              "GÜBRE": "Toprağa bitkilerin ihtiyaç duyduğu besin elementlerini kazandırır.",
              "KOZMETİK": "Cilt ve saç bakımında, güzelleşme amacıyla kullanılan ürün grubu.",
              "DEZENFEKTAN": "Yüzeylerdeki mikropları yok etmek için kullanılır."
            }
          },
          {
            "ad": "Kimyanın Alt Disiplinleri",
            "arkaplan": "t1-b1-o3.svg",
            "kelimeler": {
              "ANALİTİK KİMYA": "Bir örnekte hangi maddeden ne kadar bulunduğunu inceleyen dal.",
              "ORGANİK KİMYA": "Karbon temelli bileşiklerin çoğunu inceleyen dal.",
              "ANORGANİK KİMYA": "Metaller, mineraller gibi genellikle karbon temelli olmayan maddeleri inceleyen dal.",
              "BİYOKİMYA": "Canlılardaki protein, yağ ve karbonhidrat gibi molekülleri ve tepkimeleri inceleyen dal.",
              "FİZİKOKİMYA": "Maddedeki olayları enerji, hız ve fizik yasalarıyla açıklayan dal.",
              "POLİMER KİMYASI": "Plastik gibi çok büyük zincir moleküllerle ilgilenen dal.",
              "ENDÜSTRİYEL KİMYA": "Laboratuvardaki üretimin fabrika ölçeğine taşınmasıyla ilgilenen dal.",
              "ANALİZ": "Bir örneğin bileşimini belirlemek için yapılan inceleme.",
              "SENTEZ": "Basit maddelerden yeni ve daha karmaşık maddeler elde etme.",
              "PROTEİN": "Amino asitlerden oluşan, canlı kimyasının incelediği büyük molekül.",
              "PLASTİK": "Zincir yapılı büyük moleküllerden yapılan, kolay şekillenen malzeme.",
              "KARBON": "Organik bileşiklerin temel elementi."
            }
          },
          {
            "ad": "Kimya Alanında Kariyer Olanakları",
            "arkaplan": "t1-b1-o4.svg",
            "kelimeler": {
              "KİMYAGER": "Üniversitelerin kimya bölümünü bitirip laboratuvarda araştırma ve inceleme yapan meslek sahibi.",
              "KİMYA MÜHENDİSİ": "Maddelerin fabrikada büyük ölçekte üretim süreçlerini tasarlayan meslek sahibi.",
              "KİMYA ÖĞRETMENİ": "Okulda maddelerin yapısını ve tepkimeleri öğreten kişi.",
              "ECZACI": "İlaçları hazırlayan, sunan ve kullanımı hakkında bilgi veren sağlık uzmanı.",
              "GIDA MÜHENDİSİ": "Yiyeceklerin güvenli üretimi ve saklanmasıyla ilgilenen meslek sahibi.",
              "ARAŞTIRMA ASİSTANI": "Deney ve ölçümlerde araştırmacıya yardım eden çalışan.",
              "AKADEMİSYEN": "Üniversitede ders veren ve bilimsel çalışma yapan kişi.",
              "ARAŞTIRMACI": "Yeni bilgi ve ürün geliştirmek için çalışan bilim insanı.",
              "KALİTE KONTROL": "Ürünlerin standartlara uygunluğunu denetleyen çalışma alanı.",
              "AZİZ SANCAR": "DNA onarımı çalışmalarıyla 2015 Nobel Kimya Ödülü alan bilim insanımız.",
              "OKTAY SİNANOĞLU": "Kuramsal kimya çalışmalarıyla tanınan, genç yaşta profesör olan bilim insanımız.",
              "LABORATUVAR": "Deney ve analizlerin yapıldığı donanımlı çalışma ortamı."
            }
          },
          {
            "ad": "Kimyasal Maddelerin Kullanımı ve Güvenlik",
            "arkaplan": "t1-b1-o2.svg",
            "kelimeler": {
              "PİKTOGRAM": "Bir kimyasalın tehlikesini anlatan resimli işaret.",
              "YANICI": "Alev işaretiyle gösterilen, kolay tutuşan madde özelliği.",
              "PATLAYICI": "Darbe veya ısıyla aniden büyük enerji açığa çıkaran madde özelliği.",
              "AŞINDIRICI": "Cilde ve metallere zarar veren, yakıp yıpratan madde özelliği.",
              "ZEHİRLİ": "Az miktarı bile yutulduğunda veya solunduğunda ölüme yol açabilen madde özelliği.",
              "TAHRİŞ EDİCİ": "Deride ve gözde kızarıklık, kaşıntı yapan madde özelliği.",
              "OKSİTLEYİCİ": "Yanmayı başlatabilen veya şiddetlendiren, halka üstünde alevle gösterilen özellik.",
              "ÖNLÜK": "Laboratuvarda giysiyi ve vücudu koruyan kıyafet.",
              "ELDİVEN": "Ellerin kimyasallarla temasını önler.",
              "GÖZLÜK": "Sıçramalara karşı gözleri korur.",
              "ÇEKER OCAK": "Zararlı gaz ve buharlarla çalışılan havalandırmalı kabin.",
              "GÖZ DUŞU": "Gözüne kimyasal sıçrayan kişinin hemen kullanacağı düzenek.",
              "ETİKET": "Şişenin üzerinde maddenin adını ve uyarılarını gösteren kâğıt."
            }
          }
        ]
      },
      {
        "no": "1.2",
        "ad": "Atomdan Periyodik Tabloya",
        "oyunlar": [
          {
            "ad": "Atom Teorileri ve Atomun Yapısı",
            "arkaplan": "t1-b2-o1.svg",
            "kelimeler": {
              "ATOM": "Elementin özelliklerini taşıyan en küçük tanecik.",
              "PROTON": "Çekirdekte bulunan pozitif yüklü tanecik.",
              "NÖTRON": "Çekirdekte bulunan yüksüz tanecik.",
              "ELEKTRON": "Çekirdeğin çevresinde bulunan negatif yüklü tanecik.",
              "ÇEKİRDEK": "Atom kütlesinin neredeyse tamamının toplandığı merkez.",
              "ATOM NUMARASI": "Proton sayısına eşit olan değer.",
              "KÜTLE NUMARASI": "Proton ve nötron sayılarının toplamı.",
              "BOHR ATOM MODELİ": "Elektronların belirli enerjili dairesel yörüngelerde döndüğünü öne süren yaklaşım.",
              "TEMEL HAL": "Atomun en düşük enerjili durumu.",
              "UYARILMIŞ HAL": "Enerji alan atomda elektronun üst düzeye çıktığı durum.",
              "EMİSYON": "Elektron alt enerji düzeyine inerken ışıma yayılması.",
              "ABSORBSİYON": "Elektronun enerji soğurarak üst düzeye çıkması.",
              "ENERJİ DÜZEYİ": "Elektronun bulunabildiği, enerjisi belirli olan bölge.",
              "MODERN ATOM TEORİSİ": "Elektronun yerini olasılıkla açıklayan günümüz yaklaşımı."
            }
          },
          {
            "ad": "Atom Orbitalleri ve Elektron Dizilimi",
            "arkaplan": "t1-b2-o2.svg",
            "kelimeler": {
              "ORBİTAL": "Elektronun bulunma olasılığının yüksek olduğu uzay bölgesi.",
              "AUFBAU İLKESİ": "Elektronlar boş yerlere en düşük enerjiliden başlayarak yerleşir.",
              "PAULİ İLKESİ": "Aynı odacıkta en fazla iki elektron, zıt spinli olarak bulunabilir.",
              "HUND KURALI": "Eş enerjili odacıklara elektronlar önce birer birer ve aynı spinli yerleşir.",
              "VALANS ELEKTRON": "En dış katmanda bulunan ve bağ yapımında rol alan tanecik.",
              "ELEKTRON DİZİLİMİ": "Negatif yüklü taneciklerin enerji sırasına göre gösterilişi.",
              "ENERJİ DÜZEYİ": "Atomda n harfiyle gösterilen katman.",
              "KÜRE": "s türü orbitalin şekli.",
              "HEİSENBERG": "Elektronun yeri ve hızının aynı anda kesin bilinemeyeceğini söyleyen bilim insanı.",
              "KALSİYUM": "Dizilimi 4s² ile biten, atom numarası 20 olan element.",
              "NEON": "Dizilimi 1s² 2s² 2p⁶ olan soy gaz.",
              "ALT KATMAN": "s ve p gibi harflerle gösterilen, enerji düzeyinin içindeki bölüm."
            }
          },
          {
            "ad": "Periyodik Tabloda Yer Bulma",
            "arkaplan": "t1-b2-o3.svg",
            "kelimeler": {
              "PERİYODİK TABLO": "Elementlerin atom numarasına göre düzenlendiği çizelge.",
              "PERİYOT": "Çizelgedeki yatay sıra.",
              "GRUP": "Çizelgedeki düşey sütun.",
              "BLOK": "Son elektronun girdiği alt katmanın harfiyle adlandırılan bölge.",
              "ALKALİ METAL": "Hidrojen dışındaki 1A elementlerine verilen ad.",
              "TOPRAK ALKALİ": "2A elementlerine verilen ad.",
              "HALOJEN": "7A elementlerine verilen ad.",
              "SOY GAZ": "8A grubunda yer alan, kararlı elementler.",
              "METAL": "Parlak, ısı ve elektriği iyi ileten element sınıfı.",
              "AMETAL": "Genellikle mat, ısı ve elektriği iyi iletmeyen element sınıfı.",
              "YARI METAL": "Silisyum gibi iki sınıfın arasında özellik gösteren element sınıfı.",
              "VALANS ELEKTRON": "A grubu numarasını bulmada sayılan dış katman taneciği.",
              "İYON": "Elektron alan veya veren atomun oluşturduğu yüklü tanecik.",
              "KATYON": "Elektron vererek oluşan pozitif yüklü tanecik.",
              "ANYON": "Elektron alarak oluşan negatif yüklü tanecik.",
              "İZOELEKTRONİK": "Elektron sayısı ve dizilimi aynı olan farklı taneciklere verilen sıfat."
            }
          },
          {
            "ad": "Periyodik Özellikler",
            "arkaplan": "t1-b2-o4.svg",
            "kelimeler": {
              "ATOM YARIÇAPI": "Atomun büyüklüğünün ölçüsü; aynı grupta aşağı inildikçe artar.",
              "İYONLAŞMA ENERJİSİ": "Gaz halindeki atomdan elektron koparmak için gereken enerji.",
              "İLK İYONLAŞMA ENERJİSİ": "Nötr gaz atomundan ilk elektronu koparmak için gereken enerji.",
              "ELEKTRONEGATİFLİK": "Bir atomun bağ elektronlarını kendine çekme yeteneği.",
              "ÇEKİRDEK YÜKÜ": "Proton sayısı arttıkça büyüyen, elektronları çeken pozitif etki.",
              "KATMAN SAYISI": "Aynı grupta aşağı inildikçe artan, atom büyüklüğünü etkileyen nicelik.",
              "PERİYODİK ÖZELLİK": "Çizelgede düzenli biçimde değişen niteliklere verilen ad.",
              "BAĞ ELEKTRONU": "İki atomun ortak kullandığı, elektronegatifliğin çekmeye çalıştığı elektron.",
              "FLOR": "İlk 20 element içinde elektronegatifliği en yüksek element.",
              "HELYUM": "Tüm elementler içinde ilk iyonlaşma enerjisi en yüksek olan element.",
              "ALKALİ METAL": "Periyodunda iyonlaşma enerjisi en düşük olan grup.",
              "KATYON YARIÇAPI": "Atomdan elektron verince atoma göre küçülen yapının yarıçapı.",
              "ANYON YARIÇAPI": "Atoma elektron eklenince atoma göre büyüyen yapının yarıçapı."
            }
          }
        ]
      }
    ]
  },
  {
    "ad": "Çeşitlilik",
    "bolumler": [
      {
        "no": "2.1",
        "ad": "Etkileşimler",
        "oyunlar": [
          {
            "ad": "Metalik Bağ",
            "arkaplan": "t2-b1-o1.svg",
            "kelimeler": {
              "METALİK BAĞ": "Pozitif iyonlar ile serbest elektronlar arasındaki çekim.",
              "ELEKTRON DENİZİ": "Metalde serbestçe dolaşan negatif taneciklerin oluşturduğu model.",
              "METAL KATYONU": "Metal atomunun oluşturduğu pozitif yüklü tanecik.",
              "VALANS ELEKTRON": "En dış katmanda bulunan, metallerde serbestçe dolaşabilen tanecik.",
              "İLETKENLİK": "Metallerin elektrik akımını ve ısıyı geçirebilme özelliği.",
              "PARLAKLIK": "Metal yüzeyinin ışığı yansıtmasıyla görülen özellik.",
              "DÖVÜLEBİLİRLİK": "Metalin kırılmadan levha haline getirilebilmesi.",
              "TEL VE LEVHA": "Metallerin çekilerek ve dövülerek getirildiği iki biçim.",
              "ALÜMİNYUM": "Folyo yapımında kullanılan, atom numarası 13 olan metal.",
              "SODYUM": "Atom numarası 11 olan, bıçakla kesilebilen yumuşak metal.",
              "MAGNEZYUM": "Atom numarası 12 olan, parlak beyaz alevle yanan metal."
            }
          },
          {
            "ad": "İyonik Bağ",
            "arkaplan": "t2-b1-o2.svg",
            "kelimeler": {
              "İYONİK BAĞ": "Zıt yüklü tanecikler arasındaki elektrostatik çekim.",
              "KATYON": "Elektron vererek oluşan pozitif yüklü tanecik.",
              "ANYON": "Elektron alarak oluşan negatif yüklü tanecik.",
              "ELEKTRON ALIŞVERİŞİ": "Metalden ametale tanecik aktarılması olayı.",
              "ELEKTROSTATİK ÇEKİM": "Artı ve eksi yükler arasındaki kuvvet.",
              "KRİSTAL ÖRGÜ": "İyonların katı halde oluşturduğu düzenli üç boyutlu yapı.",
              "SODYUM KLORÜR": "Sofra tuzunun kimyasal adı.",
              "MAGNEZYUM OKSİT": "MgO formüllü bileşik.",
              "OKTET KURALI": "Atomların son katmanını sekize tamamlama eğilimi.",
              "KIRILGANLIK": "İyonik katılara vurulduğunda parçalanmaları özelliği.",
              "FORMÜL BİRİM": "İyonik bileşikte iyonların en küçük tam sayılı oranı."
            }
          },
          {
            "ad": "Kovalent Bağ",
            "arkaplan": "t2-b1-o3.svg",
            "kelimeler": {
              "KOVALENT BAĞ": "Atomların elektronları ortak kullanmasıyla oluşan bağ.",
              "ORTAKLAŞMA": "Elektronların iki atom tarafından birlikte kullanılması.",
              "AMETAL": "Bu bağı genellikle kendi aralarında kuran element sınıfı.",
              "MOLEKÜL": "Atomların ortak elektronlarla birleşip oluşturduğu tanecik.",
              "TEKLİ BAĞ": "Bir elektron çiftinin paylaşıldığı bağ.",
              "İKİLİ BAĞ": "İki elektron çiftinin paylaşıldığı bağ.",
              "ÜÇLÜ BAĞ": "Azot molekülünde bulunan, üç çiftin paylaşıldığı bağ.",
              "POLAR KOVALENT": "Elektronların eşit paylaşılmadığı bağ türü.",
              "APOLAR KOVALENT": "Aynı iki ametal atomu arasında eşit paylaşımlı bağ türü.",
              "DUBLET KURALI": "Hidrojenin son katmanını iki elektrona tamamlaması.",
              "OKTET KURALI": "Atomların son katmanını sekize tamamlama eğilimi."
            }
          },
          {
            "ad": "Lewis Nokta Yapısı",
            "arkaplan": "t2-b1-o4.svg",
            "kelimeler": {
              "NOKTA YAPISI": "Dış katman elektronlarını sembol çevresinde gösteren çizim.",
              "NOKTA": "Bu gösterimde tek bir elektronu temsil eden işaret.",
              "SEMBOL": "Elementi gösteren bir ya da iki harf.",
              "VALANS ELEKTRON": "Sembolün çevresinde gösterilen dış katman taneciği.",
              "BAĞLAYICI ÇİFT": "İki atom arasında paylaşılan iki elektron.",
              "ORTAKLANMAMIŞ ÇİFT": "Bağa katılmayıp tek bir atomun üzerinde kalan iki elektron.",
              "MERKEZ ATOM": "Molekülde diğer atomların bağlandığı atom.",
              "OKTET KURALI": "Son katmanı sekiz elektrona tamamlama eğilimi.",
              "DUBLET KURALI": "Hidrojenin iki elektronla kararlı olması.",
              "İKİLİ BAĞ": "Oksijen molekülünde iki atom arasında çizilen bağ.",
              "ÜÇLÜ BAĞ": "Azot molekülünde iki atom arasında çizilen bağ."
            }
          },
          {
            "ad": "Molekül Polarlığı ve Apolarlığı",
            "arkaplan": "t2-b1-o5.svg",
            "kelimeler": {
              "POLAR MOLEKÜL": "Yük dağılımı dengesiz olan, dipol momenti sıfırdan farklı yapı.",
              "APOLAR MOLEKÜL": "Dipol momenti sıfır olan yapı.",
              "DİPOL": "Bir ucu kısmi pozitif, diğer ucu kısmi negatif olan yapı.",
              "DİPOL MOMENT": "Yük dağılımındaki dengesizliğin ölçüsü.",
              "ELEKTRONEGATİFLİK": "Bir atomun bağ elektronlarını çekme yeteneği.",
              "MERKEZ ATOM": "Üzerindeki ortaklanmamış çiftlere bakılarak yorum yapılan atom.",
              "KISMİ YÜK": "Eşit olmayan paylaşım sonucu atomlarda oluşan küçük artı veya eksi değer.",
              "SİMETRİ": "Bağ çekimlerinin birbirini götürmesini sağlayan düzenli yapı.",
              "KARBONDİOKSİT": "Polar bağları olduğu halde dipol momenti sıfır olan, solukla verilen gaz.",
              "AMONYAK": "NH₃ formüllü polar madde.",
              "METAN": "CH₄ formüllü apolar madde.",
              "SU": "Açısal yapılı, en bilinen polar çözücü."
            }
          },
          {
            "ad": "İyonik Bileşiklerin Adlandırılması",
            "arkaplan": "t2-b1-o6.svg",
            "kelimeler": {
              "SODYUM KLORÜR": "NaCl bileşiğinin adı.",
              "KALSİYUM OKSİT": "CaO bileşiğinin adı.",
              "MAGNEZYUM KLORÜR": "MgCl₂ bileşiğinin adı.",
              "ALÜMİNYUM OKSİT": "Al₂O₃ bileşiğinin adı.",
              "DEMİR İKİ OKSİT": "FeO bileşiğinin adı.",
              "BAKIR BİR OKSİT": "Cu₂O bileşiğinin adı.",
              "SODYUM OKSİT": "Na₂O bileşiğinin adı.",
              "POTASYUM İYODÜR": "KI bileşiğinin adı.",
              "KALSİYUM FLORÜR": "CaF₂ bileşiğinin adı.",
              "LİTYUM KLORÜR": "LiCl bileşiğinin adı.",
              "DEMİR ÜÇ OKSİT": "Fe₂O₃ bileşiğinin adı.",
              "BAKIR İKİ OKSİT": "CuO bileşiğinin adı."
            }
          },
          {
            "ad": "Moleküler Yapılı Bileşiklerin Adlandırılması",
            "arkaplan": "t2-b1-o7.svg",
            "kelimeler": {
              "KARBON MONOKSİT": "CO bileşiğinin adı.",
              "KARBON DİOKSİT": "CO₂ bileşiğinin adı.",
              "KÜKÜRT DİOKSİT": "SO₂ bileşiğinin adı.",
              "KÜKÜRT TRİOKSİT": "SO₃ bileşiğinin adı.",
              "AZOT MONOKSİT": "NO bileşiğinin adı.",
              "DİAZOT MONOKSİT": "N₂O bileşiğinin adı.",
              "DİAZOT TRİOKSİT": "N₂O₃ bileşiğinin adı.",
              "DİAZOT PENTAOKSİT": "N₂O₅ bileşiğinin adı.",
              "ÖN EK": "Bileşik adında atom sayısını gösteren mono, di, tri gibi ek.",
              "BİLEŞİK FORMÜLÜ": "Moleküler bileşiğin adından yazılan sembol ve sayı dizilimi.",
              "KARBON TETRAKLORÜR": "CCl₄ bileşiğinin adı.",
              "SİLİSYUM DİOKSİT": "SiO₂ bileşiğinin adı."
            }
          }
        ]
      },
      {
        "no": "2.2",
        "ad": "Etkileşimden Maddeye",
        "oyunlar": [
          {
            "ad": "Moleküller Arası Etkileşimler",
            "arkaplan": "t2-b2-o1.svg",
            "kelimeler": {
              "ZAYIF ETKİLEŞİM": "Moleküller arasındaki, kimyasal bağlardan daha güçsüz çekimlerin genel adı.",
              "HİDROJEN BAĞI": "H atomu F, O veya N atomuna bağlı moleküller arasında görülen güçlü çekim.",
              "DİPOL DİPOL": "Polar moleküllerin zıt uçları arasındaki çekim.",
              "LONDON KUVVETİ": "Anlık yük kaymalarından doğan ve bütün moleküllerde bulunan çekim.",
              "İNDÜKLENMİŞ DİPOL": "Komşu bir yükün etkisiyle sonradan oluşturulan kutuplanma.",
              "İYON DİPOL": "Tuz suda çözünürken yüklü tanecik ile polar molekül arasında görülen çekim.",
              "POLAR MOLEKÜL": "Kalıcı yük dengesizliği taşıyan yapı.",
              "APOLAR MOLEKÜL": "Aralarında temel olarak anlık kutuplanma çekimi görülen yapı.",
              "MOL KÜTLESİ": "Büyüdükçe genellikle London çekimini artıran nicelik.",
              "İYON İNDÜKLENMİŞ DİPOL": "İyonun, yakınındaki apolar molekülde kutuplanma oluşturmasıyla doğan çekim.",
              "DİPOL İNDÜKLENMİŞ DİPOL": "Polar molekülün, yakınındaki apolar molekülde kutuplanma oluşturmasıyla doğan çekim."
            }
          },
          {
            "ad": "Katılar ve Özellikleri",
            "arkaplan": "t2-b2-o2.svg",
            "kelimeler": {
              "KRİSTAL KATI": "Tanecikleri düzenli dizilmiş, belirli erime sıcaklığı olan madde türü.",
              "AMORF KATI": "Tanecikleri düzensiz dizilmiş, ısıtılınca yavaş yavaş yumuşayan madde türü.",
              "İYONİK KATI": "Zıt yüklü taneciklerden oluşan, sofra tuzu gibi madde türü.",
              "MOLEKÜLER KATI": "Buz ve kuru buz gibi, molekülleri zayıf çekimlerle tutunan madde türü.",
              "METALİK KATI": "Bakır ve demir gibi, elektriği ileten madde türü.",
              "KOVALENT KATI": "Elmas gibi, atomları ağ şeklinde güçlü bağlarla bağlı madde türü.",
              "CAM": "Pencerelerde kullanılan, en bilinen düzensiz yapılı madde.",
              "PLASTİK": "Isıtılınca yumuşayan, şişe yapımında kullanılan düzensiz yapılı madde.",
              "ELMAS": "Karbonun çok sert olan doğal biçimi.",
              "GRAFİT": "Kurşun kalem ucunda kullanılan karbon biçimi.",
              "ERİME SICAKLIĞI": "Katının sıvıya dönüştüğü değer.",
              "KURU BUZ": "Katı karbondioksite verilen ad."
            }
          },
          {
            "ad": "Sıvılar ve Özellikleri",
            "arkaplan": "t2-b2-o3.svg",
            "kelimeler": {
              "BUHAR BASINCI": "Kapalı kapta sıvısıyla dengede olan gazın yaptığı etki.",
              "BUHARLAŞMA": "Sıvı yüzeyindeki taneciklerin gaz haline geçmesi.",
              "KAYNAMA SICAKLIĞI": "Sıvının iç basıncının dış basınca eşit olduğu değer.",
              "DIŞ BASINÇ": "Yüksek dağlarda azaldığı için suyun daha erken kaynamasına yol açan etki.",
              "UÇUCULUK": "Bir sıvının kolay gaz haline geçme eğilimi.",
              "VİSKOZİTE": "Sıvının akmaya karşı gösterdiği direnç.",
              "AKIŞKANLIK": "Balda az, suda fazla olan, kolay akma özelliği.",
              "ADEZYON": "Sıvı tanecikleri ile temas ettiği farklı yüzey arasındaki çekim.",
              "KOHEZYON": "Sıvının kendi tanecikleri arasındaki çekim.",
              "YÜZEY GERİLİMİ": "Bazı böceklerin su üstünde yürümesini sağlayan özellik.",
              "KILCALLIK": "Sıvının çok ince borularda yükselmesi veya alçalması.",
              "DAMLA": "Yaprak üzerinde suyun aldığı küresele yakın biçim."
            }
          }
        ]
      }
    ]
  },
  {
    "ad": "Sürdürülebilirlik",
    "bolumler": [
      {
        "no": "3.1",
        "ad": "Nanoparçacıklar ve Ekolojik Sürdürülebilirlik",
        "oyunlar": [
          {
            "ad": "Metal Nanoparçacıklar",
            "arkaplan": "t3-b1-o1.svg",
            "kelimeler": {
              "NANOPARÇACIK": "Boyutu yaklaşık 1 ile 100 nanometre arasında olan çok küçük tanecik.",
              "NANOMETRE": "Metrenin milyarda biri olan uzunluk birimi.",
              "NANOTEKNOLOJİ": "Çok küçük boyutlu maddeleri tasarlayıp kullanan bilim ve mühendislik alanı.",
              "GÜMÜŞ": "Ag sembollü, nano boyutta mikroplara karşı etkisiyle bilinen metal.",
              "BAKIR": "Cu sembollü, kablolarda çok kullanılan kızıl renkli metal.",
              "ANTİBAKTERİYEL": "Bakterilerin çoğalmasını engelleyen özellik.",
              "YÜZEY ALANI": "Tanecikler küçüldükçe aynı kütle için büyüyen nicelik.",
              "YEŞİL SENTEZ": "Bitki özleri gibi çevreye daha az zararlı maddelerle üretim yolu.",
              "İNDİRGENME": "Metal iyonlarının elektron alarak metal atomuna dönüşmesi.",
              "ASKORBİK ASİT": "C vitamini olarak bilinen, deneyde indirgen olarak kullanılabilen madde.",
              "BAKIR SÜLFAT": "Mavi renkli, CuSO₄ formüllü tuz.",
              "GÜMÜŞ NİTRAT": "AgNO₃ formüllü tuz."
            }
          },
          {
            "ad": "Yeşil Kimyanın Atık Önleme İlkesi",
            "arkaplan": "t3-b1-o3.svg",
            "kelimeler": {
              "YEŞİL KİMYA": "Zararlı madde kullanımını ve oluşumunu azaltmayı amaçlayan yaklaşım.",
              "ATIK ÖNLEME": "Çöpü sonradan temizlemek yerine hiç oluşturmamayı öne alan ilke.",
              "ATIK AZALTMA": "Üretimde ve tüketimde daha az çöp çıkarma çabası.",
              "ATIK YÖNETİMİ": "Atıkların toplanması, ayrılması ve zararsız hale getirilmesi süreci.",
              "KİMYASAL ATIK": "Laboratuvarda veya fabrikada kullanılıp artakalan zararlı madde.",
              "ÇEVRE DOSTU": "Doğaya zarar vermeyen ürün veya yöntem için kullanılan sıfat.",
              "SÜRDÜRÜLEBİLİRLİK": "Bugünün ihtiyaçlarını gelecek nesilleri tehlikeye atmadan karşılamak.",
              "GERİ DÖNÜŞÜM": "Kullanılmış malzemenin işlenip yeni ürüne dönüştürülmesi.",
              "YENİDEN KULLANIM": "Bir eşyayı atmadan tekrar değerlendirmek.",
              "YENİLENEBİLİR": "Doğada kendini kısa sürede tazeleyebilen kaynakların sıfatı.",
              "HAMMADDE": "Üretimde işlenmek üzere kullanılan başlangıç malzemesi.",
              "EKOLOJİK AYAK İZİ": "İnsan tüketiminin doğa üzerindeki yükünü ölçen kavram."
            }
          },
          {
            "ad": "Metal, Alaşım ve Metal Nanoparçacıkların Çevresel Etkileri",
            "arkaplan": "t3-b1-o2.svg",
            "kelimeler": {
              "ALAŞIM": "En az biri metal olan maddelerin eritilip karıştırılmasıyla elde edilen malzeme.",
              "ÇELİK": "Temel olarak demir ve karbondan oluşan dayanıklı malzeme.",
              "BRONZ": "Başlıca bakır ve kalaydan oluşan, heykel yapımında kullanılan malzeme.",
              "PİRİNÇ": "Bakır ve çinko karışımı sarı renkli malzeme.",
              "AĞIR METAL": "Kurşun ve cıva gibi, canlılarda birikip zarar verebilen element grubu.",
              "BİYOBİRİKİM": "Zararlı maddenin canlı vücudunda zamanla artması.",
              "SU KİRLİLİĞİ": "Atıkların göl, nehir ve denizlere karışmasıyla oluşan sorun.",
              "TOPRAK KİRLİLİĞİ": "Metal atıkların tarım alanlarında birikmesiyle oluşan sorun.",
              "EKOSİSTEM": "Canlılar ile cansız çevrenin oluşturduğu bütün.",
              "BESİN ZİNCİRİ": "Zararlı maddelerin canlıdan canlıya aktarıldığı yol.",
              "ATIK PİL": "Çöpe atılmaması, özel kutuda toplanması gereken küçük enerji kaynağı.",
              "KİMYASAL AYAK İZİ": "Kullanılan kimyasalların çevreye bıraktığı etkinin ölçüsü."
            }
          }
        ]
      }
    ]
  }
];
const TEMALAR10 = [
  {
    "ad": "Etkileşim",
    "bolumler": [
      {
        "no": "1.1",
        "ad": "Kimyasal Tepkimeler",
        "oyunlar": [
          {
            "ad": "Kimyasal Değişimin Göstergeleri",
            "arkaplan": "s10-t1-b1-o1.svg",
            "kelimeler": {
              "KİMYASAL DEĞİŞİM": "Maddenin iç yapısının değişip yeni maddelerin oluştuğu olay.",
              "FİZİKSEL DEĞİŞİM": "Yeni madde oluşmadan yalnızca hal veya biçimin değiştiği olay.",
              "KİMYASAL TEPKİME": "Atomların yeniden düzenlenerek yeni maddelerin oluştuğu süreç.",
              "GAZ ÇIKIŞI": "Tepkimede kabarcık oluşmasıyla gözlenen gösterge.",
              "RENK DEĞİŞİMİ": "Tepkime sırasında gözle görülen ve yeni madde oluştuğunu düşündüren gösterge.",
              "ÇÖKELTİ OLUŞUMU": "Karışımda çözünmeyen katı görülmesiyle fark edilen gösterge.",
              "IŞIK YAYILMASI": "Yanma gibi olaylarda gözlenen, gözle görülen çıkış.",
              "ISI DEĞİŞİMİ": "Tepkime sırasında ortamın ısınması veya soğuması.",
              "KOKU DEĞİŞİMİ": "Yeni bir madde oluştuğunu düşündüren, burunla fark edilen gösterge.",
              "BAĞ KOPMASI": "Tepkimede girenlerdeki bağların ayrılması.",
              "BAĞ OLUŞUMU": "Tepkimede ürünlerdeki yeni bağların kurulması.",
              "TANECİK MODELİ": "Gözle görülmeyen olayları atom ve moleküllerle çizerek gösteren model.",
              "ÇARPIŞMA": "Tepkime için taneciklerin birbirine temas etmesi.",
              "YENİ MADDE": "Kimyasal değişimin sonunda oluşan, girenlerden farklı özellikli madde."
            }
          },
          {
            "ad": "Kimyasal Tepkime Türleri",
            "arkaplan": "s10-t1-b1-o2.svg",
            "kelimeler": {
              "ÇÖKELME": "İki çözeltinin karışmasıyla suda az çözünen katının oluştuğu tepkime türü.",
              "ÇÖKELTİ": "Çökelme tepkimesinde dipte toplanan katı madde.",
              "ÇÖZÜNÜRLÜK": "Bir maddenin belirli miktar suda çözünebilen en fazla miktarı.",
              "NÖTRALLEŞME": "Asit ile bazın tepkimeye girip tuz ve su oluşturması.",
              "ASİT BAZ TEPKİMESİ": "Hidrojen iyonu veren madde ile alan madde arasındaki tepkime türü.",
              "İNDİKATÖR": "Ortamın asidik veya bazik olduğunu renk değiştirerek gösteren madde.",
              "YÜKSELTGENME": "Bir taneciğin elektron vermesi olayı.",
              "İNDİRGENME": "Bir taneciğin elektron alması olayı.",
              "REDOKS": "Elektron alışverişinin olduğu tepkimelere verilen kısa ad.",
              "YÜKSELTGEN": "Başka bir maddeyi yükseltgeyen, kendisi indirgenen madde.",
              "İNDİRGEN": "Başka bir maddeyi indirgeyen, kendisi yükseltgenen madde.",
              "TANECİK MODELİ": "Tepkimeyi iyon ve moleküller düzeyinde çizerek gösteren model.",
              "SEYİRCİ İYON": "Tepkimede değişmeden kalan iyon.",
              "TUZ": "Asit ve bazın tepkimesinde suyla birlikte oluşan madde."
            }
          },
          {
            "ad": "Mol Kavramı",
            "arkaplan": "s10-t1-b1-o3.svg",
            "kelimeler": {
              "MOL": "Avogadro sayısı kadar tanecik içeren madde miktarı.",
              "AVOGADRO SAYISI": "Bir moldeki tanecik sayısı, yaklaşık 6,02 çarpı 10 üzeri 23.",
              "MOL KÜTLESİ": "Bir mol maddenin gram cinsinden kütlesi.",
              "TANECİK SAYISI": "Bir örnekteki atom, molekül veya iyonların adedi.",
              "BAĞIL ATOM KÜTLESİ": "Karbon 12 ölçü alınarak belirlenen atom kütlesi değeri.",
              "MOLEKÜL KÜTLESİ": "Formüldeki atomların kütleleri toplanarak bulunan değer.",
              "SAF MADDE": "Tek tür taneciğe sahip, elementler ve bileşikleri kapsayan madde türü.",
              "ÖLÇÜLEBİLİR ÖZELLİK": "Sayıyla ve birimle ifade edilebilen özellik.",
              "ORTALAMA ATOM KÜTLESİ": "Periyodik tabloda sembolün sol üst köşesinde yer alan kütle değeri.",
              "PERİYODİK TABLO": "Elementlerin ortalama atom kütlelerinin okunduğu tablo.",
              "YAKLAŞIK ATOM KÜTLESİ": "Mol kütlesi hesabında kullanılan, tam sayıya yuvarlanmış kütle değeri.",
              "KÜTLE": "Terazi ile ölçülen madde miktarı.",
              "HACİM": "Maddenin uzayda kapladığı yer.",
              "BİLEŞİK": "Farklı cins atomların belirli oranda birleşmesiyle oluşan saf madde."
            }
          },
          {
            "ad": "Denklemlerin Denkleştirilmesi",
            "arkaplan": "s10-t1-b1-o4.svg",
            "kelimeler": {
              "KİMYASAL DENKLEM": "Tepkimeyi formül ve sembollerle gösteren yazım.",
              "DENKLEŞTİRME": "Her atomun giren ve çıkan sayısını eşitleme işlemi.",
              "KATSAYI": "Formülün önüne yazılan, madde miktarını belirleyen sayı.",
              "İNDİS": "Formülde sembolün sağ altına yazılan, atom sayısını gösteren küçük sayı.",
              "KÜTLENİN KORUNUMU": "Tepkimede toplam kütlenin değişmediğini söyleyen yasa.",
              "ATOM SAYISI": "Denklemin iki tarafında eşit olması gereken nicelik.",
              "TEPKİMEYE GİREN": "Denklemin sol tarafında yazılan maddelere verilen ad.",
              "ÜRÜN": "Denklemin sağ tarafında yazılan maddelere verilen ad.",
              "OK İŞARETİ": "Denklemde girenlerden ürünlere yönü gösteren işaret.",
              "HAL SEMBOLÜ": "Denklemde parantez içinde yazılan katı, sıvı, gaz veya sulu çözelti bilgisi.",
              "SEMBOL": "Elementi gösteren bir ya da iki harf.",
              "FORMÜL": "Bir maddenin atom türünü ve sayısını gösteren yazım."
            }
          },
          {
            "ad": "Kimyasal Stokiyometrik Hesaplamalar",
            "arkaplan": "s10-t1-b1-o5.svg",
            "kelimeler": {
              "STOKİYOMETRİ": "Tepkimedeki madde miktarları arasındaki ilişkileri hesaplama konusu.",
              "MOL ORANI": "Denklemdeki katsayılardan bulunan madde miktarı oranı.",
              "KATSAYI ORANI": "Girenler ve ürünler arasındaki mol ilişkisini gösteren oran.",
              "SINIRLAYICI BİLEŞEN": "Önce tükenip tepkimeyi bitiren madde.",
              "ARTAN MADDE": "Tepkime bittikten sonra geriye kalan madde.",
              "MOL SAYISI": "Hesaplamalarda kütleden veya tanecikten bulunan madde miktarı.",
              "MOL KÜTLESİ": "Kütleyi mole çevirirken bölünen değer.",
              "KÜTLE HESABI": "Tepkimede harcanan veya oluşan maddenin gram cinsinden bulunması.",
              "ÜRÜN MİKTARI": "Hesaplamayla bulunan, oluşacak madde miktarı.",
              "GİREN MADDE MİKTARI": "Tepkimeye katılan başlangıç maddesinin miktarı.",
              "AVOGADRO SAYISI": "Mol ile tanecik sayısı arasında dönüşüm yaparken kullanılan sayı.",
              "TANECİK SAYISI": "Mol sayısıyla Avogadro sayısı çarpılarak bulunan adet."
            }
          }
        ]
      },
      {
        "no": "1.2",
        "ad": "Gazlar",
        "oyunlar": [
          {
            "ad": "Gazların Özellikleri ve Kinetik Moleküler Teori",
            "arkaplan": "s10-t1-b2-o1.svg",
            "kelimeler": {
              "KİNETİK MOLEKÜLER TEORİ": "Gazları sürekli hareket eden taneciklerle açıklayan model.",
              "GAZ TANECİKLERİ": "Birbirinden çok uzak ve sürekli hareket halinde olan yapı birimleri.",
              "BASINÇ": "Birim yüzeye dik olarak etki eden kuvvet.",
              "HACİM": "Gazın kapta kapladığı yer.",
              "SICAKLIK": "Gaz tanecikleri hareket enerjisinin ölçüsü, kelvin ile gösterilir.",
              "MADDE MİKTARI": "Gaz örneğinde mol ile ifade edilen nicelik.",
              "SIKIŞTIRILMA": "Gaz taneciklerinin yüksek basınçta birbirine yaklaştırılarak hacmin küçültülmesi.",
              "YAYILMA": "Gazların bulunduğu kabı tamamen doldurması.",
              "ÇARPIŞMA": "Gaz taneciklerinin kap çeperine vurması, basıncın kaynağı.",
              "KELVİN": "Gaz yasalarında kullanılan mutlak sıcaklık birimi.",
              "GENLEŞME": "Gazın ısıtılınca hacminin büyümesi.",
              "MUTLAK SIFIR": "Tanecik hareketlerinin durduğu kabul edilen, ulaşılamayan en düşük sıcaklık.",
              "ATMOSFER BASINCI": "Havanın ağırlığının yeryüzüne yaptığı etki.",
              "ORTALAMA KİNETİK ENERJİ": "Mutlak sıcaklıkla doğru orantılı olan tanecik enerjisi."
            }
          },
          {
            "ad": "Gaz Yasaları",
            "arkaplan": "s10-t1-b2-o2.svg",
            "kelimeler": {
              "BOYLE YASASI": "Sabit sıcaklıkta basınç ile hacmin ters orantılı olduğunu söyleyen yasa.",
              "CHARLES YASASI": "Sabit basınçta hacmin mutlak sıcaklıkla doğru orantılı olduğunu söyleyen yasa.",
              "GAY LUSSAC YASASI": "Sabit hacimde basıncın mutlak sıcaklıkla doğru orantılı olduğunu söyleyen yasa.",
              "AVOGADRO YASASI": "Aynı koşullarda gazın hacminin mol sayısıyla doğru orantılı olduğunu söyleyen yasa.",
              "TERS ORANTI": "Biri artarken diğerinin azaldığı ilişki.",
              "DOĞRU ORANTI": "Biri artarken diğerinin de arttığı ilişki.",
              "MUTLAK SICAKLIK": "Kelvin ile ifade edilen sıcaklık.",
              "SABİT SICAKLIK": "Boyle yasasında değişmeden kalan nicelik.",
              "SABİT BASINÇ": "Charles yasasında değişmeden kalan nicelik.",
              "SABİT HACİM": "Gay Lussac yasasında değişmeden kalan nicelik.",
              "MOL SAYISI": "Avogadro yasasında hacimle doğru orantılı olan nicelik.",
              "ENJEKTÖR": "Pistonu itilince içindeki gazın hacmi küçülen tıbbi araç."
            }
          },
          {
            "ad": "İdeal Gaz Yasası",
            "arkaplan": "s10-t1-b2-o3.svg",
            "kelimeler": {
              "İDEAL GAZ": "Tanecikleri arasında çekim olmayan ve hacmi ihmal edilen varsayımsal gaz.",
              "İDEAL GAZ YASASI": "Basınç, hacim, mol sayısı ve sıcaklığı birbirine bağlayan bağıntı.",
              "GAZ SABİTİ": "Denklemde R harfiyle gösterilen sabit değer.",
              "MOLAR HACİM": "Bir mol gazın kapladığı hacim.",
              "NORMAL ŞARTLAR": "Sıfır derece sıcaklık ve bir atmosfer basınç koşulları, kısaca NŞA.",
              "GERÇEK GAZ": "Yüksek basınç ve düşük sıcaklıkta ideal davranıştan sapan gaz.",
              "UZAY BOŞLUĞU": "Gazların genellikle ideal özellik gösterdiği, basıncın çok düşük olduğu ortam.",
              "MUTLAK SICAKLIK": "Denklemde kullanılması gereken, kelvin cinsinden sıcaklık.",
              "MOL SAYISI": "Denklemde n harfiyle gösterilen nicelik.",
              "ATMOSFER": "Denklemde basınç için sık kullanılan birim.",
              "LİTRE": "Denklemde hacim için sık kullanılan birim.",
              "İDEAL GAZ DENKLEMİ": "Gazın basınç, hacim, sıcaklık ve mol sayısını bağlayan denklem."
            }
          },
          {
            "ad": "Graham Difüzyon ve Efüzyon Yasası",
            "arkaplan": "s10-t1-b2-o4.svg",
            "kelimeler": {
              "GRAHAM YASASI": "Gazların yayılma hızının mol kütlesinin kareköküyle ters orantılı olduğunu söyleyen yasa.",
              "DİFÜZYON": "Bir gazın başka bir gaz içinde kendiliğinden yayılması.",
              "EFÜZYON": "Gazın küçük bir delikten boşluğa sızması.",
              "YAYILMA HIZI": "Gazın birim zamanda yayıldığı miktar.",
              "MOL KÜTLESİ": "Hafif gazın hızlı, ağır gazın yavaş yayılmasını belirleyen nicelik.",
              "HAFİF GAZ": "Aynı koşullarda daha hızlı yayılan gaz.",
              "AĞIR GAZ": "Aynı koşullarda daha yavaş yayılan gaz.",
              "KAREKÖK": "Graham yasasında mol kütlesi için alınan işlem.",
              "KOKU": "Parfümün odanın bir köşesinden diğerine ulaşmasını sağlayan yayılma örneği.",
              "KÜÇÜK DELİK": "Efüzyonda gazın boşluğa geçtiği çok ince açıklık.",
              "GAZ KARIŞIMI": "Difüzyonda birbirinin içine yayılan gazların oluşturduğu karışım."
            }
          }
        ]
      }
    ]
  },
  {
    "ad": "Çeşitlilik",
    "bolumler": [
      {
        "no": "2.1",
        "ad": "Çözeltiler",
        "oyunlar": [
          {
            "ad": "Çözünme Süreci",
            "arkaplan": "s10-t2-b1-o1.svg",
            "kelimeler": {
              "ÇÖZÜNME": "Taneciklerin çözücü tanecikleriyle çevrelenerek dağılması olayı.",
              "ÇÖZÜCÜ": "Çözeltide miktarca çok olan ve diğer maddeyi içinde dağıtan bileşen.",
              "ÇÖZÜNEN": "Çözeltide miktarca az olan ve çözücü içinde dağılan madde.",
              "ÇÖZELTİ": "İki ya da daha fazla maddenin birbiri içinde düzgün dağıldığı homojen karışım.",
              "HİDRATASYON": "İyonların su molekülleri tarafından çevrelenmesi.",
              "SOLVATASYON": "Çözünen taneciklerin su dışındaki bir çözücü tarafından sarılması.",
              "ÇEKİM KUVVETİ": "Çözünme sürecinin ilk basamaklarında yenilmesi gereken tanecikler arası etkileşim.",
              "ETKİLEŞİM": "Çözünmede çözünen ve çözücü tanecikleri arasında oluşan çekim.",
              "ENDOTERMİK": "Isı alan, yani çevreden enerji soğuran süreç.",
              "EKZOTERMİK": "Isı veren, yani çevreye enerji açığa çıkaran süreç.",
              "ENERJİ DEĞİŞİMİ": "Çözünme sırasında ısının alınması veya verilmesi.",
              "HOMOJEN KARIŞIM": "Her yerinde aynı özelliği gösteren karışım."
            }
          },
          {
            "ad": "Maddelerin Birbiri İçindeki Çözünebilirliği",
            "arkaplan": "s10-t2-b1-o2.svg",
            "kelimeler": {
              "BENZER BENZERİ ÇÖZER": "Polar maddelerin polar, apolar maddelerin apolar çözücülerde çözündüğünü anlatan kural.",
              "POLAR ÇÖZÜCÜ": "Yük dağılımı dengesiz olan, iyonik ve polar maddeleri çözen çözücü.",
              "APOLAR ÇÖZÜCÜ": "Yük dağılımı dengeli olan, yağ gibi apolar maddeleri çözen çözücü.",
              "POLAR MADDE": "Kalıcı yük dengesizliği taşıyan madde.",
              "APOLAR MADDE": "Yük dağılımı dengeli olan madde.",
              "ÇÖZÜNEBİLİRLİK": "Bir maddenin başka bir madde içinde çözünebilme durumu.",
              "SU": "En bilinen polar çözücü.",
              "ETANOL": "Suyla her oranda karışan alkol.",
              "HEKZAN": "Apolar bir çözücü olan sıvı hidrokarbon.",
              "YAĞ": "Suda çözünmeyen, benzinde çözünen madde.",
              "İYON DİPOL": "İyonlar ile polar su molekülleri arasındaki çekim.",
              "LONDON KUVVETİ": "Apolar tanecikler arasında etkili olan zayıf çekim."
            }
          },
          {
            "ad": "Çözünme Olayının Sınıflandırılması",
            "arkaplan": "s10-t2-b1-o3.svg",
            "kelimeler": {
              "İYONİK ÇÖZÜNME": "İyonik bileşiğin suda iyonlarına ayrılarak dağılması.",
              "MOLEKÜLER ÇÖZÜNME": "Moleküllerin yapısı bozulmadan çözücü içinde dağılması.",
              "KİMYASAL ÇÖZÜNME": "Çözünen madde çözücüyle tepkimeye girerek yeni maddeye dönüşerek dağılması.",
              "FİZİKSEL ÇÖZÜNME": "Çözünenin kimliği değişmeden çözücü içinde dağılması.",
              "AYRIŞMA": "İyonik bileşiğin suda iyonlarına ayrılması.",
              "İYONLAŞMA": "Bazı moleküllerin suyla tepkimeye girerek iyon oluşturması.",
              "SOFRA TUZU": "Suda iyonik çözünmeyle dağılan, yemeklere eklenen madde.",
              "ŞEKER": "Suda moleküler çözünen, yemeklerde tatlandırıcı olan madde.",
              "HİDROKLORİK ASİT": "Suda iyonlaşarak çözünen, formülü HCl olan madde.",
              "ÇİNKO": "Asitte gaz çıkararak çözünen, atom numarası 30 olan metal.",
              "GAZ ÇIKIŞI": "Kimyasal çözünmede çoğu zaman gözlenen belirti."
            }
          },
          {
            "ad": "Çözünürlük",
            "arkaplan": "s10-t2-b1-o4.svg",
            "kelimeler": {
              "ÇÖZÜNÜRLÜK": "Belirli sıcaklıkta yüz gram suda çözünebilen en fazla madde miktarı.",
              "ÇÖZÜNÜRLÜK GRAFİĞİ": "Çözünürlüğün sıcaklıkla değişimini gösteren çizim.",
              "DOYMUŞ ÇÖZELTİ": "Belirli sıcaklıkta daha fazla madde çözemeyen çözelti.",
              "KRİSTALLENME": "Aşırı doymuş çözeltiden katının düzenli yapıda ayrılması.",
              "ÇÖKME": "Çözünürlüğü aşan maddenin dibe çökmesi.",
              "GRAFİK": "Sıcaklık ve çözünürlük ilişkisinin okunduğu çizim.",
              "SICAKLIK": "Grafikte yatay eksende gösterilen nicelik.",
              "ÇÖZÜNEN MADDE": "Grafikte çözünürlüğü incelenen madde.",
              "ÇÖZÜCÜ MİKTARI": "Çözünürlük tanımında yüz gram olarak alınan nicelik.",
              "TUZ": "Çözünürlüğü sıcaklıkla genellikle artan katı madde örneği.",
              "BELİRLİ SICAKLIK": "Çözünürlük değerinin verilmesi için sabit tutulması gereken koşul.",
              "DOYMAMIŞ ÇÖZELTİ": "Aynı sıcaklıkta daha fazla madde çözebilen çözelti."
            }
          },
          {
            "ad": "Çözünürlüğe Etki Eden Faktörler",
            "arkaplan": "s10-t2-b1-o5.svg",
            "kelimeler": {
              "SICAKLIK": "Katıların çoğunda çözünürlüğü artıran etken.",
              "BASINÇ": "Gazların sudaki çözünürlüğünü artıran etken.",
              "MADDE CİNSİ": "Çözünenin ve çözücünün türünün çözünürlüğü belirlemesi.",
              "KATI ÇÖZÜNÜRLÜĞÜ": "Sıcaklık yükselince genellikle artan nicelik.",
              "GAZ ÇÖZÜNÜRLÜĞÜ": "Sıcaklık yükselince genellikle azalan nicelik.",
              "ŞİŞE": "Kapağı açılınca içindeki çözünmüş gazın çıktığı kapalı kap.",
              "GÖL": "Yazın sıcak suda oksijen azaldığı için balıkların zorlandığı doğal ortam.",
              "OKSİJEN": "Sıcaklık artınca suda azalan, balıkların solunum gazı.",
              "KARBONDİOKSİT": "Gazozda basınç altında suda çözülmüş gaz.",
              "KAPAK": "Şişede açıldığında basıncı düşüren parça.",
              "POLARLIK": "Çözünürlüğü belirleyen, maddenin yük dağılımıyla ilgili özellik.",
              "ÇÖZÜCÜ CİNSİ": "Aynı maddenin farklı sıvılarda farklı çözünmesine yol açan etken."
            }
          },
          {
            "ad": "Çözeltilerin Sınıflandırılması",
            "arkaplan": "s10-t2-b1-o6.svg",
            "kelimeler": {
              "ELEKTROLİT ÇÖZELTİ": "İyon içerdiği için elektrik akımını ileten çözelti.",
              "ELEKTROLİT OLMAYAN": "İyon içermediği için elektriği iletmeyen çözelti türü.",
              "DOYMUŞ ÇÖZELTİ": "Belirli sıcaklıkta daha fazla madde çözemeyen çözelti.",
              "DOYMAMIŞ ÇÖZELTİ": "Aynı sıcaklıkta daha fazla madde çözebilen çözelti.",
              "AŞIRI DOYMUŞ ÇÖZELTİ": "Normalden fazla madde çözünmüş, kararsız çözelti.",
              "İYON": "Elektrolit çözeltide elektriği taşıyan yüklü tanecik.",
              "ELEKTRİK İLETKENLİĞİ": "Çözeltide iyon varlığını gösteren özellik.",
              "TUZLU SU": "Elektriği ileten, iyonik çözeltiye örnek.",
              "ŞEKERLİ SU": "Elektriği iletmeyen, moleküler çözeltiye örnek.",
              "SAF SU": "Elektriği çok az ileten, iyon derişimi çok düşük sıvı.",
              "AMPUL": "Çözeltinin iletkenliğini deneyde ışıkla gösteren parça."
            }
          },
          {
            "ad": "Derişim Birimleri",
            "arkaplan": "s10-t2-b1-o7.svg",
            "kelimeler": {
              "DERİŞİM": "Belirli miktar çözeltide bulunan çözünen madde miktarı.",
              "MOLARİTE": "Bir litre çözeltideki çözünenin mol sayısı.",
              "MOLAR DERİŞİM": "Molaritenin diğer adı.",
              "PPM": "Çok seyreltik çözeltilerde kullanılan, milyon birimdeki miktarı gösteren birim.",
              "MOL SAYISI": "Molaritenin payında yer alan nicelik.",
              "ÇÖZELTİ HACMİ": "Molaritenin paydasında yer alan nicelik.",
              "LİTRE": "Molaritede çözelti hacmi için kullanılan birim.",
              "ÇÖZÜNEN MADDE": "Derişimi hesaplanan, çözeltide az bulunan bileşen.",
              "DERİŞİK ÇÖZELTİ": "Birim hacminde çok miktarda çözünen madde bulunan çözelti.",
              "BALON JOJE": "Kesin hacimli çözelti hazırlamak için kullanılan, boyun kısmı dar cam kap.",
              "SUDAKİ KLOR": "İçme ve havuz suyunda ppm ile verilen madde miktarı.",
              "MOL KÜTLESİ": "Kütleden mol sayısına geçerken bölünen değer."
            }
          },
          {
            "ad": "Koligatif Özellikler",
            "arkaplan": "s10-t2-b1-o8.svg",
            "kelimeler": {
              "KOLİGATİF ÖZELLİK": "Çözünen taneciğin cinsine değil sayısına bağlı olan özellik.",
              "KAYNAMA NOKTASI YÜKSELMESİ": "Çözünen eklenince çözeltinin daha yüksek sıcaklıkta kaynaması.",
              "DONMA NOKTASI DÜŞMESİ": "Çözünen eklenince çözeltinin daha düşük sıcaklıkta donması.",
              "TANECİK SAYISI": "Koligatif özelliği belirleyen, çözeltideki toplam tanecik adedi.",
              "UÇUCU OLMAYAN": "Çözünen için koligatif özelliklerde aranan nitelik.",
              "TUZLU SU": "Saf sudan daha düşük sıcaklıkta donan çözelti.",
              "ŞEKERLİ SU": "Saf sudan biraz daha yüksek sıcaklıkta kaynayan çözelti.",
              "BUZLANMA": "Donma noktası düşmesinden yararlanılarak yollara tuz atılarak önlenen olay.",
              "ANTİFRİZ": "Araç radyatöründe sıvının donmasını önleyen madde.",
              "SAF SU": "Karşılaştırmada referans alınan, çözünen içermeyen sıvı.",
              "ÇÖZÜNEN TANECİK": "Çözeltide sayısı arttıkça koligatif etkiyi büyüten yapı.",
              "ÇÖZÜCÜ": "Saf halinde kaynama ve donma noktası referans alınan bileşen."
            }
          }
        ]
      }
    ]
  },
  {
    "ad": "Sürdürülebilirlik",
    "bolumler": [
      {
        "no": "3.1",
        "ad": "Yeşil Kimya, Çevresel ve Ekolojik Sürdürülebilirlik",
        "oyunlar": [
          {
            "ad": "Makro ve Mikro Ölçekli Deneyler",
            "arkaplan": "s10-t3-b1-o1.svg",
            "kelimeler": {
              "YEŞİL KİMYA": "Zararlı madde kullanımını ve atık oluşumunu azaltmayı amaçlayan yaklaşım.",
              "MAKRO ÖLÇEK": "Geleneksel miktarlarda madde kullanılan deney yaklaşımı.",
              "MİKRO ÖLÇEK": "Çok az madde kullanılan deney yaklaşımı.",
              "MİKRO DENEY": "Küçük miktarlarla yapıldığı için atığı ve riski azaltan deney.",
              "ATIK ÖNLEME": "Atığı sonradan temizlemek yerine hiç oluşturmamayı öne alan ilke.",
              "KİMYASAL ATIK": "Deney sonunda artakalan zararlı madde.",
              "MALZEME TASARRUFU": "Daha az kimyasal kullanarak sağlanan kazanım.",
              "ZAMAN TASARRUFU": "Küçük ölçekli deneylerin daha çabuk sonuçlanmasından doğan kazanım.",
              "DENEY TÜPÜ": "Küçük miktarlarla çalışmak için kullanılan ince cam kap.",
              "DAMLALIK": "Küçük hacimleri damla damla eklemeye yarayan araç.",
              "GÜVENLİK": "Az madde kullanıldığı için mikro deneylerde artan koşul.",
              "ÇEVRE DOSTU": "Doğaya zarar vermeyen yöntemler için kullanılan sıfat.",
              "VERİ TOPLAMA": "Deneyde gözlem ve ölçümlerin kaydedilmesi.",
              "KARŞILAŞTIRMA": "Makro ve mikro ölçekli deney sonuçlarının yan yana değerlendirilmesi."
            }
          },
          {
            "ad": "Atmosferdeki Tepkimeler ve Küresel Sorunlar",
            "arkaplan": "s10-t3-b1-o2.svg",
            "kelimeler": {
              "ATMOSFER": "Dünyayı saran gaz tabakası.",
              "AZOT": "Havanın yaklaşık beşte dördünü oluşturan gaz.",
              "OKSİJEN": "Havanın yaklaşık beşte birini oluşturan, solunumda kullanılan gaz.",
              "KARBONDİOKSİT": "Fosil yakıtlar yanınca açığa çıkan başlıca sera gazı.",
              "SERA GAZI": "Dünyadan uzaya kaçan ısıyı tutan gaz.",
              "SERA ETKİSİ": "Atmosferdeki gazların ısıyı tutarak yüzeyi ısıtması.",
              "KÜRESEL ISINMA": "Dünya ortalama sıcaklığının zamanla artması.",
              "İKLİM DEĞİŞİKLİĞİ": "Uzun dönemde hava koşullarında görülen kalıcı değişim.",
              "ASİT YAĞMURU": "Kükürt ve azot oksitlerin suyla birleşmesiyle oluşan yağış.",
              "OZON TABAKASI": "Güneşten gelen zararlı mor ötesi ışınları tutan tabaka.",
              "FOSİL YAKIT": "Kömür, petrol ve doğal gaz gibi yanınca karbondioksit veren kaynak.",
              "HAVA KİRLİLİĞİ": "Havaya zararlı gaz ve parçacıkların karışması.",
              "KÜKÜRT DİOKSİT": "Kömür yakılınca açığa çıkan, asit yağmurunun nedenlerinden biri olan gaz.",
              "EKOSİSTEM": "Canlılar ile cansız çevrenin oluşturduğu bütün."
            }
          }
        ]
      }
    ]
  }
];
