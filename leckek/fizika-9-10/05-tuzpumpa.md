# Meggyújtható-e a vatta egy pumpával? – belső energia, a hőtan első főtétele
tantárgy: Fizika · évfolyam: 9–10. · témakör: 5. A melegítés és hűtés következményei

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/fizika-9-10/05-tuzpumpa.md

  A modell: ideális gáz (levegő, γ = 1,4). A gyors összenyomást/tágulást hőcsere nélkülinek
  (adiabatikusnak), a lassút állandó hőmérsékletűnek (izotermnek) veszi. A kiírt hőmérséklet,
  nyomás, munka a képletekből jön, NEM a kirajzolt részecskék átlagából: a részecskék csak
  szemléltetnek (kevés részecske, 2D, nincs ütközés egymással), sebességük ∝ √T.
  A valódi tűzpumpában a fal hőt vesz fel, a dugattyú szivárog – a valódi hőmérséklet ennél kisebb.
-->

## Közös

### Feliratok
- modell bélyeg: modell
- vázlat bélyeg: vázlat, nem méretarányos
- tengely V: V (cm³)
- tengely p: p (kPa)
- dugattyú: dugattyú
- vatta: vatta
- hőmérséklet felirat: hőmérséklet
- W előjel: W > 0: a gázon végzett munka
- Q előjel: Q > 0: a gáz hőt kap
- belső energia felirat: ΔE_b

### Adatok
- kezdeti hőmérséklet: 20 °C
- abszolút nulla fok: −273,15 °C
- adiabatikus kitevő: 1,4
- légnyomás: 100 kPa
- pumpa térfogata: 10 cm³

## 1. Tippelj előbb!
Egy vastag falú, átlátszó cső alján egy csipet vatta. Ha a dugattyút **gyorsan** lenyomod, a levegő a tizedére szorul össze. Tüzet senki nem gyújt.

==Hány fok lesz a levegő a csőben?== Válassz egy tippet! A választ a 6. lépésben kapod meg.

> megjegyzés: Ez a **tűzpumpa**. Délkelet-Ázsiában évszázadokig tűzgyújtásra használták.

### Feliratok
- tipp kérdés: Hány °C lesz a levegő a csőben?
- tipp A: kb. 25 °C
- tipp B: kb. 100 °C
- tipp C: kb. 450 °C
- tipp D: kb. 2000 °C
- a tipped: a tipped: #
- még nincs tipp: válassz egy tippet a panelen!
- tizedére: gyorsan a tizedére

## 2. Mi a hőmérséklet?
A gáz részecskéi rendezetlenül cikáznak. ==Minél melegebb a gáz, annál gyorsabbak.== Hűtsd le! {abszolút nulla fok} hőmérsékleten a mozgás a modell szerint megállna: ez az **abszolút nulla fok**, ennél hidegebb nincs.

A kelvinskála innen indul:

képlet: T = t + 273,15

*T* a hőmérséklet kelvinben, *t* Celsius-fokban.

### Feliratok
- hőmérséklet csúszka: hőmérséklet
- átlagsebesség: részecskék sebessége
- abszolút nulla: abszolút nulla
- celsius skála: Celsius
- kelvin skála: kelvin
- megállnak: a részecskék állnának

### Adatok
- levegő moláris tömege: 29 g/mol
- egyetemes gázállandó: 8,314 J/(mol·K)

## 3. Melegítés állandó nyomáson
Egy hengerben {edény térfogata} levegő van. A dugattyú szabadon mozog, ezért a nyomás állandó. Melegítsd! A gáz **kitágul**: térfogata a kelvinben mért hőmérséklettel arányos.

Közben ==a gáz munkát végez==: feltolja a dugattyút. A kapott hő egy része tehát nem melegít.

képlet: W_gáz = p · ΔV

