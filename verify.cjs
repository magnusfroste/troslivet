/* verify.cjs – Troslivet. Kör: node verify.cjs */
const fs = require("fs");
global.window = {};
require("./public/data.js");
const D = window.TROSLIV;
let fel = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fel++; console.log("FEL:", m); } };

ok(D.UPPGIFTER.length === 15, "15 uppgifter, fick " + D.UPPGIFTER.length);
for (const niva of [1, 2, 3]) {
  const u = D.UPPGIFTER.filter(x => x.niva === niva);
  ok(u.length === 5, "nivå " + niva + " har 5 uppgifter, fick " + u.length);
}
const fragor = new Set();
D.UPPGIFTER.forEach((u, i) => {
  ok(u.alt.length === 3, "uppgift " + (i + 1) + " har tre alternativ");
  ok(u.r >= 0 && u.r < 3, "uppgift " + (i + 1) + " har rätt index");
  ok(new Set(u.alt).size === 3, "uppgift " + (i + 1) + " har tre olika alternativ");
  ok(!!u.forklaring && u.forklaring.length > 60, "uppgift " + (i + 1) + " har förklaring på minst 60 tecken");
  ok(!!u.ritning, "uppgift " + (i + 1) + " har ritning");
  ok(u.fraga.includes("?"), "uppgift " + (i + 1) + " är en fråga");
  ok(u.alt[u.r].length <= 42, "uppgift " + (i + 1) + ": rätt svar ryms på ett kort");
  fragor.add(u.fraga);
  ok(!u.fraga.toLowerCase().includes(u.alt[u.r].toLowerCase()), "uppgift " + (i + 1) + ": frågan avslöjar svaret");
});
ok(fragor.size === 15, "15 unika frågor, fick " + fragor.size);

// ritningar som app.js kan rita
const app = fs.readFileSync("./public/app.js", "utf8");
D.UPPGIFTER.forEach((u, i) => {
  ok(app.includes("function " + u.ritning + "Svg"), "uppgift " + (i + 1) + ": app.js saknar " + u.ritning + "Svg");
});

// fakta – rätt svar ska vara det som står i facit
const q = (t) => D.UPPGIFTER.find(u => u.fraga.includes(t));
ok(q("största religiösa").alt[q("största religiösa").r] === "Svenska kyrkan", "största gemenskapen = Svenska kyrkan");
ok(q("hur stor del").alt[q("hur stor del").r] === "Ungefär hälften", "medlemsandel i dag ≈ hälften (52,1 % 2023)");
ok(q("inte tror på någon gud").alt[q("inte tror på någon gud").r] === "Ateism", "ateism = ingen gud");
ok(q("muslimernas").alt[q("muslimernas").r] === "Moskén", "muslimernas bönehus = moskén");
ok(q("judarnas").alt[q("judarnas").r] === "Synagogan", "judarnas bönehus = synagogan");
ok(q("1972").alt[q("1972").r] === "Över 90 procent", "1972 = 95,2 % medlemmar");
ok(q("förändrats sedan 1970").alt[q("förändrats sedan 1970").r] === "Den har minskat kraftigt", "medlemskapet har minskat");
ok(q("år 2000").alt[q("år 2000").r] === "De skildes åt", "2000 = stat och kyrka skildes");
ok(q("1951").alt[q("1951").r] === "Man får välja sin tro själv", "1951 = religionsfrihet");
ok(q("fler religioner").alt[q("fler religioner").r] === "Människor har flyttat hit", "invandring förde hit religioner");
ok(q("livsåskådning?").alt[q("livsåskådning?").r] === "Ett sätt att se på livet", "livsåskådning = sätt att se på livet");
ok(q("tillhöra en religion").alt[q("tillhöra en religion").r] === "Man kan tillhöra utan att tro", "tillhöra ≠ tro");
ok(q("räknas som en religion").alt[q("räknas som en religion").r] === "Kristendomen", "kristendomen är en religion");
ok(q("utan gud").alt[q("utan gud").r] === "Humanismen", "humanismen är sekulär");
ok(q("sekulär").alt[q("sekulär").r] === "Religionen har mindre plats", "sekulär = religionen har mindre plats");

// röst: varje mening som sägs ska ha en fil
const lines = JSON.parse(fs.readFileSync("./public/ljud/lines.js", "utf8")
  .replace("window.__ROST = ", "").replace(/;\s*$/, ""));
const behov = [];
D.NIVAER.forEach(x => behov.push(x.intro));
D.UPPGIFTER.forEach(u => { behov.push(u.fraga); behov.push(D.RATT + " " + u.forklaring); });
[D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA, D.SLUT_RAD].forEach(x => behov.push(x));
let saknas = 0;
for (const t of new Set(behov)) if (!lines[t]) { saknas++; console.log("SAKNAR RÖST:", t); }
ok(saknas === 0, "alla " + new Set(behov).size + " repliker har mp3, " + saknas + " saknas");

// kodkrav
const html = fs.readFileSync("./public/index.html", "utf8");
ok(!/speechSynthesis/.test(app + html), "ingen talsyntes i koden");
ok(html.indexOf("ljud/lines.js") < html.indexOf("ljud/rosten.js"), "lines.js före rosten.js");
ok(html.includes("kotten.js"), "kodsnutten finns");
ok(html.includes('lang="sv"'), "lang=sv");
const lankar = [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map(m => m[1]);
ok(lankar.filter(h => !h.startsWith("#") && !h.startsWith("./")).length === 0, "inga länkar ut: " + lankar.join(","));
ok(fs.existsSync("./public/kort.png"), "kort.png finns");
["icon-192.png", "icon-512.png", "apple-touch-icon.png", "favicon-48.png", "site.webmanifest"].forEach(f =>
  ok(fs.existsSync("./public/" + f), "saknar " + f));

console.log(fel === 0 ? "ALLA " + n + " KONTROLLER OK" : fel + " fel av " + n);
process.exit(fel ? 1 : 0);
