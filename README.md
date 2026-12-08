# Troslivet

Hur Sverige tror, då och nu. Religionskunskap åk 4–6 (Lgr22 RE.4-6.2.3 och RE.4-6.1.6).
15 frågor i tre nivåer, ritade scener, förinspelat ljud (omni), ingen inloggning, inga länkar ut.

Live: https://troslivet.shipholm.dev/

## Bygg och testa lokalt

```bash
python3 mp3.py          # röstfiler (kräver SHIPHOLM_API_KEY i miljön)
python3 gor_ikon.py     # ikoner och og-bild
node verify.cjs         # 190+ kontroller: data, ritningar, fakta, röst, kodkrav
python3 -m http.server 8080 -d public
```

## Filer

- `public/data.js` – alla 15 uppgifter och de meningar appen säger
- `public/app.js` – spelet och alla ritade scener (SVG, inga bildfiler)
- `public/ljud/` – mp3 + `lines.js` (text → fil) + `rosten.js` (uppspelning)
- `verify.cjs` – statisk kontroll av data, fakta, rösttäckning och kodkrav

## Publicering

Push till `main` bygger appen på Shipholm. Ingen `rebuild_app` behövs.
