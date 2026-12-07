// ============================================
// Dikkat ve İnhibisyon Görevleri — script.js
// Özgün eser: Cognitive Arcade, Anyma-exe (2026), MIT lisansı.
// Türkçe uyarlama: Doç. Dr. Miraç Barış Usta. Değişiklikler UYARLAMA.md dosyasında.
// Hiçbir veri kaydedilmez ya da gönderilmez.
// ============================================
"use strict";

// --- TEMA (AÇIK / SEPYA / KOYU) VE YAZI ÖLÇEĞİ (Aa) ---
const TERCIH_KEY = "dikkat-gorevleri-tercih-v1";
const TEMA_RENK = { light: "#f7f4ed", sepia: "#f1e8d6", dark: "#131626" };
const OLCEKLER = [1, 1.1, 1.2];
let aktifTema = "dark";
let aktifOlcek = 1;

function tercihOku() {
  try { return JSON.parse(localStorage.getItem(TERCIH_KEY) || "{}") || {}; } catch { return {}; }
}
function tercihYaz() {
  try { localStorage.setItem(TERCIH_KEY, JSON.stringify({ tema: aktifTema, olcek: aktifOlcek })); } catch {}
}
function temaUygula(t) {
  aktifTema = (t === "light" || t === "sepia" || t === "dark") ? t : "dark";
  document.documentElement.setAttribute("data-tema", aktifTema);
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", TEMA_RENK[aktifTema]);
  for (const b of document.querySelectorAll("[data-tema]")) {
    b.setAttribute("aria-pressed", String(b.dataset.tema === aktifTema));
  }
  tercihYaz();
}
function olcekUygula(v) {
  aktifOlcek = OLCEKLER.includes(Number(v)) ? Number(v) : 1;
  document.documentElement.style.setProperty("--yazi-olcek", String(aktifOlcek));
  const btn = document.getElementById("yazi-btn");
  if (btn) {
    btn.classList.toggle("olcekli", aktifOlcek > 1);
    btn.title = `Yazı boyutu: %${Math.round(aktifOlcek * 100)}`;
  }
  tercihYaz();
}
{
  const kayit = tercihOku();
  temaUygula(kayit.tema || "dark");
  olcekUygula(kayit.olcek || 1);
  for (const b of document.querySelectorAll("[data-tema]")) {
    b.addEventListener("click", () => temaUygula(b.dataset.tema));
  }
  const yb = document.getElementById("yazi-btn");
  if (yb) {
    yb.addEventListener("click", () => {
      const i = OLCEKLER.indexOf(aktifOlcek);
      olcekUygula(OLCEKLER[(i + 1) % OLCEKLER.length]);
    });
  }
}

function ilerlemeYaz(id, oran) {
  const el = document.getElementById(id);
  if (el) el.style.width = `${Math.max(0, Math.min(100, Math.round(oran * 100)))}%`;
}

// --- EKRANLAR ARASI GEÇİŞ ---

const menuPrincipal = document.getElementById("menu-principal");
const jeuStroop     = document.getElementById("jeu-stroop");
const jeuNback      = document.getElementById("jeu-nback");
const jeuGonogo     = document.getElementById("jeu-gonogo");

function afficherEcran(ecran) {
  durdurHepsi();
  for (const e of [menuPrincipal, jeuStroop, jeuNback, jeuGonogo]) e.classList.add("cache");
  ecran.classList.remove("cache");
  window.scrollTo(0, 0);
}

// Bir görevi açarken her seferinde giriş ekranından başla
function gorevAc(jeu, accueil, ecranJeu, resultats) {
  accueil.classList.remove("cache");
  ecranJeu.classList.add("cache");
  resultats.classList.add("cache");
  afficherEcran(jeu);
}

function auHasard(tableau) {
  return tableau[Math.floor(Math.random() * tableau.length)];
}

function karistir(tableau) {
  const t = tableau.slice();
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t;
}

function ortalama(dizi) {
  return dizi.length ? Math.round(dizi.reduce((a, b) => a + b, 0) / dizi.length) : null;
}

function ortanca(dizi) {
  if (!dizi.length) return null;
  const s = dizi.slice().sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 !== 0 ? s[mid] : Math.round((s[mid - 1] + s[mid]) / 2);
}

// Birey-içi tepki süresi değişkenliği (RTV): örneklem standart sapması (SS) ve değişkenlik katsayısı (%DK = SS / ortalama)
function rtvOzeti(dizi) {
  if (dizi.length < 2) return { ss: null, dk: null, metin: "en az 2 doğru yanıt gerekir" };
  const mean = dizi.reduce((a, b) => a + b, 0) / dizi.length;
  const sumSq = dizi.reduce((acc, x) => acc + (x - mean) * (x - mean), 0);
  const sd = Math.sqrt(sumSq / (dizi.length - 1));
  const ss = Math.round(sd);
  const dk = mean > 0 ? Math.round((sd / mean) * 100) : null;
  return {
    ss,
    dk,
    metin: dk !== null ? `${ss} ms (%${dk} DK)` : `${ss} ms`
  };
}

function trSayi(v, hane = 2) {
  return v.toFixed(hane).replace(".", ",");
}

function isaretliTr(v, hane = 2) {
  const yuvar = Number(v.toFixed(hane));
  if (Object.is(yuvar, -0) || yuvar === 0) return (0).toFixed(hane).replace(".", ",");
  return (yuvar > 0 ? "+" : "") + trSayi(yuvar, hane);
}

