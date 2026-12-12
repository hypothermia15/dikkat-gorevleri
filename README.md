> [!TIP]
> **Sitede:** [miracbarisusta.com/dikkat-gorevleri](https://miracbarisusta.com/dikkat-gorevleri/) · **GitHub Pages (en güncel sürüm):** [**Rehberi Doğrudan Aç →**](https://hypothermia15.github.io/dikkat-gorevleri/) · **Tüm 27 Rehber:** [GitHub Ana Sayfa](https://github.com/hypothermia15#rehberler)

# Dikkat ve İnhibisyon Görevleri

[![Dikkat ve İnhibisyon Görevleri](og-image.png)](https://miracbarisusta.com/dikkat-gorevleri/)

**[Türkçe görevleri tarayıcıda aç](https://hypothermia15.github.io/dikkat-gorevleri/)**

Çocuk ve ergen psikiyatrisi asistanları, tıp ve psikoloji öğrencileri üç görevi klavyeyle veya dokunmatik ekrandaki düğmelerle deneyebilir.

| Görev | Ne yapacaksınız? | Gösterilen ölçüler | Uzunluk |
| --- | --- | --- | --- |
| [Stroop](https://hypothermia15.github.io/dikkat-gorevleri/#stroop) | Sözcüğün yazıldığı rengi seçin. `K` kırmızı, `M` mavi, `S` sarı. | Doğruluk, ortalama/ortanca süre, birey-içi değişkenlik (`SS`, `%DK`), girişim etkisi ve 24 deneme süre izi SVG | 24 deneme |
| [N-geri (N-back)](https://hypothermia15.github.io/dikkat-gorevleri/#nback) | 1-geri veya 2-geri seçin. Harf seçtiğiniz uzaklıktaki harfle aynıysa boşluk tuşuna ya da “Aynı” düğmesine basın. | İsabet, kaçırma, yanlış alarm, isabet tepki süresi, Hautus log-doğrusal `d'` ve yanıt kriteri `c`, deneme şeridi SVG | 25 harf |
| [Go/No-Go](https://hypothermia15.github.io/dikkat-gorevleri/#gonogo) | Yıldızda boşluk tuşuna ya da “Bas” düğmesine basın. Çarpıda yanıt vermeden bekleyin. | Yanlış basma (*commission*), kaçırma (*omission*), Go ort./ortanca süre, RTV (`SS`, `%DK`), `d'`, `c` ve ±1 SS bantlı 40 deneme tepki izi SVG | 40 deneme |

Aynı açık sekmede tamamlanan görevler ana sayfada **yalnızca bellek içinde tutulan** (tarayıcı depolamasına kaydedilmeyen ve sunucuya gönderilmeyen) üçlü oturum özetinde birleşir; tek tıkla eğitim notu olarak kopyalanabilir.

Görevler eğitim amaçlıdır. Sonuçları yorumlarken uygulama içindeki “Bu sayılar neden tanı koydurmaz?” bölümüne bakın.

Bu depo Anyma-exe’nin [Cognitive Arcade](https://github.com/Anyma-exe/cognitive-arcade) çalışmasının Türkçe uyarlamasıdır. [Uyarlama notları](UYARLAMA.md) görev tasarımındaki değişiklikleri açıklar. Özgün projenin İngilizce tanıtımı aşağıdadır.

---

# cognitive-arcade

> A browser-based battery of classic cognitive paradigms — playable, open-source, and grounded in experimental psychology.

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)
![Field](https://img.shields.io/badge/Field-Cognitive%20Psychology-blueviolet?style=flat-square)
![Status](https://img.shields.io/badge/status-live-brightgreen?style=flat-square)

🎮 **[Play it here →](https://anyma-exe.github.io/cognitive-arcade/)**

---

## What this is

**cognitive-arcade** implements three landmark paradigms from cognitive psychology in a lightweight, browser-based format. No installation, no account — just open and run.

The goal: bridge the gap between *theoretical models* of attention and inhibition and *accessible, interactive tools* that anyone can use.

---

## Tasks included

### 🎨 Stroop Test
Measures **selective attention and cognitive interference**. Participants must name the ink color of a word while ignoring its semantic content — a conflict that reliably taxes executive function.

*Based on: Stroop, J.R. (1935). Studies of interference in serial verbal reactions.*

### 🔢 N-Back
Measures **working memory and information updating**. Participants monitor a sequence and respond when the current stimulus matches the one presented N steps earlier.

*Based on: Kirchner, W.K. (1958). Age differences in short-term retention of rapidly changing information.*

### 🛑 Go/No-Go
Measures **inhibitory control**. Participants respond to target stimuli and withhold responses to non-targets — isolating the ability to suppress a prepotent motor response.

*Based on: Donders, F.C. (1868). On the speed of mental processes.*

---

## Why these tasks?

Stroop, N-Back, and Go/No-Go are among the **most replicated paradigms** in cognitive neuroscience. Together they cover three core components of executive function:

```
Selective attention      →  Stroop
Working memory updating  →  N-Back
Inhibitory control       →  Go/No-Go
```

Making them freely accessible and runnable in a browser is a small step toward more open, ecological cognitive research.

---

## Stack

| Layer | Technology |
|---|---|
| Language | Vanilla JavaScript (ES6+) |
| Styling | CSS3 |
| Deployment | GitHub Pages |

---

## Author

**Anyma Ali Msa** — L2 Psychology student, computational neuroscience enthusiast  
📩 [anymaa@icloud.com](mailto:anymaa@icloud.com)

---

## License

MIT — see [LICENSE](LICENSE) for details. Upstream software license: [LICENSE](LICENSE) (MIT, Anyma-exe); copyright notice for the Turkish clinical adaptation: [NOTICE.md](NOTICE.md).

---

<sub>Part of a broader exploration into open, browser-based cognitive assessment tools. See also: <a href="https://github.com/Anyma-exe/neural-track">neural-track</a> · <a href="https://github.com/Anyma-exe/attention-flow">attention-flow</a></sub>
