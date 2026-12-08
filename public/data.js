/* Troslivet – data. Hur Sverige tror, då och nu. Religionskunskap åk 4–6
   (Lgr22 RE.4-6.2.3 och RE.4-6.1.6). 15 uppgifter i tre nivåer.
   All text som appen säger står här, så mp3.py kan spela in exakt samma meningar. */
(function () {
  var NIVAER = [
    { intro: "Nivå ett. Sverige i dag. Titta på bilden och välj rätt svar." },
    { intro: "Nivå två. Då och nu. Hur har det förändrats?" },
    { intro: "Nivå tre. Vad är vad? Religion och livsåskådning." }
  ];

  /* ritning: kyrka | cirkel | tomt | moske | synagoga | kurva | kurva2 | skilsmassa |
     lagbok | flytt | tanke | medlem | symboler | livsaskadning | stad */
  var U = [
    /* Nivå 1 – Sverige i dag */
    { niva: 1, ritning: "kyrka",
      fraga: "Vilken är den största religiösa gemenskapen i Sverige i dag?",
      alt: ["Svenska kyrkan", "Judiska församlingen", "Sveriges moskéer"], r: 0,
      forklaring: "Svenska kyrkan är den största religiösa gemenskapen i Sverige. År 2023 var ungefär 52 procent av befolkningen medlem, det vill säga drygt 5 miljoner människor." },
    { niva: 1, ritning: "cirkel",
      fraga: "Ungefär hur stor del av Sveriges befolkning är medlem i Svenska kyrkan i dag?",
      alt: ["Ungefär hälften", "Nästan alla", "Ungefär en av tio"], r: 0,
      forklaring: "År 2023 var 52,1 procent av befolkningen medlem i Svenska kyrkan, alltså ungefär hälften. Andelen sjunker varje år." },
    { niva: 1, ritning: "tomt",
      fraga: "Vad kallas det när en människa inte tror på någon gud?",
      alt: ["Ateism", "Buddhism", "Protestantism"], r: 0,
      forklaring: "Ateism betyder att man inte tror på någon gud. I undersökningar svarar ungefär var tredje person i Sverige att hen inte tillhör någon religion." },
    { niva: 1, ritning: "moske",
      fraga: "Vad kallas muslimernas byggnad för bön?",
      alt: ["Moskén", "Synagogan", "Kyrkan"], r: 0,
      forklaring: "Moskén är muslimernas bönehus. Islam kom till Sverige med invandring under 1900-talet, och i dag finns moskéer i många svenska städer." },
    { niva: 1, ritning: "synagoga",
      fraga: "Vad kallas judarnas byggnad för bön och samling?",
      alt: ["Synagogan", "Klostret", "Stupan"], r: 0,
      forklaring: "Synagogan är judarnas bönehus. Judendomen har funnits i Sverige sedan 1700-talet, och den första synagogan byggdes i Stockholm år 1870." },

    /* Nivå 2 – då och nu */
    { niva: 2, ritning: "kurva",
      fraga: "Hur stor del av befolkningen var medlem i Svenska kyrkan år 1972?",
      alt: ["Över 90 procent", "Ungefär hälften", "Ungefär 20 procent"], r: 0,
      forklaring: "År 1972 var 95,2 procent av befolkningen medlem i Svenska kyrkan. I dag är andelen ungefär hälften, så den har minskat kraftigt." },
    { niva: 2, ritning: "kurva2",
      fraga: "Hur har andelen medlemmar i Svenska kyrkan förändrats sedan 1970-talet?",
      alt: ["Den har minskat kraftigt", "Den har varit lika stor", "Den har ökat kraftigt"], r: 0,
      forklaring: "Andelen medlemmar har sjunkit varje år: från 95,2 procent 1972 till 52,1 procent 2023. Färre döps, och fler väljer att gå ur kyrkan." },
    { niva: 2, ritning: "skilsmassa",
      fraga: "Vad hände år 2000 mellan Svenska kyrkan och den svenska staten?",
      alt: ["De skildes åt", "Kyrkan förbjöds", "Staten tog över kyrkorna"], r: 0,
      forklaring: "Den 1 januari 2000 skildes Svenska kyrkan från staten. Kyrkan blev ett eget samfund, och staten bestämmer inte längre över kyrkans inre frågor." },
    { niva: 2, ritning: "lagbok",
      fraga: "Religionsfriheten blev svensk lag 1951. Vad betyder den?",
      alt: ["Man får välja sin tro själv", "Alla måste gå i kyrkan", "Staten väljer åt medborgarna"], r: 0,
      forklaring: "Religionsfriheten betyder att var och en får tro på vad hen vill, byta religion eller inte tillhöra någon religion alls. Sedan 1974 står den i regeringsformen." },
    { niva: 2, ritning: "flytt",
      fraga: "Varför finns det fler religioner i Sverige i dag än för hundra år sedan?",
      alt: ["Människor har flyttat hit", "Skolan har bytt ämnen", "Kyrkorna har delat sig"], r: 0,
      forklaring: "Under 1900-talet flyttade människor från många länder till Sverige, och de tog sina religioner med sig. Därför finns i dag både moskéer, synagogor, ortodoxa kyrkor och tempel här." },

    /* Nivå 3 – vad är vad */
    { niva: 3, ritning: "tanke",
      fraga: "Vad menas med en livsåskådning?",
      alt: ["Ett sätt att se på livet", "En sorts helgdag", "En byggnad för bön"], r: 0,
      forklaring: "En livsåskådning är ett sätt att se på livet och på vad som är viktigt. En religion är en livsåskådning, men det finns också livsåskådningar utan gud." },
    { niva: 3, ritning: "medlem",
      fraga: "Vad är skillnaden mellan att tillhöra en religion och att tro?",
      alt: ["Man kan tillhöra utan att tro", "Det är alltid samma sak", "Den som tror måste vara medlem"], r: 0,
      forklaring: "Att tillhöra handlar om medlemskap och gemenskap. Att tro är något man gör själv. Man kan vara medlem utan att tro, och tro utan att vara medlem." },
    { niva: 3, ritning: "bok",
      fraga: "Vilket av dessa räknas som en religion?",
      alt: ["Kristendomen", "Ateismen", "Humanismen"], r: 0,
      forklaring: "Kristendomen är en religion med heliga skrifter, ritualer och föreställningar om Gud. Ateism och humanism är livsåskådningar som inte bygger på någon gud." },
    { niva: 3, ritning: "livsaskadning",
      fraga: "Vilken av dessa är en livsåskådning utan gud?",
      alt: ["Humanismen", "Hinduismen", "Judendomen"], r: 0,
      forklaring: "Humanismen är en sekulär livsåskådning: människan och hennes ansvar står i centrum, utan någon gud. Hinduism och judendom är religioner." },
    { niva: 3, ritning: "stad",
      fraga: "Sverige kallas ibland ett sekulärt land. Vad betyder sekulär?",
      alt: ["Religionen har mindre plats", "Alla måste be varje dag", "Staten äger alla kyrkor"], r: 0,
      forklaring: "Sekulär betyder att religionen har mindre plats i staten och i vardagen. Stat och kyrka är skilda åt, men religioner finns förstås fortfarande i samhället." }
  ];

  U.forEach(function (u, i) { u.nr = i + 1; });

  window.TROSLIV = {
    NIVAER: NIVAER,
    UPPGIFTER: U,
    RATT: "Rätt!",
    FEL1: "Inte den. Tänk efter och försök igen.",
    FEL2: "Nu pulserar rätt svar. Läs förklaringen.",
    NIVA_KLAR: "Nivån är klar!",
    ALLA_KLARA: "Alla nivåer är klara!",
    SLUT_RAD: "Du vet hur Sverige tror, då och nu."
  };
})();
