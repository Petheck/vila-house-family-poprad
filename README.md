# Vila House Family – Poprad

Jednostránková webstránka (landing page) pre ubytovanie **Vila House Family**,
Magurská 3319/10, 058 01 Poprad – Veľká.

Statický web bez build procesu – čisté HTML, CSS a JavaScript.
Rezervácie neprebiehajú na tomto webe, všetky tlačidlá vedú na portál
[Hauzi.sk](https://www.hauzi.sk/vila-house-family).

## Štruktúra

```
index.html      štruktúra stránky
styles.css      dizajn (paleta: tlmená zelená, béžová, zlatý akcent)
script.js       dáta izieb, karty, detailné okná, galéria, lightbox
img/            fotografie + logo
favicon.ico
```

## Sekcie

1. Hero s hlavnou fotografiou a CTA na rezerváciu
2. Pás s rýchlym prehľadom (nástup, parkovanie, WiFi, wellness, raňajky)
3. O vile – poloha a atmosféra
4. Izby a apartmány – 7 kariet s rozklikávateľným detailom a galériou
5. Wellness a relax
6. Vybavenie a výhody
7. Galéria s lightboxom
8. Poloha + mapa
9. Kontakt a rezervácia

## Pridanie alebo úprava izby / apartmánu

Všetko je v poli `ROOMS` na začiatku [`script.js`](script.js). Doplnením
položky sa automaticky vygeneruje karta aj detailné okno:

```js
{
  id: 'unikatny-identifikator',
  name: 'Názov izby',
  type: 'Izba',            // alebo 'Apartmán'
  capacity: 2,
  bedrooms: '1 spálňa',
  size: '15 m²',
  floor: 'Podkrovie',      // alebo null
  minNights: 1,
  tags: ['WiFi', 'Balkón'],
  equipment: ['internet (WiFi)', 'chladnička'],
  rooms: [{ title: '1× spálňa', text: '1× manželská posteľ' }],
  images: ['nazov-fotky1.jpg', 'nazov-fotky2.jpg']
}
```

Fotky do hlavnej galérie sa pridávajú do poľa `GALLERY` v tom istom súbore.
Spoločné priestory (kuchyňa, jedálňa, wellness) sú v poli `SHARED` a zobrazujú
sa v detaile každej izby.

Cena a odkaz na rezervácie sú konštanty `PRICE_TEXT` a `BOOKING_URL`.

## Lokálny náhľad

```bash
python -m http.server 5599
```

Potom otvorte <http://localhost:5599>.

## Nasadenie

Stránka je statická, dá sa nasadiť kdekoľvek – napríklad cez GitHub Pages
(Settings → Pages → Deploy from branch → `main` / `root`).

## Logo

`img/logo-mark.png` – samotná značka (hora s domčekom), používa sa v hlavičke
a v rezervačnom paneli.
`img/logo-full.png` – celé logo vrátane textu, používa sa v pätičke.
`img/logo.png`, `img/logo.jpg` – pôvodné zdrojové súbory.
