# Miért más hosszú az FM-antenna, mint a wifié? – elektromágneses hullám
tantárgy: Fizika · évfolyam: 9–10. · témakör: 11. A hullámok szerepe a kommunikációban

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/fizika-9-10/09-radiohullam.md

  Egyszerűsítések (a modell becsülete):
  - A hullámot egy vonal mentén rajzoljuk (az elektromos mező nyilai); a valóságban az antennából
    minden irányba szétterjed, és távolodva gyengül.
  - Az idő lassítva látszik; a hullámhosszak az 1. és 3. lépésben méretarányosak.
  - Az antennák a legegyszerűbb, negyedhullámú pálcaantennák (fémfelület fölött). A valódi
    eszközökben sokszor más alakú (hajtogatott, nyomtatott) antenna van, de a mérete λ-hoz igazodik.
  - A spektrum sávhatárai megegyezés kérdése, a szomszédos sávok átfednek.
  - A wifi-router intenzitása pontszerű, minden irányba egyformán sugárzó adó modelljéből:
    S = P / (4π · r^2).
-->

## Közös

### Feliratok
- modell: modell
- vázlat: vázlat
- lassítva: lassítva
- frekvencia név: frekvencia
- hullámhossz név: hullámhossz
- FM név: FM-rádió
- wifi név: wifi
- mobil név: mobil
- középhullám név: középhullám
- sütő név: mikrohullámú sütő

### Adatok
- fénysebesség vákuumban: 300 000 km/s
- FM-sáv: 87,5–108 MHz
- FM példa frekvencia: 100 MHz
- középhullám példa frekvencia: 540 kHz
- mobil frekvencia: 900 MHz
- wifi frekvencia: 2,4 GHz
- wifi felső sáv: 5 GHz

## 1. Tippelj előbb!
Ugyanolyan messze van tőled egy FM-rádióadó antennája és a wifi-router. Mindkettő egyszerre kezd sugározni.

==Melyik jele ér oda előbb?== Az FM {FM példa frekvencia}-en, a wifi {wifi frekvencia}-en sugároz – ez 24-szer nagyobb frekvencia.

> megjegyzés: Szavaztasd meg az osztályt, mielőtt valaki gombot nyom!

### Feliratok
- tipp kérdés: Melyik ér előbb a vevőhöz?
- tipp FM gomb: Az FM-rádió jele
- tipp wifi gomb: A wifi jele
- tipp egyszerre gomb: Egyszerre érnek oda
- tippelj: Tippelj a panelen!
- vevő: vevő
- egyszerre: Egyszerre értek oda!
- tipp jó: Jól tippeltél.
- tipp rossz: Nem – a sebességük ugyanaz.
- méretarány: a hullámhosszak méretarányosak
- valódi idő: valójában # m-t # ns alatt tesz meg

### Adatok
- verseny távolsága: 7 m

## 2. Nem hang, hanem mező
Tévhit: a rádióhullám hang. A **kötélhullámban** a kötél pontjai rezegnek, a hangban a levegő.

A rádióhullámban ==nem anyag rezeg, hanem az elektromos és a mágneses mező==. Ezért légüres térben is terjed: így beszélünk az űrszondákkal.

> megjegyzés: A hang csak „utas”: a rádió a vevőben alakítja vissza hanggá.

### Feliratok
- kötélhullám: kötélhullám
- kötél magyarázat: a kötél egy pontja fel-le rezeg
- em hullám: elektromágneses hullám
- antenna: antenna
- E mező: elektromos mező
- B mező: mágneses mező
- mező magyarázat: itt nem anyag, csak a mező rezeg
- vákuum: légüres térben is terjed

## 3. c = λ · f
Az antenna másodpercenként f-szer rezeg, és minden rezgés egy λ hosszú hullámot indít:

képlet: c = λ · f

Itt `c` a fény sebessége, `λ` a hullámhossz, `f` a frekvencia. Húzd a csúszkát! ==Nagyobb `f` → rövidebb `λ`, a sebesség ugyanaz:== {fénysebesség vákuumban}.

### Feliratok
- frekvencia csúszka: Az adó frekvenciája
- minden frekvencián: minden frekvencián ugyanannyi
- vonalzó: méter

## 4. Az antenna a hullámhosszhoz igazodik
Az antenna akkor sugároz és vesz jól, ha **rezonál** a hullámmal. A legegyszerűbb pálcaantenna hossza ==a hullámhossz negyede (λ/4)==.

Ezért hosszú az autó FM-antennája, és ezért fér el a mobil antennája a telefonban.

