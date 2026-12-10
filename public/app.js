/* Troslivet – spel. Hur Sverige tror, då och nu. Religionskunskap åk 4–6. */
(function () {
  "use strict";
  var D = window.TROSLIV;
  var S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, svarad: false, ljud: true };

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), scen = $("scen"), svar = $("svar"), forklaring = $("forklaring");
  var ljudknapp = $("ljudknapp");

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }
  function skicka(namn, varde) { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- färger ---------- */
  var P = "#f7f2e6", K = "#2f3436", G = "#3f7a4a", L = "#cfe2c9", S1 = "#e8b53a", BL = "#3c6f8f", ROD = "#b4553f";

  function svg(inner) { return '<svg viewBox="0 0 400 300" aria-hidden="true">' + inner + '</svg>'; }
  function txt(x, y, s, size, fill, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 19) +
      '" font-weight="' + (weight || 400) + '" fill="' + (fill || K) + '">' + s + '</text>';
  }
  function person(cx, cy, skala, farg) {
    skala = skala || 1; farg = farg || BL;
    return '<circle cx="' + cx + '" cy="' + (cy - 34 * skala) + '" r="' + 18 * skala + '" fill="#f6dcc0" stroke="' + K + '" stroke-width="3"/>' +
      '<path d="M' + (cx - 30 * skala) + ' ' + (cy + 34 * skala) + ' v-' + 26 * skala +
      ' a' + 30 * skala + ' ' + 30 * skala + ' 0 0 1 ' + 60 * skala + ' 0 v' + 26 * skala + ' Z" fill="' + farg + '"/>';
  }

  /* ---------- ritningar ---------- */
  function kyrkaSvg() {
    var s = "";
    s += '<rect x="150" y="120" width="180" height="130" fill="' + L + '" stroke="' + G + '" stroke-width="4"/>';
    s += '<path d="M140 120 L240 60 L340 120 Z" fill="' + G + '"/>';
    s += '<rect x="80" y="70" width="70" height="180" fill="' + L + '" stroke="' + G + '" stroke-width="4"/>';
    s += '<path d="M70 70 L115 20 L160 70 Z" fill="' + G + '"/>';
    s += '<rect x="112" y="6" width="8" height="26" fill="' + K + '"/><rect x="102" y="14" width="28" height="8" fill="' + K + '"/>';
    s += '<path d="M196 250 v-44 a24 24 0 0 1 48 0 v44 Z" fill="#8b6a3f"/>';
    s += '<circle cx="240" cy="150" r="16" fill="#fdf8ec" stroke="' + G + '" stroke-width="3"/>';
    s += '<rect x="96" y="100" width="38" height="34" rx="6" fill="' + S1 + '"/>';
    s += txt(200, 284, "Svenska kyrkan", 21, G, 700);
    return svg(s);
  }

  function cirkelSvg() {
    var s = "", r = 92, c = 2 * Math.PI * r, del = c * 0.521;
    s += '<circle cx="200" cy="132" r="' + r + '" fill="#fdf8ec" stroke="#ded2ba" stroke-width="26"/>';
    s += '<circle cx="200" cy="132" r="' + r + '" fill="none" stroke="' + G + '" stroke-width="26" stroke-linecap="butt" ' +
      'stroke-dasharray="' + del.toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 200 132)"/>';
    s += txt(200, 128, "52 %", 40, G, 700);
    s += txt(200, 160, "medlemmar 2023", 16);
    s += txt(200, 272, "av hela befolkningen", 19);
    return svg(s);
  }

  function tomtSvg() {
    var s = "";
    s += person(140, 200, 1.15, BL);
    s += '<circle cx="268" cy="118" r="58" fill="#fdf8ec" stroke="' + K + '" stroke-width="3"/>';
    s += '<circle cx="268" cy="118" r="26" fill="none" stroke="' + ROD + '" stroke-width="7"/>';
    s += '<line x1="250" y1="100" x2="286" y2="136" stroke="' + ROD + '" stroke-width="7" stroke-linecap="round"/>';
    s += '<circle cx="252" cy="150" r="7" fill="' + K + '"/><circle cx="284" cy="150" r="7" fill="' + K + '"/>';
    s += txt(200, 276, "ingen gud", 21, ROD, 700);
    return svg(s);
  }

  function moskeSvg() {
    var s = "";
    s += '<rect x="70" y="130" width="220" height="116" fill="' + L + '" stroke="' + G + '" stroke-width="4"/>';
    s += '<path d="M70 130 q110 -92 220 0 Z" fill="' + G + '"/>';
    s += '<path d="M180 130 q40 -56 80 0 Z" fill="' + G + '"/>';
    s += '<rect x="300" y="60" width="34" height="186" fill="' + L + '" stroke="' + G + '" stroke-width="4"/>';
    s += '<path d="M300 60 q17 -34 34 0 Z" fill="' + G + '"/>';
    s += '<circle cx="317" cy="42" r="6" fill="' + S1 + '"/>';
    s += '<path d="M170 246 v-40 a30 30 0 0 1 60 0 v40 Z" fill="#8b6a3f"/>';
    s += '<circle cx="110" cy="176" r="14" fill="#fdf8ec" stroke="' + G + '" stroke-width="3"/>';
    s += '<circle cx="250" cy="176" r="14" fill="#fdf8ec" stroke="' + G + '" stroke-width="3"/>';
    s += txt(200, 286, "moskén", 21, G, 700);
    return svg(s);
  }

  function synagogaSvg() {
    var s = "";
    s += '<rect x="80" y="120" width="240" height="126" fill="' + L + '" stroke="' + G + '" stroke-width="4"/>';
    s += '<path d="M80 120 L200 52 L320 120 Z" fill="' + G + '"/>';
    s += '<path d="M200 74 l26 44 h-52 Z" fill="none" stroke="' + S1 + '" stroke-width="6"/>';
    s += '<path d="M200 118 l26 -44 h-52 Z" fill="none" stroke="' + S1 + '" stroke-width="6"/>';
    s += '<path d="M176 246 v-40 a24 24 0 0 1 48 0 v40 Z" fill="#8b6a3f"/>';
    s += '<circle cx="124" cy="172" r="13" fill="#fdf8ec" stroke="' + G + '" stroke-width="3"/>';
    s += '<circle cx="276" cy="172" r="13" fill="#fdf8ec" stroke="' + G + '" stroke-width="3"/>';
    s += txt(200, 286, "synagogan", 21, G, 700);
    return svg(s);
  }

  function kurvaSvg() {
    var s = "";
    s += '<line x1="70" y1="240" x2="340" y2="240" stroke="' + K + '" stroke-width="3"/>';
    s += '<line x1="70" y1="240" x2="70" y2="50" stroke="' + K + '" stroke-width="3"/>';
    s += '<rect x="106" y="62" width="80" height="178" rx="6" fill="' + G + '"/>';
    s += '<rect x="234" y="145" width="80" height="95" rx="6" fill="' + S1 + '"/>';
    s += txt(146, 52, "95 %", 24, G, 700);
    s += txt(274, 135, "52 %", 24, "#a8791a", 700);
    s += txt(146, 268, "1972", 20, K, 700);
    s += txt(274, 268, "2023", 20, K, 700);
    return svg(s);
  }

  function kurva2Svg() {
    var s = "", punkter = [[76, 70], [148, 96], [220, 150], [292, 182], [340, 196]];
    s += '<line x1="60" y1="230" x2="350" y2="230" stroke="' + K + '" stroke-width="3"/>';
    s += '<line x1="60" y1="230" x2="60" y2="44" stroke="' + K + '" stroke-width="3"/>';
    s += '<polyline points="' + punkter.map(function (p) { return p[0] + "," + p[1]; }).join(" ") +
      '" fill="none" stroke="' + ROD + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
    punkter.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="' + ROD + '"/>'; });
    s += txt(96, 56, "95 %", 20, G, 700);
    s += txt(336, 222, "52 %", 20, "#a8791a", 700);
    s += txt(88, 258, "1972", 17, K, 700);
    s += txt(340, 258, "2023", 17, K, 700);
    s += txt(200, 286, "andelen medlemmar sjunker", 18);
    return svg(s);
  }

  function skilsmassaSvg() {
    var s = "";
    s += '<rect x="40" y="120" width="130" height="126" fill="#e9dfc8" stroke="' + BL + '" stroke-width="4"/>';
    s += '<rect x="54" y="96" width="102" height="26" fill="' + BL + '"/>';
    s += '<rect x="80" y="160" width="20" height="30" fill="' + BL + '"/><rect x="112" y="160" width="20" height="30" fill="' + BL + '"/>';
    s += '<rect x="80" y="206" width="20" height="30" fill="' + BL + '"/><rect x="112" y="206" width="20" height="30" fill="' + BL + '"/>';
    s += txt(105, 274, "staten", 20, BL, 700);
    s += '<rect x="230" y="140" width="120" height="106" fill="' + L + '" stroke="' + G + '" stroke-width="4"/>';
    s += '<path d="M222 140 L290 96 L358 140 Z" fill="' + G + '"/>';
    s += '<rect x="272" y="24" width="8" height="46" fill="' + K + '"/><rect x="258" y="36" width="36" height="8" fill="' + K + '"/>';
    s += '<rect x="280" y="196" width="20" height="50" fill="#8b6a3f"/>';
    s += txt(290, 274, "kyrkan", 20, G, 700);
    s += '<path d="M176 168 l18 0 M190 158 l0 20 M206 168 l18 0" stroke="' + ROD + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<line x1="180" y1="188" x2="220" y2="152" stroke="' + ROD + '" stroke-width="5" stroke-linecap="round"/>';
    s += txt(200, 96, "år 2000", 22, ROD, 700);
    return svg(s);
  }

  function lagbokSvg() {
    var s = "";
    s += '<rect x="110" y="56" width="180" height="188" rx="10" fill="' + BL + '"/>';
    s += '<rect x="126" y="72" width="148" height="156" rx="6" fill="none" stroke="' + S1 + '" stroke-width="4"/>';
    s += txt(200, 176, "§", 96, S1, 700);
    s += '<rect x="196" y="56" width="10" height="188" fill="#2b5069" opacity="0.5"/>';
    s += txt(200, 272, "religionsfrihet 1951", 19);
    return svg(s);
  }

  function flyttSvg() {
    var s = "";
    s += '<circle cx="112" cy="150" r="76" fill="#dfeaf1" stroke="' + BL + '" stroke-width="4"/>';
    s += '<ellipse cx="112" cy="150" rx="34" ry="76" fill="none" stroke="' + BL + '" stroke-width="2.5"/>';
    s += '<line x1="36" y1="150" x2="188" y2="150" stroke="' + BL + '" stroke-width="2.5"/>';
    s += '<path d="M70 108 q42 20 84 0 M70 192 q42 -20 84 0" fill="none" stroke="' + BL + '" stroke-width="2.5"/>';
    s += '<path d="M196 96 q40 -22 74 4" fill="none" stroke="' + S1 + '" stroke-width="7" stroke-linecap="round"/>';
    s += '<path d="M258 88 l18 12 -20 8 Z" fill="' + S1 + '"/>';
    s += '<rect x="276" y="150" width="86" height="76" fill="' + L + '" stroke="' + G + '" stroke-width="4"/>';
    s += '<path d="M270 150 L319 118 L368 150 Z" fill="' + G + '"/>';
    s += '<rect x="306" y="184" width="24" height="42" fill="#8b6a3f"/>';
    s += '<circle cx="246" cy="214" r="12" fill="' + S1 + '"/><circle cx="300" cy="248" r="10" fill="' + BL + '"/>';
    s += txt(319, 274, "Sverige", 19, G, 700);
    return svg(s);
  }

  function tankeSvg() {
    var s = "";
    s += person(130, 208, 1.25, BL);
    s += '<circle cx="176" cy="120" r="9" fill="#fdf8ec" stroke="' + K + '" stroke-width="2.5"/>';
    s += '<circle cx="200" cy="98" r="13" fill="#fdf8ec" stroke="' + K + '" stroke-width="2.5"/>';
    s += '<ellipse cx="278" cy="96" rx="76" ry="52" fill="#fdf8ec" stroke="' + K + '" stroke-width="3"/>';
    s += '<path d="M278 118 C246 98 232 84 232 70 C232 56 244 48 258 48 C268 48 274 54 278 62 C282 54 288 48 298 48 C312 48 324 56 324 70 C324 84 310 98 278 118 Z" fill="' + S1 + '"/>';
    s += txt(200, 276, "ett sätt att se på livet", 19, G, 700);
    return svg(s);
  }

  function medlemSvg() {
    var s = "";
    s += person(112, 190, 1.1, BL);
    s += '<rect x="176" y="128" width="120" height="78" rx="8" fill="#fdf8ec" stroke="' + BL + '" stroke-width="4"/>';
    s += '<rect x="190" y="142" width="30" height="30" rx="15" fill="' + L + '" stroke="' + BL + '" stroke-width="2.5"/>';
    s += '<rect x="230" y="146" width="54" height="7" rx="3.5" fill="' + BL + '"/>';
    s += '<rect x="230" y="160" width="40" height="7" rx="3.5" fill="' + BL + '" opacity="0.6"/>';
    s += txt(236, 236, "medlem", 18, BL, 700);
    s += '<path d="M330 236 C312 224 302 216 302 206 C302 198 308 192 316 192 C321 192 325 195 330 200 C335 195 339 192 344 192 C352 192 358 198 358 206 C358 216 348 224 330 236 Z" fill="' + S1 + '"/>';
    s += txt(330, 268, "tro", 18, "#a8791a", 700);
    return svg(s);
  }

  function bokSvg() {
    var s = "";
    s += '<rect x="106" y="52" width="188" height="192" rx="10" fill="#6b4a2f"/>';
    s += '<rect x="120" y="66" width="160" height="164" rx="6" fill="#fdf8ec" stroke="#c9a97a" stroke-width="3"/>';
    s += '<rect x="192" y="88" width="16" height="86" rx="4" fill="' + G + '"/>';
    s += '<rect x="164" y="112" width="72" height="16" rx="4" fill="' + G + '"/>';
    s += '<line x1="140" y1="196" x2="260" y2="196" stroke="#c9a97a" stroke-width="4"/>';
    s += '<line x1="140" y1="210" x2="236" y2="210" stroke="#c9a97a" stroke-width="4"/>';
    s += txt(200, 276, "en religion", 21, G, 700);
    return svg(s);
  }

  function livsaskadningSvg() {
    var s = "";
    s += person(150, 196, 1.15, BL);
    s += '<circle cx="290" cy="126" r="62" fill="#fdf8ec" stroke="' + BL + '" stroke-width="4"/>';
    s += '<path d="M290 158 C260 140 248 126 248 112 C248 98 260 90 272 90 C280 90 286 94 290 102 C294 94 300 90 308 90 C320 90 332 98 332 112 C332 126 320 140 290 158 Z" fill="' + S1 + '"/>';
    s += '<circle cx="290" cy="126" r="78" fill="none" stroke="' + BL + '" stroke-width="2" stroke-dasharray="6 7" opacity="0.5"/>';
    s += txt(200, 276, "livsåskådning utan gud", 18, BL, 700);
    return svg(s);
  }

  function stadSvg() {
    var s = "";
    s += '<rect x="24" y="140" width="66" height="106" fill="#e9dfc8" stroke="' + K + '" stroke-width="3"/>';
    s += '<rect x="38" y="158" width="16" height="18" fill="' + BL + '"/><rect x="62" y="158" width="16" height="18" fill="' + BL + '"/>';
    s += '<rect x="38" y="190" width="16" height="18" fill="' + BL + '"/><rect x="62" y="190" width="16" height="18" fill="' + BL + '"/>';
    s += '<rect x="108" y="120" width="80" height="126" fill="' + L + '" stroke="' + G + '" stroke-width="3"/>';
    s += '<path d="M104 120 L148 84 L192 120 Z" fill="' + G + '"/>';
    s += '<rect x="138" y="24" width="7" height="38" fill="' + K + '"/><rect x="126" y="34" width="31" height="7" fill="' + K + '"/>';
    s += '<path d="M132 246 v-30 a16 16 0 0 1 32 0 v30 Z" fill="#8b6a3f"/>';
    s += '<rect x="208" y="150" width="82" height="96" fill="#e9dfc8" stroke="' + K + '" stroke-width="3"/>';
    s += '<path d="M208 150 q41 -48 82 0 Z" fill="' + G + '"/>';
    s += '<rect x="266" y="86" width="22" height="160" fill="' + L + '" stroke="' + G + '" stroke-width="3"/>';
    s += '<path d="M266 86 q11 -22 22 0 Z" fill="' + G + '"/>';
    s += '<rect x="310" y="110" width="66" height="136" fill="#dfeaf1" stroke="' + BL + '" stroke-width="3"/>';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 2; c++)
      s += '<rect x="' + (322 + c * 26) + '" y="' + (126 + r * 34) + '" width="16" height="20" fill="' + BL + '" opacity="0.6"/>';
    s += txt(200, 286, "stad med många trosriktningar", 17);
    return svg(s);
  }

  function rita(u) {
    var r = u.ritning, h;
    if (r === "kyrka") h = kyrkaSvg();
    else if (r === "cirkel") h = cirkelSvg();
    else if (r === "tomt") h = tomtSvg();
    else if (r === "moske") h = moskeSvg();
    else if (r === "synagoga") h = synagogaSvg();
    else if (r === "kurva") h = kurvaSvg();
    else if (r === "kurva2") h = kurva2Svg();
    else if (r === "skilsmassa") h = skilsmassaSvg();
    else if (r === "lagbok") h = lagbokSvg();
    else if (r === "flytt") h = flyttSvg();
    else if (r === "tanke") h = tankeSvg();
    else if (r === "medlem") h = medlemSvg();
    else if (r === "symboler") h = bokSvg();
    else if (r === "livsaskadning") h = livsaskadningSvg();
    else h = stadSvg();
    scen.innerHTML = h;
  }

  /* ---------- spel ---------- */
  function blanda(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function visa() {
    var u = nu();
    S.fel = 0; S.svarad = false;
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    $("nastarad").hidden = true;
    svar.innerHTML = "";
    rita(u);
    blanda(u.alt.length).forEach(function (i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i; b.textContent = u.alt[i];
      b.addEventListener("click", function () { svara(i); });
      svar.appendChild(b);
    });
    setTimeout(function () { prata(u.fraga); }, 600);
  }

  function markera(i, klass) {
    var b = svar.querySelector('[data-i="' + i + '"]');
    if (b) b.classList.add(klass);
  }

  function svara(i) {
    var u = nu();
    if (S.svarad) return;
    if (i === u.r) {
      S.svarad = true;
      if (S.fel === 0) S.stjarnor++;
      hudstjarnor.textContent = S.stjarnor + " ★";
      markera(i, "ratt");
      forklaring.textContent = u.forklaring; forklaring.hidden = false;
      prata(D.RATT + " " + u.forklaring);
      visaNasta();
    } else {
      S.fel++;
      markera(i, "fel");
      if (S.fel === 1) prata(D.FEL1);
      else { markera(u.r, "puls"); prata(D.FEL2); skicka("hint"); }
    }
  }

  /* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
  function visaNasta() {
    $("nastarad").hidden = false;
    $("nasta").scrollIntoView({ block: "nearest" });
  }

  function nasta() {
    if (!S.svarad) return;
    S.svarad = false;
    if (S.timer) { clearTimeout(S.timer); S.timer = null; }
    tyst();
    S.idx++;
    if (S.idx >= items().length) { nivaKlar(); return; }
    visa();
  }

  function nivaKlar() {
    $("spela").hidden = true;
    $("niva-titel").textContent = S.niva < 3 ? "Nivån är klar!" : "Alla nivåer är klara!";
    $("niva-stjarnor").textContent = "5 uppgifter gjorda · " + S.stjarnor + " stjärnor";
    $("nivaklar").hidden = false;
    prata(D.NIVA_KLAR);
    var knapp = $("niva-vidare");
    knapp.textContent = S.niva < 3 ? "Nästa nivå" : "Se resultat";
    knapp.onclick = function () {
      $("nivaklar").hidden = true;
      if (S.niva < 3) {
        S.niva++; S.idx = 0; $("spela").hidden = false; visa();
        skicka("level", S.niva);
        prata(D.NIVAER[S.niva - 1].intro);
      } else slut();
    };
  }

  function slut() {
    $("slutskarm").hidden = false;
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av 15";
    prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
    skicka("round_done", Math.round(S.stjarnor / 15 * 100));
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, svarad: false, ljud: ljud };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    skicka("round_start");
    skicka("level", 1);
    visa();
    prata(D.NIVAER[0].intro);
  }

  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });
  $("nasta").addEventListener("click", nasta);

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta, items: items, nu: nu, rita: rita };
})();
