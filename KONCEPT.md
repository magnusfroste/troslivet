# Troslivet – hur Sverige tror, då och nu

**Mål:** en sak – att förstå religionernas plats i Sverige i dag och hur den förändrats, samt att
skilja på religion och livsåskådning.

**Målgrupp:** religionskunskap åk 4–6 (9–12 år). Läses själv; frågan finns också som mp3.

**Kärnmekanik:** en fråga, tre kort, en ritad scen som bär fakta (munkdiagram 52 %, stapeldiagram
1972/2023, stat och kyrka med bruten länk, karta med pil in till Sverige, person med tankebubbla).
Tryck på kortet – rätt kort blir grönt, fel kort blir rött och man får försöka igen. Efter två fel
pulserar rätt kort och förklaringen visas. Stjärna bara vid rätt på första försöket.

**Session:** 15 uppgifter i tre nivåer om fem, ca 5 minuter.

**Belöning:** antal stjärnor av 15, och en rad barnet kan berätta: "Visste du att nästan alla var
med i Svenska kyrkan förr, men nu är det bara hälften?"

**Lgr22 (RE åk 4–6):**
- RE.4-6.2.3 – "Människors religiösa och livsåskådningsmässiga tillhörighet i Sverige i dag samt hur detta har förändrats över tid."
- RE.4-6.1.6 – "Begreppen religion och livsåskådning samt några livsåskådningar som inte har en gud."

**Fakta och källor:** Svenska kyrkans medlemsstatistik 1972–2025 (95,2 % 1972; 82,9 % 2000;
52,1 % 2023), skilsmässan stat–kyrka 1 januari 2000, religionsfriheten 1951 (regeringsformen 1974),
SOM-undersökningarna om andelen utan religionstillhörighet (ungefär var tredje). Källan anges i
appens vuxentext.

**Varför iPad:** allt ryms på en skärm, korten är stora tryckytor, ingen scroll, ingen inloggning,
ljudet är förinspelat (omni) så det fungerar i tyst klassrum med texten kvar på skärmen.

**Testplan (mätbar):**
1. 1024×768, 768×1024, 390×844, 1440×900: `scrollHeight-innerHeight = 0` och
   `scrollWidth-innerWidth = 0` efter att startskärmen stängts.
2. Hela sessionen spelas med `Input.dispatchTouchEvent`; stjärnor, nivåbyte och slutskärm stämmer.
3. Varje fråga: rätt svarskort finns i DOM och ligger inom kortradens box.
4. `grep -c speechSynthesis` = 0; alla 38 repliker har mp3 (verify.cjs).
5. Kotten-hörnet tomt i start, spel och slut på alla tre storlekar.
