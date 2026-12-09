const ALFABE = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ";
const el = (id) => document.getElementById(id);
const parcalar = document.querySelectorAll(".parca");
let oyun = null, kelime = "", dogrular = [], yanlislar = [], oynanan = new Set(), puan = 0, aktif = false;

function ses(ad) { new Audio("ses/" + ad + ".mp3").play().catch(() => {}); }

/* ---------- menüler ---------- */
function kart(href, ust, ad, not) {
  const ic = (ust ? `<b>${ust}</b>` : "") + `<span>${ad}</span>` + (not ? `<small>${not}</small>` : "");
  return href ? `<a class="kart" href="${href}">${ic}</a>` : `<div class="kart kapali" aria-disabled="true">${ic}</div>`;
}

function goster() {
  const ad = location.hash.slice(1);
  const m = ad.match(/^(?:s(10)-)?t(\d)(?:-b(\d))?(?:-o(\d))?$/);
  const sn = m && m[1] ? 10 : 9;
  const L = sn === 10 ? TEMALAR10 : TEMALAR;
  const px = sn === 10 ? "s10-" : "";
  const sad = sn + ". Sınıf";
  const sh = "#sinif" + sn;
  const tema = m && L[m[2] - 1];
  const bolum = tema && m[3] && tema.bolumler[m[3] - 1];
  const secilen = bolum && m[4] && bolum.oyunlar[m[4] - 1];
  const yol = [];
  let baslik = "Kimya Adam Kurtarmaca", alt = "Sınıfını seç", kartlar = "";

  aktif = false;
  oyun = null;
  el("popup").hidden = true;
  el("oyun").hidden = true;
  document.body.style.backgroundImage = "";

  if (secilen) {
    yol.push(["#ana", "Ana sayfa"], [sh, sad], [`#${px}t${m[2]}`, tema.ad], [`#${px}t${m[2]}-b${m[3]}`, "← Oyun listesi"]);
    baslik = secilen.ad;
    alt = bolum.no + " " + bolum.ad;
    document.body.style.backgroundImage = `url("arkaplan/${secilen.arkaplan}")`;
  } else if (bolum) {
    yol.push(["#ana", "Ana sayfa"], [sh, sad], [`#${px}t${m[2]}`, "← " + tema.ad]);
    baslik = bolum.no + " " + bolum.ad;
    alt = "Oyununu seç";
    kartlar = bolum.oyunlar.map((o, i) => kart(`#${px}t${m[2]}-b${m[3]}-o${i + 1}`, i + 1, o.ad, Object.keys(o.kelimeler).length + " kelime")).join("");
  } else if (tema) {
    yol.push(["#ana", "Ana sayfa"], [sh, "← " + sad]);
    baslik = m[2] + ". Tema: " + tema.ad;
    alt = "Bölüm seç";
    kartlar = tema.bolumler.map((b, i) => kart(`#${px}t${m[2]}-b${i + 1}`, b.no, b.ad, b.oyunlar.length + " oyun")).join("");
  } else if (ad === "sinif9" || ad === "sinif10") {
    const n = ad === "sinif10" ? 10 : 9, LL = n === 10 ? TEMALAR10 : TEMALAR, pp = n === 10 ? "s10-" : "";
    yol.push(["#ana", "← Ana sayfa"]);
    baslik = n + ". Sınıf Kimya";
    alt = "Tema seç";
    kartlar = LL.map((t, i) => kart(`#${pp}t${i + 1}`, i + 1, t.ad, t.bolumler.reduce((c, b) => c + b.oyunlar.length, 0) + " oyun")).join("");
  } else {
    kartlar = kart("#sinif9", "9", "9. Sınıf", TEMALAR.length + " tema") + kart("#sinif10", "10", "10. Sınıf", TEMALAR10.length + " tema");
  }

  el("yol").innerHTML = yol.map(([h, t]) => `<a href="${h}">${t}</a>`).join("");
  el("baslik").textContent = baslik;
  el("alt").textContent = alt;
  el("menu").innerHTML = kartlar;
  if (secilen) {
    oyun = secilen;
    oynanan = new Set();
    puan = 0;
    el("oyun").hidden = false;
    yeniKelime();
  }
  window.scrollTo(0, 0);
}

