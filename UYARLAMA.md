# Türkçe uyarlama

Bu depo, Anyma-exe'nin [Cognitive Arcade](https://github.com/Anyma-exe/cognitive-arcade) çalışmasının (MIT lisansı) Türkçe uyarlamasıdır. Özgün telif bildirimi `LICENSE` dosyasında aynen durur; Türkçe uyarlamanın telif bildirimi `NOTICE.md` dosyasındadır.

Uyarlayan: Doç. Dr. Miraç Barış Usta (çocuk ve ergen psikiyatrisi).

Hedef kitle: çocuk ve ergen psikiyatrisi asistanları, tıp ve psikoloji öğrencileri. Amaç, üç klasik görevin neyi ölçtüğünü ve sonuçlarının neden tanı koydurmadığını deneyerek göstermek.

## Özgün eserden farklar

Uyarlama çeviriden ibaret değildir; görevlerin işleyişi de değişti.

| Konu | Özgün eser | Bu sürüm |
|---|---|---|
| Dil | İngilizce arayüz | Türkçe |
| Yanıt | Yalnızca klavye | Klavye ve dokunmatik düğmeler |
| Stroop: renkler | Kırmızı, mavi, yeşil | Kırmızı, mavi, sarı (kırmızı-yeşil karışmasın diye) |
| Stroop: tuşlar | Yeşil için tanımlı tuş (G) ile dinlenen tuş (V) farklıydı; yeşil yanıtlanamıyordu | K, M, S; fiziksel tuş koduyla okunur |
| Stroop: denemeler | 20 deneme, sözcük ve renk rastgele | 24 deneme: 12 uyumlu, 12 uyumsuz, karışık sırada |
| Stroop: sonuç | Genel doğruluk ve ortalama süre | Uyumlu ve uyumsuz ayrı; ortalama ve ortanca süre, birey-içi tepki süresi değişkenliği (SS, %DK), girişim etkisi ve 24 denemelik tepki süresi izi SVG |
| N-geri | Yalnızca 1-geri; hedef harf parlayarak belli ediliyordu | 1-geri ve 2-geri; ipucu yok; yanıt denemeyi kısaltmaz; isabet tepki süresi ile Hautus (1995) log-doğrusal düzeltmeli ayırt edilebilirlik (`d'`) ve yanıt kriteri (`c`) |
| Go/No-Go | 30 deneme, her denemede %70 olasılıkla Go | 40 deneme: 30 Go, 10 No-Go; ilk üç deneme Go, No-Go art arda gelmez; denemeler arası süre değişken; ortalama/ortanca süre, birey-içi değişkenlik (RTV: SS, %DK), `d'`, `c` ve ±1 SS bantlı 40 deneme tepki izi SVG |
| Oturum özeti ve doğrudan bağlantı | Yok | Yalnızca açık sekme belleğinde tutulan (`localStorage` kullanmayan) 3 görevlik eğitim özeti, panoya kopyalama ve `#stroop`, `#nback`, `#gonogo` doğrudan bağlantıları |
| Sonuç yorumu | Eşiklere göre "mükemmel / ortalama / belirgin" etiketleri | Etiket yok; sayının ne anlama geldiği ve sınırı yazılır |
| Açıklamalar | Yok | Her görev için "Görev hakkında", ana sayfada "Bu sayılar neden tanı koydurmaz?" ve kaynaklar |
| Dosyalar | `page2.html`, `package.json` | Kullanılmadıkları için çıkarıldı |

Özgün eserdeki eşik etiketleri (örneğin "600 ms altı mükemmel") kaldırıldı, çünkü bu eşikleri destekleyen bir norm çalışması gösterilmemişti.

## Kaynaklar

24 Kasım 2026'da on birinci kaynak eklendi: Buitelaar ve Newcorn 2026 (doi:10.1056/NEJMcp2516040, künye PubMed kaydıyla doğrulandı). Dört alanlı sınıflama makaledeki şekilden alındı; şekil uyarlayanın paylaştığı ekran görüntüsünden okundu, tam metin okunmadı.

Sayfadaki ilk on kaynaktan dokuzunun künyesi ve başlığı Kasım 2026'da PubMed kayıtlarıyla doğrulandı. Stroop (1935) PubMed'de dizinlenmediği için DOI verilmedi; künyesi yaygın atıf biçimiyle yazıldı ve tam metnin açık erişimli kopyasına bağlantı kondu.

Sayfadaki sayısal aktarımlar (Willcutt 2005: etki büyüklüğü 0,46-0,69, 83 çalışma; Wright 2014: 318 çalışma, 11 bozukluk; Hedge 2018: güvenirlik 0-0,82) ilgili makalelerin PubMed özetlerinden alındı.

7 Aralık 2026'da üç yöntem ve meta-analiz kaynağı daha eklendi:
- **Hautus 1995** (`doi:10.3758/BF03203619`): uç isabet ve yanlış alarm oranlarında (`0` veya `1`) sonsuz *z* değeri oluşmaması için her hücreye `0,5` ekleyen log-doğrusal düzeltme (`(isabet + 0,5) / (hedef + 1)` ve `(yanlış alarm + 0,5) / (hedef dışı + 1)`).
- **Stanislaw ve Todorov 1999** (`doi:10.3758/BF03207704`): sinyal saptama kuramında ayırt edilebilirlik (`d' = z(H) - z(FA)`) ve yanıt kriteri (`c = -0,5 × [z(H) + z(FA)]`) hesaplaması.
- **Kofler ve ark. 2013** (`doi:10.1016/j.cpr.2013.06.001`, PubMed özeti doğrulandı): 319 çalışmalık meta-analizde DEHB'li çocuk/ergenlerde tipik gelişen akranlara göre birey-içi tepki süresi değişkenliği (`Hedges g = 0,76`; erişkinlerde `0,46`) ve diğer klinik kontrol gruplarıyla karşılaştırmada özgüllüğün düşmesi (`çocuklarda g = 0,25`, erişkinlerde farksız).

## Uyarı

Bu sayfa eğitim amaçlıdır. Görevler kısaltılmıştır, norm verisi yoktur, tepki süreleri tarayıcı ve ekran gecikmesini içerir. Tanı, tarama ya da izlem için kullanılamaz. Hiçbir veri kaydedilmez ya da gönderilmez. 7 Aralık 2026'da ilk ekrana *"Bu ne · Kimin için · Nasıl kullanılır ve sınırlar"* pusulası ve `≥ 42px` mobil dokunma alanı iyileştirmesi eklendi.

### 11 Aralık 2026 — Ruhsal Gelişim Atlası Bilimsel Eki ve GitHub Pro Yönetişimi
- Özgün etkileşimli deneyime dokunmadan izole `atlas-bilim.css`, `atlas-veri.js` ve `atlas-bilim.js` modülü eklendi.
- Açık / Sepya / Koyu okuma temaları, `A− / Aa / A+` yazı ölçeği, `/` ve `Ctrl+K` anlık arama, 5 gelişimsel/nörobiyolojik derinlik kartı, 3 kurgusal ÇRS eğitim vakası ve **20 PubMed/Crossref doğrulamalı DOI** kütüphanesi bütünleştirildi.
- `.github/CODEOWNERS`, `.github/copilot-instructions.md` ve otomatik bütünlük doğrulama CI akışı (`.github/workflows/dogrulama.yml`) eklendi.