### Feliratok
- melegítés csúszka: hőmérséklet
- szabad dugattyú: a dugattyú szabadon mozog
- főzőlap: főzőlap
- terület = munka: terület = p · ΔV = a gáz munkája
- sáv hő: kapott hő (Q)
- sáv belső: a belső energia nő
- sáv munka: a gáz munkája

### Adatok
- edény térfogata: 1000 cm³
- melegítés célhőmérséklete: 100 °C

## 4. Melegítés zárt edényben
Most rögzítsd a dugattyút: a térfogat nem változhat. Melegítéskor a részecskék gyorsabbak, gyakrabban és erősebben ütköznek a falnak: ==nő a nyomás==. A nyomás a kelvinben mért hőmérséklettel arányos, `p / T` állandó.

Itt nincs munka: a hő mind a belső energiát növeli.

> megjegyzés: Ezért nem szabad a dezodoros flakont a napon hagyni.

### Feliratok
- melegítés csúszka 2: hőmérséklet
- rögzített dugattyú: a dugattyú rögzítve
- nincs munka: ΔV = 0 → nincs munka

## 5. Két út ugyanoda
A **belső energia** (E_b) a részecskék mozgási energiájának összege. Növelheted **hőközléssel** (Q) és **munkavégzéssel** (W) is:

képlet: ΔE_b = Q + W

Fent melegítünk, lent összenyomunk: ==ugyanoda jutunk==. Melegedni tehát hőközlés nélkül is lehet!

> megjegyzés: A *W* előjele tankönyvenként eltér; itt a gázon végzett munka pozitív.

### Feliratok
- hőközlés: hőközléssel
- munkavégzés: munkavégzéssel
- ugyanoda: ugyanaz a hőmérséklet, ugyanaz a belső energia
- szigetelt: hőszigetelt cső
- rögzítve: rögzítve

### Adatok
- példa sűrítési arány: 10

## 6. Tűzpumpa
Nyomd le **gyorsan**! Nincs idő hőcserére (`Q ~= 0`): a munka mind a belső energiát növeli. A részecskék a mozgó dugattyúról ==gyorsabban pattannak vissza==, mint labda az ütőről. Nem a súrlódás melegít!

képlet: T_2 = T_1 · (V_1 / V_2)^0,4

Lassan nyomva a gáz hőt ad le.

> megjegyzés: Ne próbáld ki otthon!

### Feliratok
- sűrítési arány csúszka: sűrítési arány
- gyors gomb: gyors
- lassú gomb: lassú
- lenyom gomb: Lenyom
- gyulladás: a vatta meggyullad
- meggyulladt: meggyulladt!
- nem gyullad: nem gyullad meg
- gyors görbe: gyors: hőcsere nincs
- lassú görbe: lassú: T állandó
- a tipped volt: a tipped: #
- valóság: valódi pumpában a fal hűt: kevesebb

### Adatok
- sűrítési arány: 10
- vatta gyulladási hőmérséklete: kb. 400 °C
<!-- tájékoztató érték, lektor hagyja jóvá: a pamut (vatta) öngyulladási hőmérsékletét a szakirodalom
     kb. 400 °C körülire teszi (forrásonként és előkezeléstől függően ~250–450 °C). A lecke csak azt
     állítja, hogy a gyors, tízszeres sűrítés elméleti hőmérséklete ennél nagyobb. -->

## 7. Fordítva: a táguló gáz lehűl
Ha a gáz gyorsan **kitágul**, ő végez munkát (`W < 0`), belső energiája csökken: ==a gáz lehűl==. A távolodó dugattyúról a részecskék lassabban pattannak vissza.

Ezért hideg a szelepből kiáramló sűrített levegő, és így hűl le a felszálló levegő is, amikor felhő képződik.

### Feliratok
- tágulás csúszka: tágulási arány
- kihúz gomb: Kihúz
- sűrített levegő: sűrített levegő, 20 °C

### Adatok
- tágulási arány: 2

