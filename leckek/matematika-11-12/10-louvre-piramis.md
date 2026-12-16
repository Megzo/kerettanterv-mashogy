# Milyen meredek a Louvre üvegpiramisa? – térelemek, hajlásszög, gúla, felszín, térfogat
tantárgy: Matematika · évfolyam: 11–12. · témakör: 8. Térgeometria

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/10-louvre-piramis.md

  Az 1. lépésben a panel első bekezdése a kérdés; a többi elmosódva látszik, és csak a tipp után válik olvashatóvá.
  A piramis kóddal rajzolt, sematikus gúla (nem fotó, nincs logó); az üvegtáblák rajzolata csak díszítés.
  A pontok betűi (A, B, C, D az alaplap csúcsai, E a gúla csúcsa, O az alaplap középpontja = a magasság talppontja,
  F a BC alapél felezőpontja, P és Q a 8. lépésben) a „### Feliratok” alatt vannak – tankönyvenként eltérhetnek.
  A jelek (a alapél, m testmagasság, m_o oldalmagasság, b oldalél, α az oldallap, β az oldalél hajlásszöge,
  T_a alapterület, A_p palást) és a tengelyszámok a vásznon kódban rögzítettek.
  Feliratban a # jel helyére a lecke számot vagy betűt ír.
  Minden számolt érték (szögek, hosszak, palást, térfogat, élpárok száma) a lecke számolásából jön; ha az
  „### Adatok” alatt kiírt érték nem egyezik vele, a lecke piros sávval jelez.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg, miért!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- bizonyítás: bizonyítás
- forrás bélyeg: a forrás is adat
- sematikus bélyeg: sematikus rajz
- forgasd felirat: forgasd egérrel (vagy A, D, W, S)
- alaphelyzet gomb: Nézet alaphelyzetbe
- A pont: A
- B pont: B
- C pont: C
- D pont: D
- E pont: E
- O pont: O
- F pont: F
- P pont: P
- Q pont: Q
- oldallap felirat: oldallap
- oldalél felirat: oldalél
- alaplap felirat: alaplap