// Ters standart normal birikimli dağılım (Acklam rasyonel yaklaşımı, |hata| < 1.2e-9)
function normTers(p) {
  const a1 = -39.69683028665376, a2 = 220.9460984245205, a3 = -275.9285104469687,
        a4 = 138.3577518672690,  a5 = -30.66479806614716, a6 = 2.506628277459239;
  const b1 = -54.47609879822406, b2 = 161.5858368580409, b3 = -155.6989798598866,
        b4 = 66.80131188771972,  b5 = -13.28068155288572;
  const c1 = -0.007784894002430293, c2 = -0.3223964580411365, c3 = -2.400758277161838,
        c4 = -2.549732539343734,    c5 = 4.374664141464968,   c6 = 2.938163982698783;
  const d1 = 0.007784695709041462,  d2 = 0.3224671290700398,  d3 = 2.445134137142996,
        d4 = 3.754408661907416;
  const pLow = 0.02425, pHigh = 1 - pLow;
  const qP = Math.min(1 - 1e-12, Math.max(1e-12, p));
  if (qP < pLow) {
    const q = Math.sqrt(-2 * Math.log(qP));
    return (((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) /
           ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
  }
  if (qP <= pHigh) {
    const q = qP - 0.5;
    const r = q * q;
    return (((((a1 * r + a2) * r + a3) * r + a4) * r + a5) * r + a6) * q /
           (((((b1 * r + b2) * r + b3) * r + b4) * r + b5) * r + 1);
  }
  const q = Math.sqrt(-2 * Math.log(1 - qP));
  return -(((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) /
          ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
}

// Sinyal saptama kuramı: Hautus (1995) log-doğrusal düzeltmesiyle d' ve yanıt kriteri c (Stanislaw ve Todorov 1999)
function sinyalSaptama(isabetSayi, hedefToplam, yanlisAlarmSayi, hedefDisiToplam) {
  const h = (isabetSayi + 0.5) / (hedefToplam + 1);
  const fa = (yanlisAlarmSayi + 0.5) / (hedefDisiToplam + 1);
  const zH = normTers(h);
  const zFa = normTers(fa);
  const dPrime = zH - zFa;
  const kriterC = -0.5 * (zH + zFa);
  const yon = Math.abs(kriterC) < 0.15
    ? "dengeli eşik"
    : (kriterC < 0 ? "yanıt verme yönlü eşik" : "bekleme yönlü eşik");
  return {
    h,
    fa,
    dPrime,
    kriterC,
    dPrimeMetin: trSayi(dPrime, 2),
    kriterKisa: isaretliTr(kriterC, 2),
    kriterMetin: `${isaretliTr(kriterC, 2)} (${yon})`
  };
}

// Yalnızca açık sekme belleğinde tutulan 3 görevlik oturum özeti (localStorage'a yazılmaz)
const oturumOzeti = { stroop: null, nback: null, gonogo: null };

function oturumGuncelle() {
  const gorevler = [
    ["stroop", "Stroop (girişim denetimi)", "btn-stroop", "rozet-stroop"],
    ["nback",  "N-geri (çalışma belleği güncelleme)", "btn-nback", "rozet-nback"],
    ["gonogo", "Go/No-Go (tepki inhibisyonu ve RTV)", "btn-gonogo", "rozet-gonogo"]
  ];
  let tamamSayi = 0;
  const satirlar = [];
  for (const [anahtar, baslik, btnId, rozetId] of gorevler) {
    const deger = oturumOzeti[anahtar];
    const denendi = Boolean(deger);
    if (denendi) tamamSayi++;
    const btn = document.getElementById(btnId);
    const rozet = document.getElementById(rozetId);
    if (btn) btn.classList.toggle("denendi", denendi);
    if (rozet) rozet.classList.toggle("cache", !denendi);
    satirlar.push([baslik, deger || "Henüz denenmedi"]);
  }
  const panel = document.getElementById("oturum-ozet");
  const sayac = document.getElementById("oturum-sayac");
  if (sayac) sayac.textContent = `${tamamSayi} / 3 görev`;
  if (panel) panel.classList.toggle("cache", tamamSayi === 0);
  if (tamamSayi > 0 && document.getElementById("tablo-oturum")) {
    tabloYaz("tablo-oturum", satirlar);
  }
}

function oturumKaydet(anahtar, metin) {
  oturumOzeti[anahtar] = metin;
  oturumGuncelle();
}

function ms(v) {
  return v === null ? "ölçülemedi" : v + " ms";
}

function yuzde(pay, payda) {
  return payda > 0 ? Math.round((pay / payda) * 100) : 0;
}

// Sonuç tablosu: [etiket, değer] satırları
function tabloYaz(id, satirlar) {
  const tbody = document.getElementById(id);
  tbody.textContent = "";
  for (const [etiket, deger] of satirlar) {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    const td = document.createElement("td");
    th.scope = "row";
    th.textContent = etiket;
    td.textContent = deger;
    tr.append(th, td);
    tbody.append(tr);
  }
}

function geriBildirim(el, metin, sinif) {
  el.textContent = metin;
  el.className = "geri" + (sinif ? " " + sinif : "");
}

// ============================================
// STROOP
// ============================================

const COULEURS = [
  { nom: "KIRMIZI", sinif: "ink-k", touche: "k" },
  { nom: "MAVİ",    sinif: "ink-m", touche: "m" },
  { nom: "SARI",    sinif: "ink-s", touche: "s" }
];
const NOMBRE_ESSAIS_STROOP = 24; // 12 uyumlu + 12 uyumsuz

let listeStroop      = [];
let essaiStroop      = 0;
let tempsDebutStroop = 0;
let enAttenteStroop  = false;
let resultatsStroop  = [];
let timerStroop      = null;

const ecranAccueilStroop   = document.getElementById("ecran-accueil-stroop");
const ecranJeuStroop       = document.getElementById("ecran-jeu-stroop");
const ecranResultatsStroop = document.getElementById("ecran-resultats-stroop");
const motAffiche           = document.getElementById("mot-affiche");
const feedbackStroop       = document.getElementById("feedback-stroop");
const compteurStroop       = document.getElementById("compteur-stroop");

// Dengeli liste: her renk 4 kez uyumlu, 4 kez uyumsuz (iki öteki sözcükle ikişer kez)
function listeStroopKur() {
  const liste = [];
  for (const couleur of COULEURS) {
    for (let i = 0; i < 4; i++) liste.push({ mot: couleur.nom, couleur, type: "uyumlu" });
    for (const autre of COULEURS) {
      if (autre === couleur) continue;
      for (let i = 0; i < 2; i++) liste.push({ mot: autre.nom, couleur, type: "uyumsuz" });
    }
  }
  return karistir(liste);
}

function nouvelEssaiStroop() {
  const essai = listeStroop[essaiStroop];
  motAffiche.textContent     = essai.mot;
  motAffiche.className       = essai.couleur.sinif;
  compteurStroop.textContent = `Deneme ${essaiStroop + 1} / ${NOMBRE_ESSAIS_STROOP}`;
  ilerlemeYaz("prog-stroop", (essaiStroop + 1) / NOMBRE_ESSAIS_STROOP);
  geriBildirim(feedbackStroop, "");
  tempsDebutStroop = performance.now();
  enAttenteStroop  = true;
}

function traiterReponseStroop(toucheAppuyee) {
  if (!enAttenteStroop) return;
  enAttenteStroop = false;

  const tempsReaction = Math.round(performance.now() - tempsDebutStroop);
  const essai   = listeStroop[essaiStroop];
  const correct = (toucheAppuyee === essai.couleur.touche);

  geriBildirim(feedbackStroop, correct ? "Doğru" : "Yanlış", correct ? "ok" : "hata");
  resultatsStroop.push({ type: essai.type, correct, tempsReaction });

  essaiStroop++;
  motAffiche.textContent = "";
  timerStroop = setTimeout(
    essaiStroop >= NOMBRE_ESSAIS_STROOP ? afficherResultatsStroop : nouvelEssaiStroop,
    600
  );
}

function afficherResultatsStroop() {
  ecranJeuStroop.classList.add("cache");
  ecranResultatsStroop.classList.remove("cache");

  const uyumlu  = resultatsStroop.filter(r => r.type === "uyumlu");
  const uyumsuz = resultatsStroop.filter(r => r.type === "uyumsuz");
  const dogruUyumlu = uyumlu.filter(r => r.correct);
  const dogruUyumsuz = uyumsuz.filter(r => r.correct);
  const rtU = dogruUyumlu.map(r => r.tempsReaction);
  const rtUs = dogruUyumsuz.map(r => r.tempsReaction);
  const trU = ortalama(rtU);
  const trUs = ortalama(rtUs);
  const medU = ortanca(rtU);
  const medUs = ortanca(rtUs);
  const rtvU = rtvOzeti(rtU);
  const rtvUs = rtvOzeti(rtUs);
  const fark = (trU !== null && trUs !== null) ? trUs - trU : null;

  tabloYaz("tablo-stroop", [
    ["Uyumlu denemeler: doğru",  `${dogruUyumlu.length} / ${uyumlu.length} (%${yuzde(dogruUyumlu.length, uyumlu.length)})`],
    ["Uyumsuz denemeler: doğru", `${dogruUyumsuz.length} / ${uyumsuz.length} (%${yuzde(dogruUyumsuz.length, uyumsuz.length)})`],
    ["Uyumlu: ortalama / ortanca süre",  trU === null ? "ölçülemedi" : `${ms(trU)} / ${ms(medU)}`],
    ["Uyumsuz: ortalama / ortanca süre", trUs === null ? "ölçülemedi" : `${ms(trUs)} / ${ms(medUs)}`],
    ["Uyumlu: değişkenlik — RTV (SS, %DK)", rtvU.metin],
    ["Uyumsuz: değişkenlik — RTV (SS, %DK)", rtvUs.metin],
    ["Girişim etkisi (uyumsuz − uyumlu ort.)", fark === null ? "hesaplanamadı" : (fark > 0 ? "+" : "") + fark + " ms"]
  ]);

  const gEl = document.getElementById("grafik-stroop");
  if (gEl) {
    const maks = Math.max(400, trU || 0, trUs || 0, medU || 0, medUs || 0);
    const wU = trU ? Math.max(18, Math.round((trU / maks) * 260)) : 0;
    const wUs = trUs ? Math.max(18, Math.round((trUs / maks) * 260)) : 0;
    const xMedU = medU ? 150 + Math.min(260, Math.round((medU / maks) * 260)) : null;
    const xMedUs = medUs ? 150 + Math.min(260, Math.round((medUs / maks) * 260)) : null;
    const deltaStr = fark === null ? "—" : (fark > 0 ? `+${fark} ms girişim` : `${fark} ms`);

    const dogruRts = resultatsStroop.filter(r => r.correct).map(r => r.tempsReaction);
    const minRt = dogruRts.length ? Math.max(100, Math.min(...dogruRts) - 40) : 250;
    const maxRt = dogruRts.length ? Math.max(minRt + 200, Math.max(...dogruRts) + 40) : 1200;
    const xIz = i => Math.round(38 + (i / Math.max(1, resultatsStroop.length - 1)) * 444);
    const yIz = rt => Math.round(196 - ((Math.min(maxRt, Math.max(minRt, rt)) - minRt) / (maxRt - minRt)) * 54);
    const cizgiNoktalari = [];
    const isaretler = resultatsStroop.map((r, i) => {
      const cx = xIz(i);
      if (!r.correct) {
        return `<text x="${cx}" y="145" text-anchor="middle" fill="var(--hata)" font-size="11" font-weight="800">✕</text>`;
      }
      const cy = yIz(r.tempsReaction);
      cizgiNoktalari.push(`${cx},${cy}`);
      const renk = r.type === "uyumlu" ? "var(--ok)" : "var(--vurgu)";
      return `<circle cx="${cx}" cy="${cy}" r="3.2" fill="${renk}"/>`;
    }).join("");
    const izCizgi = cizgiNoktalari.length >= 2
      ? `<polyline points="${cizgiNoktalari.join(" ")}" fill="none" stroke="var(--soluk)" stroke-opacity="0.45" stroke-width="1.5"/>`
      : "";

    gEl.innerHTML = `
      <svg viewBox="0 0 500 212" role="img" aria-label="Stroop uyumlu ve uyumsuz tepki süresi karşılaştırması ve 24 denemelik süre izi">
        <text x="8" y="20" fill="var(--soluk)" font-size="11.5" font-weight="700">TEPKİ SÜRESİ KARŞILAŞTIRMASI (çizgi: ortanca)</text>
        <text x="492" y="20" text-anchor="end" fill="var(--vurgu)" font-size="12" font-weight="700">${deltaStr}</text>
        <text x="8" y="54" fill="var(--metin)" font-size="13" font-weight="600">Uyumlu (%${yuzde(dogruUyumlu.length, uyumlu.length)})</text>
        <rect x="150" y="38" width="260" height="22" rx="6" fill="var(--kart-2)"/>
        <rect x="150" y="38" width="${wU}" height="22" rx="6" fill="var(--ok)"/>
        ${xMedU !== null ? `<line x1="${xMedU}" y1="35" x2="${xMedU}" y2="63" stroke="var(--metin)" stroke-width="2"/>` : ""}
        <text x="420" y="54" fill="var(--metin)" font-size="13" font-weight="700">${ms(trU)}</text>
        <text x="8" y="96" fill="var(--metin)" font-size="13" font-weight="600">Uyumsuz (%${yuzde(dogruUyumsuz.length, uyumsuz.length)})</text>
        <rect x="150" y="80" width="260" height="22" rx="6" fill="var(--kart-2)"/>
        <rect x="150" y="80" width="${wUs}" height="22" rx="6" fill="var(--vurgu)"/>
        ${xMedUs !== null ? `<line x1="${xMedUs}" y1="77" x2="${xMedUs}" y2="105" stroke="var(--metin)" stroke-width="2"/>` : ""}
        <text x="420" y="96" fill="var(--metin)" font-size="13" font-weight="700">${ms(trUs)}</text>
        <line x1="8" y1="116" x2="492" y2="116" stroke="var(--cizgi)" stroke-width="1"/>
        <text x="8" y="132" fill="var(--soluk)" font-size="10.8" font-weight="700">24 DENEME SÜRE İZİ (yeşil: uyumlu · pembe: uyumsuz · ✕: hatalı)</text>
        <text x="32" y="146" text-anchor="end" fill="var(--soluk)" font-size="9.5">${maxRt}</text>
        <text x="32" y="199" text-anchor="end" fill="var(--soluk)" font-size="9.5">${minRt}</text>
        <rect x="36" y="138" width="450" height="62" rx="6" fill="var(--kart-2)" fill-opacity="0.45"/>
        ${izCizgi}
        ${isaretler}
      </svg>`;
  }

  oturumKaydet(
    "stroop",
    `Girişim: ${fark === null ? "hesaplanamadı" : (fark > 0 ? "+" : "") + fark + " ms"} · Doğru: ${dogruUyumlu.length}/${uyumlu.length} uyumlu, ${dogruUyumsuz.length}/${uyumsuz.length} uyumsuz · Uyumsuz ort. ${ms(trUs)} (RTV: ${rtvUs.metin})`
  );

  let yorum = "Her iki koşulda da en az bir doğru yanıt gerektiği için süre farkı hesaplanamadı.";
  if (fark !== null) {
    yorum = fark === 0
      ? "Bu oturumda iki koşulun milisaniyeye yuvarlanmış ortalamaları eşitti."
      : `Bu oturumda uyumsuz denemelerde ortalama tepki süreniz ${Math.abs(fark)} ms daha ${fark > 0 ? "uzundu" : "kısaydı"}.`;
  }
  const dayanak = `Tepki süresi hesabına uyumlu denemelerde ${dogruUyumlu.length}, uyumsuz denemelerde ${dogruUyumsuz.length} doğru yanıt girdi. Tek bir dalgınlık denemesi ortalamayı yukarı çekebildiği için ortanca ve birey-içi değişkenlik (SS, %DK) birlikte verilmiştir.`;
  document.getElementById("diagnostic-stroop").textContent = yorum + " " + dayanak;
}

function demarrerStroop() {
  clearTimeout(timerStroop);
  listeStroop     = listeStroopKur();
  essaiStroop     = 0;
  resultatsStroop = [];

  ecranAccueilStroop.classList.add("cache");
  ecranResultatsStroop.classList.add("cache");
  ecranJeuStroop.classList.remove("cache");

  motAffiche.textContent = "";
  geriBildirim(feedbackStroop, "");
  compteurStroop.textContent = "Hazır olun";
  timerStroop = setTimeout(nouvelEssaiStroop, 1000);
}

document.getElementById("bouton-start-stroop").addEventListener("click", demarrerStroop);
document.getElementById("bouton-restart-stroop").addEventListener("click", demarrerStroop);
// pointerdown: dokunmatik ekranda tıklama gecikmesi tepki süresine eklenmesin; click klavyeyle etkinleştirme içindir
for (const olay of ["pointerdown", "click"]) {
  document.getElementById("dugmeler-stroop").addEventListener(olay, e => {
    const b = e.target.closest("button[data-touche]");
    if (b) traiterReponseStroop(b.dataset.touche);
  });
}

// ============================================
// N-GERİ
// ============================================

// Türkçe klavyede ve seslendirmede karışmayan sessiz harfler
const LETTRES             = ["B", "D", "F", "H", "K", "M", "R", "T"];
const NOMBRE_ESSAIS_NBACK = 25;
const DUREE_LETTRE        = 1500; // harfin ekranda kalma ve yanıt süresi
const DUREE_PAUSE         = 700;

let nSeviye         = 1;
let diziNback       = [];
let essaiNback      = 0;
let enAttenteNback  = false;
let aRepondu        = false;
let tempsDebutNback = 0;
let tempsRepNback   = null;
let timerNback      = null;
let resultatsNback  = [];

const ecranAccueilNback   = document.getElementById("ecran-accueil-nback");
const ecranJeuNback       = document.getElementById("ecran-jeu-nback");
const ecranResultatsNback = document.getElementById("ecran-resultats-nback");
const lettrAffichee       = document.getElementById("lettre-affichee");
const feedbackNback       = document.getElementById("feedback-nback");
const compteurNback       = document.getElementById("compteur-nback");

// Hedeflerin yaklaşık üçte biri: konumları önceden seçilir, dizi ona göre üretilir
function diziNbackKur(n) {
  const uygun = [];
  for (let i = n; i < NOMBRE_ESSAIS_NBACK; i++) uygun.push(i);
  const hedefler = new Set(karistir(uygun).slice(0, Math.round(uygun.length * 0.33)));
  const dizi = [];
  for (let i = 0; i < NOMBRE_ESSAIS_NBACK; i++) {
    if (hedefler.has(i)) {
      dizi.push({ lettre: dizi[i - n].lettre, estCible: true });
    } else {
      let lettre;
      do { lettre = auHasard(LETTRES); } while (i >= n && lettre === dizi[i - n].lettre);
      dizi.push({ lettre, estCible: false });
    }
  }
  return dizi;
}

function nouvelEssaiNback() {
  if (essaiNback >= NOMBRE_ESSAIS_NBACK) {
    afficherResultatsNback();
    return;
  }
  lettrAffichee.textContent = diziNback[essaiNback].lettre;
  geriBildirim(feedbackNback, "");
  aRepondu        = false;
  tempsRepNback   = null;
  tempsDebutNback = performance.now();
  enAttenteNback  = true;
  compteurNback.textContent = `Harf ${essaiNback + 1} / ${NOMBRE_ESSAIS_NBACK}`;
  ilerlemeYaz("prog-nback", (essaiNback + 1) / NOMBRE_ESSAIS_NBACK);
  if (essaiNback < nSeviye) geriBildirim(feedbackNback, "Bu harfi aklınızda tutun. Henüz karşılaştırma yok.");
  timerNback = setTimeout(evaluerReponseNback, DUREE_LETTRE);
}

function reponseNback() {
  if (!enAttenteNback || aRepondu || essaiNback < nSeviye) return;
  aRepondu = true;
  tempsRepNback = Math.round(performance.now() - tempsDebutNback);
  const estCible = diziNback[essaiNback].estCible;
  geriBildirim(feedbackNback, estCible ? "Doğru" : "Yanlış alarm", estCible ? "ok" : "hata");
}

function evaluerReponseNback() {
  enAttenteNback = false;
  const estCible = diziNback[essaiNback].estCible;
  lettrAffichee.textContent = "";
  if (estCible && !aRepondu) geriBildirim(feedbackNback, "Kaçtı", "uyar");

  if (essaiNback >= nSeviye) resultatsNback.push({ estCible, aRepondu, tempsReaction: tempsRepNback });
  essaiNback++;
  timerNback = setTimeout(nouvelEssaiNback, DUREE_PAUSE);
}

function afficherResultatsNback() {
  ecranJeuNback.classList.add("cache");
  ecranResultatsNback.classList.remove("cache");

  const cibles       = resultatsNback.filter(r => r.estCible);
  const nonCibles    = resultatsNback.filter(r => !r.estCible);
  const isabet       = cibles.filter(r => r.aRepondu).length;
  const yanlisAlarm  = nonCibles.filter(r => r.aRepondu).length;
  const isabetRts    = cibles.filter(r => r.aRepondu && r.tempsReaction !== null).map(r => r.tempsReaction);
  const trIs         = ortalama(isabetRts);
  const medIs        = ortanca(isabetRts);
  const sdtN         = sinyalSaptama(isabet, cibles.length, yanlisAlarm, nonCibles.length);

  tabloYaz("tablo-nback", [
    ["Düzey", `${nSeviye}-geri`],
    ["Puanlanan karşılaştırmalar", `${resultatsNback.length} / ${diziNback.length} harf`],
    ["İsabet (yakalanan hedef)", `${isabet} / ${cibles.length} (%${yuzde(isabet, cibles.length)})`],
    ["Kaçırılan hedef", `${cibles.length - isabet} / ${cibles.length}`],
    ["Yanlış alarm (hedef olmayana yanıt)", `${yanlisAlarm} / ${nonCibles.length} (%${yuzde(yanlisAlarm, nonCibles.length)})`],
    ["İsabet: ortalama / ortanca tepki süresi", trIs === null ? "ölçülemedi" : `${ms(trIs)} / ${ms(medIs)}`],
    ["Ayırt edilebilirlik (d', log-doğrusal)", sdtN.dPrimeMetin],
    ["Yanıt kriteri / eğilimi (c)", sdtN.kriterMetin]
  ]);

  const gN = document.getElementById("grafik-nback");
  if (gN) {
    const pIs = yuzde(isabet, cibles.length);
    const pYa = yuzde(yanlisAlarm, nonCibles.length);
    const segW = Math.floor(460 / Math.max(1, resultatsNback.length));
    const strip = resultatsNback.map((r, idx) => {
      const col = r.estCible
        ? (r.aRepondu ? "var(--ok)" : "var(--uyar)")
        : (r.aRepondu ? "var(--hata)" : "var(--cizgi)");
      return `<rect x="${20 + idx * segW}" y="122" width="${Math.max(4, segW - 2)}" height="14" rx="3" fill="${col}"/>`;
    }).join("");
    gN.innerHTML = `
      <svg viewBox="0 0 500 152" role="img" aria-label="N-geri isabet, yanlış alarm ve sinyal saptama görselleştirmesi">
        <text x="20" y="20" fill="var(--soluk)" font-size="11.5" font-weight="700">İSABET ORANI</text>
        <rect x="20" y="28" width="210" height="16" rx="8" fill="var(--kart-2)"/>
        <rect x="20" y="28" width="${Math.round(pIs * 2.1)}" height="16" rx="8" fill="var(--ok)"/>
        <text x="230" y="20" text-anchor="end" fill="var(--ok)" font-size="13" font-weight="700">%${pIs}</text>
        <text x="270" y="20" fill="var(--soluk)" font-size="11.5" font-weight="700">YANLIŞ ALARM</text>
        <rect x="270" y="28" width="210" height="16" rx="8" fill="var(--kart-2)"/>
        <rect x="270" y="28" width="${Math.round(pYa * 2.1)}" height="16" rx="8" fill="var(--hata)"/>
        <text x="480" y="20" text-anchor="end" fill="var(--hata)" font-size="13" font-weight="700">%${pYa}</text>
        <text x="20" y="72" fill="var(--bag)" font-size="11.8" font-weight="700">Sinyal saptama (Hautus log-doğrusal): d' = ${sdtN.dPrimeMetin} · kriter c = ${sdtN.kriterKisa}</text>
        <line x1="20" y1="86" x2="480" y2="86" stroke="var(--cizgi)" stroke-width="1"/>
        <text x="20" y="108" fill="var(--soluk)" font-size="11" font-weight="600">DENEME ŞERİDİ (yeşil: isabet · sarı: kaçan · kırmızı: yanlış alarm)</text>
        ${strip}
      </svg>`;
  }

  oturumKaydet(
    "nback",
    `${nSeviye}-geri · İsabet ${isabet}/${cibles.length} (%${yuzde(isabet, cibles.length)}), Yanlış alarm ${yanlisAlarm}/${nonCibles.length} (%${yuzde(yanlisAlarm, nonCibles.length)}) · d' = ${sdtN.dPrimeMetin}, c = ${sdtN.kriterKisa}`
  );

  let yorum = "Ayırt edilebilirlik (d') hedef ile hedef olmayanı ayırma duyarlılığını yanıt sıklığından ayırır: 0 civarı şans düzeyinde ayrımı, pozitif değerlerin büyümesi isabet ile yanlış alarm arasındaki farkın açıldığını gösterir. Yanıt kriteri (c) negatifse sık yanıt verme, pozitifse bekleme yönündeki eşiği anlatır; uç oranlarda sonsuz değer çıkmaması için Hautus (1995) log-doğrusal düzeltmesi uygulanmıştır.";
  if (nSeviye === 1) yorum += " 1-geri çoğu erişkin için kolaydır; güncelleme yükünü görmek için 2-geri düzeyini deneyin.";
  else yorum += " 2-geri düzeyinde her yeni harfte akılda tutulan ikiliyi yenilemek gerekir; hataların artması beklenen bir bulgudur.";
  document.getElementById("diagnostic-nback").textContent = yorum;
}

function demarrerNback() {
  clearTimeout(timerNback);
  diziNback      = diziNbackKur(nSeviye);
  essaiNback     = 0;
  resultatsNback = [];
  enAttenteNback = false;

  ecranAccueilNback.classList.add("cache");
  ecranResultatsNback.classList.add("cache");
  ecranJeuNback.classList.remove("cache");

  document.getElementById("consigne-nback").textContent =
    nSeviye === 1 ? "Bir önceki harfle aynıysa yanıt verin" : "İki önceki harfle aynıysa yanıt verin";
  lettrAffichee.textContent = "";
  geriBildirim(feedbackNback, "");
  compteurNback.textContent = "Hazır olun";
  timerNback = setTimeout(nouvelEssaiNback, 1000);
}

document.getElementById("bouton-start-nback").addEventListener("click", demarrerNback);
document.getElementById("bouton-restart-nback").addEventListener("click", demarrerNback);
document.getElementById("yanit-nback").addEventListener("click", reponseNback);

for (const b of document.querySelectorAll(".seviye .sec")) {
  b.addEventListener("click", () => {
    nSeviye = Number(b.dataset.n);
    for (const x of document.querySelectorAll(".seviye .sec")) {
      const on = x === b;
      x.classList.toggle("is-on", on);
      x.setAttribute("aria-pressed", String(on));
    }
    document.getElementById("n-metin").textContent = nSeviye === 1 ? "bir önceki" : "iki önceki";
  });
}

// ============================================
// GO/NO-GO
// ============================================

const SYMBOLE_GO           = "⭐";
const SYMBOLE_NOGO         = "❌";
const NOMBRE_ESSAIS_GONOGO = 40;   // 30 Go + 10 No-Go
const NOMBRE_NOGO          = 10;
const DUREE_SYMBOLE        = 800;  // uyaranın ekranda kalma ve yanıt süresi
const PAUSE_MIN            = 700;  // denemeler arası süre 700-1100 ms arasında değişir
const PAUSE_MAX            = 1100;

let listeGonogo      = [];
let essaiGonogo      = 0;
let enAttenteGonogo  = false;
let aReponduGonogo   = false;
let tempsDebutGonogo = 0;
let tempsRepActuel   = null;
let timerGonogo      = null;
let resultatsGonogo  = [];

const ecranAccueilGonogo   = document.getElementById("ecran-accueil-gonogo");
const ecranJeuGonogo       = document.getElementById("ecran-jeu-gonogo");
const ecranResultatsGonogo = document.getElementById("ecran-resultats-gonogo");
const symboleAffiche       = document.getElementById("symbole-affiche");
const feedbackGonogo       = document.getElementById("feedback-gonogo");
const compteurGonogo       = document.getElementById("compteur-gonogo");

// İlk üç deneme Go olur (basma yanıtı yerleşsin), No-Go'lar art arda gelmez
function listeGonogoKur() {
  for (let deneme = 0; deneme < 200; deneme++) {
    const kalan = karistir(
      Array(NOMBRE_ESSAIS_GONOGO - 3 - NOMBRE_NOGO).fill(true).concat(Array(NOMBRE_NOGO).fill(false))
    );
    const liste = [true, true, true].concat(kalan);
    if (!liste.some((go, i) => i > 0 && !go && !liste[i - 1])) return liste;
  }
  return [true, true, true].concat(
    Array(NOMBRE_ESSAIS_GONOGO - 3).fill(true).map((_, i) => (i % 3 !== 2 || i >= NOMBRE_NOGO * 3))
  );
}

function nouvelEssaiGonogo() {
  if (essaiGonogo >= NOMBRE_ESSAIS_GONOGO) {
    afficherResultatsGonogo();
    return;
  }
  aReponduGonogo  = false;
  tempsRepActuel  = null;
  symboleAffiche.textContent = listeGonogo[essaiGonogo] ? SYMBOLE_GO : SYMBOLE_NOGO;
  geriBildirim(feedbackGonogo, "");
  compteurGonogo.textContent = `Deneme ${essaiGonogo + 1} / ${NOMBRE_ESSAIS_GONOGO}`;
  ilerlemeYaz("prog-gonogo", (essaiGonogo + 1) / NOMBRE_ESSAIS_GONOGO);
  tempsDebutGonogo = performance.now();
  enAttenteGonogo  = true;
  timerGonogo = setTimeout(evaluerReponseGonogo, DUREE_SYMBOLE);
}

function reponseGonogo() {
  if (!enAttenteGonogo || aReponduGonogo) return;
  aReponduGonogo = true;
  tempsRepActuel = Math.round(performance.now() - tempsDebutGonogo);
  const estGo = listeGonogo[essaiGonogo];
  geriBildirim(feedbackGonogo, estGo ? "Doğru" : "Yanlış basma", estGo ? "ok" : "hata");
  if (estGo) symboleAffiche.textContent = "";
}

function evaluerReponseGonogo() {
  enAttenteGonogo = false;
  const estGo = listeGonogo[essaiGonogo];
  symboleAffiche.textContent = "";
  if (estGo && !aReponduGonogo) geriBildirim(feedbackGonogo, "Kaçtı", "uyar");

  resultatsGonogo.push({ estGo, aRepondu: aReponduGonogo, tempsReaction: tempsRepActuel });
  essaiGonogo++;
  timerGonogo = setTimeout(nouvelEssaiGonogo, PAUSE_MIN + Math.random() * (PAUSE_MAX - PAUSE_MIN));
}

function afficherResultatsGonogo() {
  ecranJeuGonogo.classList.add("cache");
  ecranResultatsGonogo.classList.remove("cache");

  const go     = resultatsGonogo.filter(r => r.estGo);
  const nogo   = resultatsGonogo.filter(r => !r.estGo);
  const dogru  = go.filter(r => r.aRepondu);
  const yanlis = nogo.filter(r => r.aRepondu).length;
  const kacan  = go.length - dogru.length;
  const goRts  = dogru.map(r => r.tempsReaction).filter(v => v !== null);
  const ortGo  = ortalama(goRts);
  const medGo  = ortanca(goRts);
  const rtvGo  = rtvOzeti(goRts);
  const sdtGo  = sinyalSaptama(dogru.length, go.length, yanlis, nogo.length);

  tabloYaz("tablo-gonogo", [
    ["Yanlış basma — commission (No-Go’da yanıt)", `${yanlis} / ${nogo.length} (%${yuzde(yanlis, nogo.length)})`],
    ["Kaçırma — omission (Go’da yanıt yok)", `${kacan} / ${go.length} (%${yuzde(kacan, go.length)})`],
    ["Go: ortalama / ortanca tepki süresi", ortGo === null ? "ölçülemedi" : `${ms(ortGo)} / ${ms(medGo)}`],
    ["Tepki süresi değişkenliği — RTV (SS, %DK)", rtvGo.metin],
    ["Ayırt edilebilirlik (d', log-doğrusal)", sdtGo.dPrimeMetin],
    ["Yanıt kriteri / eğilimi (c)", sdtGo.kriterMetin]
  ]);

  const gG = document.getElementById("grafik-gonogo");
  if (gG) {
    const pGo = yuzde(dogru.length, go.length);
    const pInhib = yuzde(nogo.length - yanlis, nogo.length);
    const ortRt = ms(ortGo);

    const basilanRts = resultatsGonogo.filter(r => r.aRepondu && r.tempsReaction !== null).map(r => r.tempsReaction);
    const altSinir = basilanRts.length
      ? Math.max(80, Math.min(...basilanRts, (ortGo || 250) - (rtvGo.ss || 60)) - 30)
      : 150;
    const ustSinir = Math.max(
      DUREE_SYMBOLE,
      basilanRts.length ? Math.max(...basilanRts) + 30 : DUREE_SYMBOLE,
      (ortGo || 400) + (rtvGo.ss || 80) + 20
    );
    const xIz = i => Math.round(42 + (i / Math.max(1, resultatsGonogo.length - 1)) * 442);
    const yIz = rt => Math.round(206 - ((Math.min(ustSinir, Math.max(altSinir, rt)) - altSinir) / Math.max(1, ustSinir - altSinir)) * 68);

    let bantSvg = "";
    if (ortGo !== null && rtvGo.ss !== null) {
      const yUst = yIz(ortGo + rtvGo.ss);
      const yAlt = yIz(ortGo - rtvGo.ss);
      const bantY = Math.min(yUst, yAlt);
      const bantH = Math.max(2, Math.abs(yAlt - yUst));
      bantSvg = `<rect x="38" y="${bantY}" width="450" height="${bantH}" fill="var(--ok)" fill-opacity="0.12"/>`;
    }
    const ortCizgiSvg = ortGo !== null
      ? `<line x1="38" y1="${yIz(ortGo)}" x2="488" y2="${yIz(ortGo)}" stroke="var(--ok)" stroke-dasharray="4 3" stroke-opacity="0.6" stroke-width="1.3"/>`
      : "";

    const goNoktalari = [];
    const denemeSembolleri = resultatsGonogo.map((r, i) => {
      const cx = xIz(i);
      if (r.estGo && r.aRepondu && r.tempsReaction !== null) {
        const cy = yIz(r.tempsReaction);
        goNoktalari.push(`${cx},${cy}`);
        return `<circle cx="${cx}" cy="${cy}" r="3" fill="var(--ok)"/>`;
      }
      if (r.estGo && !r.aRepondu) {
        return `<circle cx="${cx}" cy="141" r="3.4" fill="none" stroke="var(--uyar)" stroke-width="1.8"/>`;
      }
      if (!r.estGo && r.aRepondu) {
        const cy = r.tempsReaction !== null ? yIz(r.tempsReaction) + 4 : 150;
        return `<text x="${cx}" y="${cy}" text-anchor="middle" fill="var(--hata)" font-size="11" font-weight="800">✕</text>`;
      }
      return `<line x1="${cx}" y1="203" x2="${cx}" y2="209" stroke="var(--bag)" stroke-width="1.8" stroke-opacity="0.75"/>`;
    }).join("");
    const goCizgi = goNoktalari.length >= 2
      ? `<polyline points="${goNoktalari.join(" ")}" fill="none" stroke="var(--ok)" stroke-opacity="0.5" stroke-width="1.5"/>`
      : "";

    gG.innerHTML = `
      <svg viewBox="0 0 500 226" role="img" aria-label="Go/No-Go tepki inhibisyonu, sürdürülen dikkat ve 40 denemelik tepki süresi izi">
        <text x="14" y="20" fill="var(--soluk)" font-size="11.5" font-weight="700">GO İSABETİ (SÜRDÜRÜLEN DİKKAT)</text>
        <text x="486" y="20" text-anchor="end" fill="var(--ok)" font-size="13" font-weight="700">%${pGo} (${ortRt})</text>
        <rect x="14" y="28" width="472" height="16" rx="8" fill="var(--kart-2)"/>
        <rect x="14" y="28" width="${Math.round(pGo * 4.72)}" height="16" rx="8" fill="var(--ok)"/>
        <text x="14" y="68" fill="var(--soluk)" font-size="11.5" font-weight="700">NO-GO DURDURMA (TEPKİ İNHİBİSYONU)</text>
        <text x="486" y="68" text-anchor="end" fill="${pInhib >= 70 ? "var(--bag)" : "var(--hata)"}" font-size="13" font-weight="700">%${pInhib}</text>
        <rect x="14" y="76" width="472" height="16" rx="8" fill="var(--kart-2)"/>
        <rect x="14" y="76" width="${Math.round(pInhib * 4.72)}" height="16" rx="8" fill="${pInhib >= 70 ? "var(--bag)" : "var(--hata)"}"/>
        <line x1="14" y1="106" x2="486" y2="106" stroke="var(--cizgi)" stroke-width="1"/>
        <text x="14" y="123" fill="var(--soluk)" font-size="10.4" font-weight="700">40 DENEME TEPKİ İZİ VE ±1 SS BANDI (● Go · ○ kaçan · ✕ yanlış basma · | durdurma)</text>
        <text x="34" y="143" text-anchor="end" fill="var(--soluk)" font-size="9.5">${ustSinir}</text>
        ${ortGo !== null ? `<text x="34" y="${Math.min(198, Math.max(153, yIz(ortGo) + 3))}" text-anchor="end" fill="var(--ok)" font-size="9.5" font-weight="700">${ortGo}</text>` : ""}
        <text x="34" y="207" text-anchor="end" fill="var(--soluk)" font-size="9.5">${altSinir}</text>
        <rect x="38" y="135" width="450" height="74" rx="6" fill="var(--kart-2)" fill-opacity="0.45"/>
        ${bantSvg}
        ${ortCizgiSvg}
        ${goCizgi}
        ${denemeSembolleri}
      </svg>`;
  }

  oturumKaydet(
    "gonogo",
    `Yanlış basma ${yanlis}/${nogo.length} (%${yuzde(yanlis, nogo.length)}), Kaçırma ${kacan}/${go.length} (%${yuzde(kacan, go.length)}) · Go ort. ${ms(ortGo)} (RTV: ${rtvGo.metin}) · d' = ${sdtGo.dPrimeMetin}, c = ${sdtGo.kriterKisa}`
  );

  document.getElementById("diagnostic-gonogo").textContent =
    "Yanlış basma (commission) baskın yanıtı tutamamayı, kaçırma (omission) ve Go sürelerindeki birey-içi değişkenlik (RTV: SS ve %DK) dikkat dalgalanmasını yansıtır. Hız ile doğruluk arasında alışveriş vardır: negatif yanıt kriteri (c) sık/hızlı basma eğilimini, pozitif kriter daha temkinli beklemeyi gösterir. 10 No-Go denemesinde tek bir hata oranı 10 yüzde puan oynatır; ayrıca RTV artışı tek bir tanıya özgü değildir (Kofler ve ark. 2013).";
}

function demarrerGonogo() {
  clearTimeout(timerGonogo);
  listeGonogo     = listeGonogoKur();
  essaiGonogo     = 0;
  resultatsGonogo = [];
  enAttenteGonogo = false;

  ecranAccueilGonogo.classList.add("cache");
  ecranResultatsGonogo.classList.add("cache");
  ecranJeuGonogo.classList.remove("cache");

  symboleAffiche.textContent = "";
  geriBildirim(feedbackGonogo, "");
  compteurGonogo.textContent = "Hazır olun";
  timerGonogo = setTimeout(nouvelEssaiGonogo, 1000);
}

document.getElementById("bouton-start-gonogo").addEventListener("click", demarrerGonogo);
document.getElementById("bouton-restart-gonogo").addEventListener("click", demarrerGonogo);
document.getElementById("yanit-gonogo").addEventListener("pointerdown", e => { e.preventDefault(); reponseGonogo(); });
document.getElementById("yanit-gonogo").addEventListener("click", reponseGonogo);

// ============================================
// ORTAK: durdurma, gezinme, klavye
// ============================================

function durdurHepsi() {
  clearTimeout(timerStroop);
  clearTimeout(timerNback);
  clearTimeout(timerGonogo);
  enAttenteStroop = enAttenteNback = enAttenteGonogo = false;
}

function hashYaz(hash) {
  try {
    if (typeof history !== "undefined" && history.replaceState) {
      const hedef = hash ? `#${hash}` : (location.pathname + location.search);
      history.replaceState(null, "", hedef);
    }
  } catch {}
}

function gorevSec(ad, hashGuncelle = true) {
  if (ad === "stroop") {
    if (hashGuncelle) hashYaz("stroop");
    gorevAc(jeuStroop, ecranAccueilStroop, ecranJeuStroop, ecranResultatsStroop);
  } else if (ad === "nback" || ad === "n-geri") {
    if (hashGuncelle) hashYaz("nback");
    gorevAc(jeuNback, ecranAccueilNback, ecranJeuNback, ecranResultatsNback);
  } else if (ad === "gonogo" || ad === "go-nogo") {
    if (hashGuncelle) hashYaz("gonogo");
    gorevAc(jeuGonogo, ecranAccueilGonogo, ecranJeuGonogo, ecranResultatsGonogo);
  } else {
    if (hashGuncelle) hashYaz("");
    afficherEcran(menuPrincipal);
  }
}

document.getElementById("btn-stroop").addEventListener("click", () => gorevSec("stroop"));
document.getElementById("btn-nback").addEventListener("click",  () => gorevSec("nback"));
document.getElementById("btn-gonogo").addEventListener("click", () => gorevSec("gonogo"));

for (const id of ["retour-stroop", "retour-nback", "retour-gonogo", "retour-resultats-stroop", "retour-resultats-nback", "retour-resultats-gonogo"]) {
  document.getElementById(id).addEventListener("click", () => gorevSec(""));
}

function hashOkuVeAc() {
  if (typeof location === "undefined") return;
  const h = (location.hash || "").replace(/^#\/?/, "").trim().toLowerCase();
  if (h === "stroop" || h === "nback" || h === "n-geri" || h === "gonogo" || h === "go-nogo") {
    gorevSec(h, false);
  }
}
window.addEventListener("hashchange", () => {
  const h = (location.hash || "").replace(/^#\/?/, "").trim().toLowerCase();
  if (!h) afficherEcran(menuPrincipal);
  else hashOkuVeAc();
});
hashOkuVeAc();

// Oturum özeti: kopyala ve sıfırla (yalnızca bellek içi)
const btnOturumKopyala = document.getElementById("oturum-kopyala");
if (btnOturumKopyala) {
  btnOturumKopyala.addEventListener("click", () => {
    const metin = [
      "Dikkat ve İnhibisyon Görevleri — Tek Oturumluk Eğitim Özeti",
      `1. Stroop (girişim denetimi): ${oturumOzeti.stroop || "Denenmedi"}`,
      `2. N-geri (çalışma belleği güncelleme): ${oturumOzeti.nback || "Denenmedi"}`,
      `3. Go/No-Go (tepki inhibisyonu ve RTV): ${oturumOzeti.gonogo || "Denenmedi"}`,
      "Not: Eğitim amaçlı kısa tarayıcı gösterimidir; norm verisi yoktur ve tanı/tarama kanıtı sayılmaz."
    ].join("\n");
    const tamam = () => {
      const eski = btnOturumKopyala.textContent;
      btnOturumKopyala.textContent = "✓ Kopyalandı";
      setTimeout(() => { btnOturumKopyala.textContent = eski; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(metin).then(tamam).catch(() => {});
    } else {
      const ta = document.createElement("textarea");
      ta.value = metin;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); tamam(); } catch {}
      ta.remove();
    }
  });
}

const btnOturumSifirla = document.getElementById("oturum-sifirla");
if (btnOturumSifirla) {
  btnOturumSifirla.addEventListener("click", () => {
    oturumOzeti.stroop = null;
    oturumOzeti.nback = null;
    oturumOzeti.gonogo = null;
    oturumGuncelle();
  });
}

document.addEventListener("keydown", function (event) {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  // Türkçe klavye: İ/ı dönüşümüne takılmamak için fiziksel tuş kodu kullanılır
  if (enAttenteStroop) {
    const harita = { KeyK: "k", KeyM: "m", KeyS: "s" };
    if (harita[event.code]) traiterReponseStroop(harita[event.code]);
    return;
  }
  if (event.code === "Space" && (enAttenteNback || enAttenteGonogo)) {
    event.preventDefault();
    if (enAttenteNback) reponseNback();
    else reponseGonogo();
  }
});

/* GitHub Pages üzerinde ← Rehberler bağlantısını GitHub giriş vitrinine yönlendir */
(function(){if(typeof location==="undefined"||!location.hostname.endsWith("github.io"))return;var fn=function(){document.querySelectorAll('a[href*="miracbarisusta.com/rehberler"]').forEach(function(a){a.href="https://github.com/hypothermia15#rehberler";});};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn();})();