## 8. Visszafelé nem megy
Vedd ki a válaszfalat! A gáz **magától** kitölti a dobozt. Hogy a {részecskék száma} részecske egyszer mind visszagyűljön a bal felébe, annak esélye `(1/2)^N`. Valódi gázban 10^20-nál is több részecske van.

==Ez a folyamat magától nem fordul vissza.== Nézd meg visszajátszva: furcsa, ugye?

### Feliratok
- válaszfal: válaszfal
- bal oldalon: bal oldalon: #
- jobb oldalon: jobb oldalon: #
- esély: esély, hogy mind visszamegy:
- visszajátszás gomb: Visszajátszás
- visszafelé: visszafelé lejátszott felvétel
- sosem: ilyet a valóságban nem látsz

### Adatok
- részecskék száma: 40

## 9. Összefoglalás
- A hőmérséklet a részecskék mozgásáról szól; `T = t + 273,15`.
- Állandó nyomáson a gáz tágul és munkát végez; zárt edényben nő a nyomása.
- ==ΔE_b = Q + W==: hővel és munkával is melegíthetsz.
- Gyors összenyomás felmelegít, gyors tágulás lehűt.
- A szétterjedés magától nem fordul vissza.

### Feliratok
- össz 1 cím: a hőmérséklet
- össz 1: a részecskék mozgása
- össz 2 cím: melegítés
- össz 2: tágul vagy nő a nyomás
- össz 3 cím: első főtétel
- össz 3: két út: hő és munka
- össz 4 cím: tűzpumpa
- össz 4: gyors sűrítés: forró gáz
- össz 5 cím: megfordíthatatlan
- össz 5: magától nem gyűlik vissza

<!-- Fizikai ellenőrzés (2026-12-02, Pythonnal):
  T_2 = T_1 · r^(γ−1), T_1 = 293,15 K, γ = 1,4:  r = 10 → 736,3 K ≈ 463 °C;  r = 15 → 866,0 K ≈ 593 °C;
  r = 20 → 971,6 K ≈ 698 °C (egyezik a terv számpéldáival). Gyulladási küszöb 400 °C → r ≥ (673,15/293,15)^2,5 ≈ 8,0.
  p_2 = p_1 · r^γ: r = 10 → 2512 kPa. p_1 · V_1 = 100 kPa · 10 cm³ = 1,00 J.
  Belső energia (kétatomos gáz, f = 5): ΔE_b = 5/2 · n · R · ΔT = 5/2 · p_1 · V_1 · (T_2 − T_1) / T_1;
  adiabatikusan W = ΔE_b: r = 10 → 3,78 J. Izotermán W = p_1 · V_1 · ln r (r = 10 → 2,30 J), Q = −W.
  Tágulás (r = 2): T = 293,15 · 2^−0,4 = 222,2 K ≈ −51 °C.
  Állandó nyomás (1000 cm³, 100 kPa → n · R = 0,3411 J/K): 20 → 100 °C: W_gáz = p · ΔV = 27,3 J,
  ΔE_b = 68,2 J, Q = 95,5 J (Q = ΔE_b + W_gáz). Zárt edény: p = 100 kPa · 373,15/293,15 = 127,3 kPa, Q = ΔE_b = 68,2 J.
  Átlagsebesség (négyzetes közép): v = √(3 · R · T / M), M = 0,029 kg/mol: 293 K → 502 m/s.
  Visszarendeződés esélye: (1/2)^40 ≈ 9,1 · 10^−13 (független részecskék).
  A kódban L.checks() ellenőrzi a 10×, 15×, 20× sűrítés hőmérsékletét és az energiamérleget.
-->

<!-- Szakmai ellenőrzés: fizikatanár / tűzvédelmi szakember (lektor), dátum: –, ajánlás verziója: – (még nincs lektorálva: a vatta gyulladási hőmérséklete és a „ne próbáld ki otthon” megjegyzés) -->