> megjegyzés: Középhullámon ({középhullám példa frekvencia}) λ ≈ 555 m – ott maga az adótorony az antenna.

### Feliratok
- antenna gomb: #
- negyed: λ/4
- áram eloszlása: az áram a pálcán
- telefon: telefon
- fém alap: fémfelület (pl. autótető)
- méretarányos: méretarányos

## 5. Hogyan visz hangot a hullám?
Az egyenletes vivőhullám önmagában nem hordoz üzenetet. A hangjelet **ráültetjük**:

- AM: a hang a hullám **amplitúdóját** változtatja,
- FM: a hang a hullám **frekvenciáját** változtatja.

==Az információ a változásban van.== Kapcsold ki a hangot: a vivő marad, az üzenet eltűnik.

### Feliratok
- hangjel: hangjel (a mikrofonból)
- vivő: vivőhullám
- modulált AM: amplitúdómodulált jel (AM)
- modulált FM: frekvenciamodulált jel (FM)
- AM gomb: AM
- FM gomb: FM
- hang be gomb: Kapcsold be a hangot
- hang ki gomb: Kapcsold ki a hangot
- csend: csend – nincs mit átvinni
- vivő gyorsabb: a valódi vivő ≈ #-szor gyorsabban rezeg

### Adatok
- hangátvitel felső határa FM-adásban: 15 kHz

## 6. Egy hullám, sok név
A rádió, a mikrohullám, a fény és a röntgen ==ugyanaz a fajta hullám, csak más a frekvenciája==. Mind {fénysebesség vákuumban} sebességgel halad.

Csúsztasd a jelölőt! Figyeld, mekkora tárgyhoz mérhető a hullámhossz.

> megjegyzés: Látható fény csak egy keskeny csík: {látható fény}.

### Feliratok
- spektrum csúszka: Frekvencia (log. skála)
- sáv rádió: rádió
- sáv mikro: mikrohullám
- sáv infra: infravörös
- sáv látható: látható
- sáv UV: UV
- sáv röntgen: röntgen
- sáv gamma: gamma
- frekvencia tengely: f (Hz)
- hullámhossz tengely: λ
- akkora mint: a hullámhossz ≈ akkora, mint
- futballpálya: egy futballpálya
- ember: egy ember
- pénzérme: egy pénzérme
- hajszál: egy hajszál vastagsága
- baktérium: egy baktérium
- vírus: egy vírus
- atom: egy atom
- atommag: egy atommag

### Adatok
- rádió és mikrohullám határa: 1 m
- mikrohullám és infravörös határa: 1 mm
- látható fény: 380–750 nm
- UV és röntgen határa: 10 nm
- röntgen és gamma határa: 0,01 nm
- futballpálya hossza: 105 m
- ember magassága: 1,7 m
- pénzérme átmérője: 2 cm
- hajszál vastagsága: 70 µm
- baktérium hossza: 2 µm
- vírus átmérője: 100 nm
- atom átmérője: 0,1 nm
- atommag átmérője: 10 fm

## 7. Sütő és wifi: ugyanaz a sáv
A mikrohullámú sütő {sütő frekvenciája}-en dolgozik, a wifi {wifi frekvencia}-en. A különbség a **teljesítmény**: {sütő teljesítménye} kontra {wifi adó teljesítménye}.

A sütő fémdoboza bent tartja a hullámot. A router jele szétterjed, és ==a távolság négyzetével gyengül==.

> megjegyzés: Húzd a csúszkát, és hasonlítsd a napfényhez!

### Feliratok
- sütő magyarázat: fémdoboz zárja körbe
- router: wifi-router
- router magyarázat: minden irányba szétsugároz
- távolság csúszka: Távolság a routertől
- intenzitás cím: Mennyi teljesítmény jut 1 m²-re?
- napfény: napfény (tiszta, déli égbolt)
- wifi itt: wifi # távolságban
- napfény arány: a napfény ≈ #-szor erősebb

### Adatok
- sütő frekvenciája: 2,45 GHz
- sütő teljesítménye: 800 W
- wifi adó teljesítménye: 0,1 W
- napfény intenzitása: 1000 W/m²
- alapértelmezett távolság: 2 m
<!-- wifi: az EU-ban a 2,4 GHz-es sávban legfeljebb 100 mW (EIRP) – ETSI EN 300 328; napfény ≈ 1000 W/m² a felszínen derült, déli égbolt mellett (szabványos AM1.5 spektrum: 1000 W/m²). -->