### Adatok
<!-- forrás (az alábbiakra): Musée du Louvre, „A pyramid for a symbol” – „Pyramid: key figures”
     (https://www.louvre.fr/en/explore/the-palace/a-pyramid-for-a-symbol), megnyitva: 2026-12-16.
     Szó szerint: „Height: 21 m”, „Base width: 35 m”, „Base area: 1,000 m2”, „675 diamond-shaped glass panes and
     118 triangular glass panes”, „inaugurated on 29 March 1989”, építész: Ieoh Ming Pei.
     A 35 m-es alapélhez 35 · 35 = 1225 m² tartozik, nem 1000 – a lecke ezt nem javítja, hanem a 6. lépésben megmutatja. -->
- Louvre magassága: 21 m
- Louvre alapéle: 35 m
- Louvre alapterülete: 1000 m²
- rombuszok a Louvre szerint: 675
- háromszögek a Louvre szerint: 118
<!-- forrás: angol Wikipédia, „Louvre Pyramid” (https://en.wikipedia.org/wiki/Louvre_Pyramid), megnyitva: 2026-12-16.
     „it reaches a height of 21.6 metres” (hivatkozás: Glass on the Web), „Its square base has sides of 34 metres
     (112 ft) and a base surface area of 1,000 square metres” (hivatkozás: a Louvre sajtóközleménye). -->
- angol Wikipédia magassága: 21,6 m
- angol Wikipédia alapéle: 34 m
<!-- forrás: francia Wikipédia, „Pyramide du Louvre” (https://fr.wikipedia.org/wiki/Pyramide_du_Louvre), megnyitva:
     2026-12-16. „La pyramide mesure 21,64 mètres de hauteur”, „une base carrée de 35,42 mètres de côté” (hivatkozás
     nélkül; ugyanezt a Structurae adatlapja is írja – azt a gyártáskor nem lehetett megnyitni, HTTP 403), „Elle est
     recouverte de 603 losanges et de 70 triangles en verre” (hivatkozás: a Louvre 2014. szeptember 18-i sajtóanyaga,
     10. oldal). -->
- francia Wikipédia magassága: 21,64 m
- francia Wikipédia alapéle: 35,42 m
- rombuszok a francia Wikipédia szerint: 603
- háromszögek a francia Wikipédia szerint: 70
<!-- forrás (az alábbiakra): saját számolás a Louvre adataiból (a = 35 m, m = 21 m); a lecke újraszámolja és ellenőrzi. -->
- fél alapél: 17,5 m
- fél átló: 24,75 m
- oldalmagasság: 27,34 m
- oldalél hossza: 32,46 m
- oldallap hajlásszöge: 50,2°
- oldalél hajlásszöge: 40,3°
- alapterület számolva: 1225 m²
- palást területe: 1913,51 m²
- térfogat: 8575 m³

## 1. Melyik a meredekebb?
A Louvre üvegpiramisa **szabályos négyoldalú gúla**: alaplapja négyzet, csúcsa a négyzet középpontja fölött. ==Melyik meredekebb: az oldalél vagy az oldallap? Tippelj!==

Mindkettő {Louvre magassága}-t emelkedik. Az oldallap legmeredekebb vonala {fél alapél}, az oldalél {fél átló} vízszintes úton ér le. ==Rövidebb úton ugyanannyi emelkedés: az oldallap meredekebb.==

### Feliratok
- tipp kérdés: Melyik meredekebb az alaphoz képest?
- oldalél tipp: az oldalél
- oldallap tipp: az oldallap
- egyforma tipp: egyformán meredekek
- emelkedés sor: emelkedés
- út lap sor: vízszintes út az alapélig
- út él sor: vízszintes út a sarokig
- következtetés 1: ugyanannyi emelkedés, rövidebb út:
- következtetés 2: az oldallap meredekebb
- pontosan később: pontosan: 3–5. lépés

## 2. Metsző, párhuzamos, kitérő
Két egyenes a térben háromféle lehet. **Metsző**: egy közös pontjuk van. **Párhuzamos**: egy síkban vannak, és nincs közös pontjuk. **Kitérő**: nincs közös síkjuk – ==nem metszik egymást, mégsem párhuzamosak==. A piramis élei közül bármely kettő egy **élpár**: nézd meg, melyik fajtából hány van!

> megjegyzés: A síkban kitérő egyenes nincs – ezért csal a síkbeli tapasztalat.

### Feliratok
- cím 2: Hogyan állhat két egyenes a térben?
- metsző gomb: Metsző pár
- párhuzamos gomb: Párhuzamos pár
- kitérő gomb: Kitérő pár
- metsző: metsző
- párhuzamos: párhuzamos
- kitérő: kitérő
- élpárok sor: # élpár a piramis élei közül
- pár felirat: # és #
- metsző magyarázat: egy közös pontjuk van: #
- párhuzamos magyarázat: egy síkban vannak, nem találkoznak
- kitérő magyarázat: nem találkoznak, és nincs közös síkjuk
- tévhit 2: Ami nem metszi egymást, az párhuzamos.
- cáfolat 2: Nem: a térben lehet kitérő is!

### Adatok
<!-- forrás (az alábbiakra): saját számolás – 8 él, (8 · 7) : 2 = 28 élpár; közös csúcs: a csúcsban 4 él → 6 pár, a négy alapcsúcsban
     3–3 él → 4 · 3 = 12 pár, összesen 18; párhuzamos: a két szemközti alapélpár; kitérő: minden alapél a két, vele
     közös csúcs nélküli oldaléllel, 4 · 2 = 8. A lecke a Mat3D-gúla éllistájából számolja. -->
- élpárok: 28
- metsző élpárok: 18
- párhuzamos élpárok: 2
- kitérő élpárok: 8

## 3. Egyenes és sík hajlásszöge
Világítsunk felülről: az EC oldalél **merőleges vetülete** az alapsíkon az OC szakasz. Egyenes és sík **hajlásszöge** az egyenes és a vetülete szöge. Az EOC háromszög derékszögű, befogói a **testmagasság** (`m`) és a fél átló (`d/2`):

képlet: tg β = m / (d/2)

==Az oldalél hajlásszöge β ≈ {oldalél hajlásszöge}.==

### Feliratok
- cím 3: Egyenes és sík hajlásszöge
- vetület felirat: vetület
- merőleges vetítés: merőleges vetítés felülről
- kiterítve: a háromszög kiterítve
- tg béta sor: `tg β = m : (d/2) ≈ #`
- béta sor: `β ≈ #°`

## 4. Két sík hajlásszöge
A BCE oldallap és az alaplap a BC egyenesben metszi egymást. Két sík **hajlásszögét** a metszésvonalra merőleges síkban mérjük: itt az EF **oldalmagasság** és az FO szakasz szöge. ==Az oldallap hajlásszöge α ≈ {oldallap hajlásszöge}.== Forgasd a lapon a vonalat: a merőleges a legmeredekebb!

képlet: tg α = m / (a/2)

### Feliratok
- cím 4: Két sík hajlásszöge
- merőleges sík: a BC-re merőleges sík
- tg alfa sor: `tg α = m : (a/2) = #`
- alfa sor: `α ≈ #°`
- irány csúszka: a vonal iránya az alapélhez képest
- vonal hajlásszöge: a vonal hajlásszöge: #°
- grafikon cím: a vonal hajlásszöge az iránytól függően
- csúcs pont: merőleges: α
- él irány: ∥ oldalél: β
- tévhit 4: Az oldallap szögét az oldalél mentén mérjük.
- cáfolat 4: Nem: a metszésvonalra merőlegesen!

## 5. Egyetlen szám a meredekség?
„Ez a gúla ennyi fokos” – de melyik szög? A két derékszögű háromszögnek közös befogója `m`; a másik `a/2`, illetve `d/2`. Mivel `a/2 < d/2`, ==`tg α > tg β`, tehát `α > β` – minden szabályos négyoldalú gúlában.== Állítsd be a saját gúládat!

> megjegyzés: Meglepő: `tg α : tg β = √2`, akármilyen a gúla.

### Feliratok
- cím 5: Melyik a meredekebb – mindig?
- tévhit 5: A gúla meredeksége egyetlen szám.
- cáfolat 5: Nem: az oldallapé nagyobb, mint az oldalélé!
- alapél csúszka: alapél (a)
- magasság csúszka: testmagasság (m)
- oldallap háromszöge: oldallap: m és a/2
- oldalél háromszöge: oldalél: m és d/2
- arány sor: `tg α : tg β = √2 ≈ #`
- biz 1: közös befogó: `m`
- biz 2: `a/2 < d/2`, mert `d = a√2 > a`
- biz 3: `tg α = m : (a/2) > m : (d/2) = tg β`
- biz 4: hegyesszögnél a nagyobb tangenshez nagyobb szög tartozik: `α > β`

## 6. Mekkora a Louvre-piramis?
A források eltérnek: a Louvre honlapja {Louvre magassága} magasságot és {Louvre alapéle} alapélt ír, a Wikipédia angolul {angol Wikipédia magassága} és {angol Wikipédia alapéle}, franciául {francia Wikipédia magassága} és {francia Wikipédia alapéle}. ==Ettől a szögek akár másfél foknál többel is eltérnek: a forrás is adat.== Az alapterületet a Louvre {Louvre alapterülete}-nek írja. Számolj utána!

### Feliratok
- cím 6: Mekkora a Louvre-piramis?
- Louvre gomb: Louvre honlapja
- angol gomb: Wikipédia (angol)
- francia gomb: Wikipédia (francia)
- Louvre oszlop: Louvre
- angol oszlop: Wiki (angol)
- francia oszlop: Wiki (francia)
- magasság sor: magasság
- alapél sor: alapél
- alfa oszlop sor: oldallap szöge
- béta oszlop sor: oldalél szöge
- térfogat sor: térfogat
- alapterület állítás: a Louvre honlapján: alapterület #
- alapterület számolás: de `35 * 35 = #`

## 7. Mennyi üveg, mennyi levegő?
Az üveg a **palást**: négy egybevágó háromszög; az alaplap a föld. Egy háromszög területe `a * m_o / 2`, így a palást `A_p = 2 * a * m_o ≈` {palást területe}. A gúla térfogata ==`V = T_a * m / 3` = {térfogat}==. Hajtogasd ki a **test hálóját**: a síkba kiterített lapjait!

> megjegyzés: A gúla térfogatát a matek 7–8\/12 leckében méréssel láttuk; itt bizonyítás nélkül használjuk.

### Feliratok
- cím 7: Mennyi üveg, mennyi levegő?
- kihajtás csúszka: kihajtás
- alaplap sor: alaplap (kő, nem üveg)
- palást sor: palást (üveg)
- térfogat sor 7: térfogat
- háló felirat: a gúla hálója
- üveg sor: üvegtáblák: # rombusz + # háromszög (Louvre)
- üveg sor 2: a francia Wikipédián: # + #

## 8. Távolság a térben
Pont és sík **távolsága** a pontból a síkra bocsátott merőleges szakasz hossza: a piramis csúcsáé {Louvre magassága}. Két kitérő egyenes távolsága a **közös merőlegesük** hossza. A kockában ez egy harmadik él: ==két kitérő él távolsága az élhossz==. Mozgasd P-t és Q-t: rövidebb nem lesz!

### Feliratok
- cím 8: Távolság a térben
- pont-sík cím: pont és sík távolsága
- testmagasság felirat: `m = #`
- ferde felirat: ferdén hosszabb
- kitérő cím: két kitérő egyenes távolsága
- P csúszka: P helye az egyik egyenesen
- Q csúszka: Q helye a másik egyenesen
- PQ sor: a PQ szakasz hossza
- legrövidebb sor: legrövidebb: `PQ = a`
- legrövidebb ok: ekkor PQ a közös merőleges
- közös merőleges: közös merőleges
- kocka felirat: kocka, élhossz: a

## 9. Összefoglalás
Két térbeli egyenes metsző, párhuzamos vagy kitérő. Egyenes és sík hajlásszöge az egyenes és a vetülete szöge; két síké a metszésvonalra merőleges síkban mért szög. ==A szabályos gúla oldallapja meredekebb, mint az oldaléle.== A gúla térfogata `T_a * m / 3`; a Louvre üvege a palást.

### Feliratok
- össz 1 cím: Három helyzet
- össz 2 cím: Egyenes és sík
- össz 3 cím: Két sík
- össz 4 cím: Gúla
- össz 2 sor: a vetületével bezárt szög
- össz 3 sor: a metszésvonalra merőlegesen
- össz 4 sor: `V = T_a * m / 3`
- össz 4 sor 2: palást: `A_p = 2 * a * m_o`
- össz louvre: Louvre: `α ≈ #°`, `β ≈ #°`

<!-- Matematikai ellenőrzés (Python 3, `python3 -I`, és a lecke L.checks()-e, 2026-12-16):
  - Louvre (a = 35 m, m = 21 m): a/2 = 17,5 m; d/2 = a√2/2 ≈ 24,7487 m; m_o = √(21² + 17,5²) ≈ 27,3359 m;
    b = √(21² + 24,7487²) ≈ 32,4577 m; tg α = 21 : 17,5 = 1,2 → α ≈ 50,1944°; tg β ≈ 0,8485 → β ≈ 40,3155°;
    palást 2 · 35 · 27,3359 ≈ 1913,5112 m²; T_a = 1225 m²; V = 1225 · 21 : 3 = 8575 m³ (pontosan).
  - Angol Wikipédia (34 m, 21,6 m): α ≈ 51,80°, β ≈ 41,94°, V = 8323,2 m³. A cikk szövege „51.52 degrees”-et ír
    az oldallapok szögére (a The French History Podcastra hivatkozva) – ez a saját méreteiből sem jön ki (51,80°);
    a lecke nem írja ki.
  - Francia Wikipédia (35,42 m, 21,64 m): α ≈ 50,70°, β ≈ 40,83°, V ≈ 9049,68 m³. (A terv 35,42 / 21,64 m-es
    számai – 50,70°, 40,83°, 9049,7 m³ – egyeznek.)
  - tg α : tg β = (m : (a/2)) : (m : (a√2/2)) = √2 minden szabályos négyoldalú gúlára.
  - 4. lépés: az oldallap síkjában az alapéllel φ szöget bezáró egyenes hajlásszöge δ, sin δ = sin α · sin φ
    (a lecke a 3D-szakasz végpontjaiból méri: sin δ = Δz : hossz). φ = 90°-nál δ = α; φ = ∠BCE ≈ 57,37°-nál
    (az oldalél iránya) δ = β ≈ 40,32°. (A lecke a BCE lapon, F a BC felezőpontja.)
  - Élpárok: C(8; 2) = 28 = 18 metsző + 2 párhuzamos + 8 kitérő (a lecke a gúla éllistájából osztályoz: közös csúcs;
    párhuzamos irány; különben vegyes szorzat ≠ 0 → kitérő).
  - 8. lépés: a kocka két kitérő éle (az x irányú alsó elülső és az y irányú felső jobb oldali él), P(a − p; 0; 0),
    Q(a; q; a): PQ = √(p² + q² + a²) ≥ a, egyenlőség p = q = 0-nál (a közös merőleges a jobb elülső függőleges él).
-->
<!-- Tanári megjegyzések:
  - A terv adatai közül ellenőrizve (2026-12-16): a Louvre honlapjának számai (21 m, 35 m, 1000 m², 675 + 118 tábla,
    1989), az angol (21,6 m, 34 m) és a francia (21,64 m, 35,42 m, 603 + 70 tábla) Wikipédia. Nem ellenőrizve, ezért
    nem szerepel: a Structurae adatlapja (35,42 m, 21,64 m – a lap nem nyílt meg) és a Louvre webáruháza („21.65 metres”,
    alapél nélkül); a terv I. M. Pei nevét és az 1989-es átadást a Louvre oldala megerősíti, a lecke csak az évet
    tartja meg adatként (a vásznon nem szerepel).
  - A „Louvre alapterülete: 1000 m²” a honlap szó szerinti adata; 35 m-es alapélhez 1225 m², 34 m-eshez 1156 m²
    tartozna. Lehet, hogy a „1000 m²” kerekített vagy más felületre (pl. az alatta levő csarnokra) vonatkozik – a lecke
    csak az ellentmondást mutatja meg, nem magyarázza.
  - A modell egyszerűsít: a piramis ideális szabályos gúla, az acélszerkezet vastagságát és a talaj egyenetlenségét nem
    nézzük; a „föld feletti térfogat” a gúla térfogata.
  - Jelölés: az oldalmagasságot (az oldallap magasságát) a tankönyvek m_o, m_a vagy f betűvel is jelölik; a
    hajlásszögek betűje (α, β) a leckéé. A gúla csúcsa E, a magasság talppontja O (tankönyvenként T vagy M is lehet).
  - Kapcsolódó leckék: matek 7–8/12 (gúla térfogata méréssel, „hány gúlányi”), matek 5–6/16 (testek, hálók),
    digitális kultúra 9–10/11 (3D-vetítés mint technika) – ezek képeit a lecke nem ismétli.
  - Kötelező lektor nincs; a 6. lépés forrásait évente érdemes újra megnézni.
-->