/* ---------- oyun ---------- */
function yeniKelime() {
  const hepsi = Object.keys(oyun.kelimeler);
  if (oynanan.size === hepsi.length) { oynanan.clear(); puan = 0; }
  const kalan = hepsi.filter((k) => !oynanan.has(k));
  kelime = kalan[Math.floor(Math.random() * kalan.length)];
  oynanan.add(kelime);
  dogrular = [];
  yanlislar = [];
  aktif = true;
  el("popup").hidden = true;
  el("hint").textContent = "";
  el("uyari").textContent = "";
  el("harfs").textContent = kelime.split(" ").length + " kelime, " + kelime.replace(/ /g, "").length + " harf";
  el("keyboard").innerHTML = "";
  for (const h of ALFABE) {
    const b = document.createElement("button");
    b.type = "button";
    b.id = "keyid_" + h;
    b.textContent = h;
    b.addEventListener("click", () => harfKoy(h));
    el("keyboard").appendChild(b);
  }
  ciz("");
}

function ciz(durum) {
  el("word").className = durum;
  el("word").innerHTML = kelime.split(" ").map((k) => '<span class="kelime">' +
    [...k].map((h) => `<span class="letter">${dogrular.includes(h) ? h : ""}</span>`).join("") + "</span>").join("");
  el("wrong-letters").textContent = yanlislar.join(" ");
  parcalar.forEach((p, i) => { p.style.display = i < yanlislar.length ? "block" : "none"; });
}

function bitir(mesaj) {
  aktif = false;
  const tamam = oynanan.size === Object.keys(oyun.kelimeler).length;
  el("final-message").textContent = mesaj + "\nPuanın: " + puan + (tamam ? "\nTüm kelimeler oynandı." : "");
  el("popup").hidden = false;
}

function harfKoy(h) {
  if (!aktif) return;
  if (dogrular.includes(h) || yanlislar.includes(h)) {
    ses("yanlisharf");
    el("uyari").textContent = "Aynı harfe bastınız";
    ciz("ayni");
    return;
  }
  el("keyid_" + h).disabled = true;
  const anlam = oyun.kelimeler[kelime];
  if (kelime.includes(h)) {
    dogrular.push(h);
    el("uyari").textContent = "Doğru";
    ciz("dogru");
    if ([...kelime].every((c) => c === " " || dogrular.includes(c))) {
      puan++;
      ses("kazandin");
      bitir("Kazandın: " + kelime + "\n" + anlam);
    } else ses("dogru");
  } else {
    yanlislar.push(h);
    el("uyari").textContent = "Yanlış";
    ciz("yanlis");
    if (yanlislar.length === parcalar.length) {
      ses("kaybettin");
      bitir("Kaybettin. Doğru cevap: " + kelime + "\n" + anlam);
    } else ses("yanlis");
  }
}

window.addEventListener("keydown", (e) => {
  if (!oyun || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
  const h = e.key.toLocaleUpperCase("tr-TR");
  if (ALFABE.includes(h)) harfKoy(h);
  else if (aktif && e.key !== " ") { ses("alfabe"); el("uyari").textContent = "Lütfen alfabede bulunan bir harf giriniz"; }
});
el("hint-button").addEventListener("click", (e) => { el("hint").textContent = oyun.kelimeler[kelime]; e.currentTarget.blur(); });
el("play-button").addEventListener("click", yeniKelime);
const GOMULU = window.parent !== window;
if (GOMULU) document.documentElement.classList.add("gomulu");
el("menu-button").addEventListener("click", () => { if (GOMULU) { window.parent.postMessage("asmaca-geri", "*"); } else location.hash = location.hash.replace(/-o\d$/, ""); });
window.addEventListener("hashchange", goster);
goster();