## 8. Tévhit: a wifi olyan, mint a röntgen?
Mindkettő elektromágneses hullám, de nem mindegy, mekkora a frekvencia.

A rádió, a mikrohullám, a fény legfeljebb **melegít**. ==Csak a nagyon nagy frekvenciájú hullám (távoli UV, röntgen, gamma) üthet ki elektront az atomból== – ez az **ionizáló** sugárzás.

> megjegyzés: Hogy miért a frekvencia dönt, a fényelektromos jelenségnél látod.

### Feliratok
- forrás gomb: #
- röntgen név: orvosi röntgen
- UV név: napfény UV-B
- fény név: zöld fény
- nem ionizáló: nem ionizáló: legfeljebb melegít
- ionizáló: ionizáló: elektront üthet ki
- melegít: az atom csak élénkebben rezeg
- kiüt: kiütött elektron
- határ: határ ≈ #

### Adatok
- ionizáló határ hullámhossza: 100 nm
- zöld fény hullámhossza: 550 nm
- UV-B hullámhossza: 300 nm
- orvosi röntgen hullámhossza: 0,02 nm
<!-- Az ionizáló határ nem éles: ≈ 10 eV fotonenergia, kb. 100–125 nm (WHO / ICNIRP). Az UV-B (280–315 nm) nem ionizál, mégis károsítja a bőrt: közvetlenül a DNS-molekulát gerjeszti. Orvosi röntgen: 30–120 keV, λ ≈ 0,01–0,04 nm. -->

## 9. Összefoglalás
- A rádióhullám **elektromágneses hullám**: a mező rezeg, nem anyag; légüres térben is terjed.
- ==Minden frekvencián ugyanolyan gyors:== `c ~= 3,00 * 10^8 m/s`.
- `c = λ * f`: nagyobb `f` → rövidebb `λ` → kisebb antenna (≈ `λ/4`).
- Hangot AM vagy FM ültet a vivőre.
- Csak a nagyon nagy frekvencia ionizál.

### Feliratok
- össz mező cím: mező rezeg, nem anyag
- össz mező szöveg: légüres térben is terjed
- össz sebesség cím: minden frekvencia egyformán gyors
- össz sebesség szöveg: c ≈ 300 000 km/s
- össz antenna cím: antenna ≈ λ/4
- össz antenna szöveg: FM 75 cm · wifi 3 cm
- össz moduláció cím: a hang „utas” a vivőn
- össz moduláció szöveg: AM: amplitúdó · FM: frekvencia
- össz spektrum cím: rádiótól a gammáig
- össz spektrum szöveg: egy hullám, sok frekvencia
- össz ionizáló cím: csak a legnagyobb f ionizál
- össz ionizáló szöveg: wifi, rádió, fény: legfeljebb melegít

<!-- Fizikai ellenőrzés (2026-12-02, Python-számolással, a lecke L.checks() függvénye is futtatja):
  c = 299 792 458 m/s ≈ 3,00 · 10^8 m/s (SI-definíció); λ = c / f:
  100 MHz → 3,00 m (λ/4 = 75 cm) · 540 kHz → 555 m · 900 MHz → 33,3 cm (λ/4 = 8,3 cm) ·
  2,4 GHz → 12,5 cm (λ/4 = 3,1 cm) · 2,45 GHz → 12,2 cm · 5 GHz → 6,0 cm (λ/4 = 1,5 cm).
  2,4 GHz / 100 MHz = 24. Verseny: 7 m / c = 23,3 ns.
  Wifi intenzitás: 0,1 W / (4π · (2 m)^2) ≈ 0,0020 W/m²; a napfény (1000 W/m²) ennek ≈ 500 000-szerese;
  1 m-en ≈ 0,0080 W/m² (≈ 126 000-szoros).
  Vivő / hang: 100 MHz / 15 kHz ≈ 6700.
  Sávhatárok (szokásos megegyezés): rádió/mikrohullám 1 m (300 MHz), mikrohullám/infra 1 mm (300 GHz),
  látható 380–750 nm, UV/röntgen 10 nm, röntgen/gamma 0,01 nm (a két utóbbi átfed, a keletkezés módja különbözteti meg).
  Léptéktárgyak: futballpálya 100–110 m (FIFA: 105 m ajánlott), pénzérme ≈ 2 cm (forintérmék 16–27 mm),
  emberi hajszál 50–100 µm, E. coli ≈ 2 µm, influenzavírus ≈ 100 nm, atom ≈ 0,1 nm, atommag ≈ 1–15 fm.
-->
