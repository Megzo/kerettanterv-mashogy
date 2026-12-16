# Hol vagy, ha három adótorony távolságát ismered? – kör és egyenes egyenlete
tantárgy: Matematika · évfolyam: 11–12. · témakör: 9. Koordinátageometria

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/13-kor-egyenes-gps.md
  A vásznon minden egyenletet, távolságot és metszéspontot a lecke számol ki a tornyok és a valódi hely
  koordinátáiból (### Adatok). A panelszöveg képleteiben a számok szó szerint állnak: ha egy tornyot vagy a helyet
  átírod, a panel egyenleteit is írd át – a lecke ellenőrzi (L.checks), hogy a panel egyenletei egyeznek-e a
  számolással, és eltérésnél a QA jelez.
  A feliratokban a # jel helyére a lecke számot ír.
  Jelölés: a középpont K(u; v), a sugár r, az egyenes y = mx + b vagy x = c (a kerettanterv szerint).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: térkép
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált adat
- modell bélyeg: síkbeli modell
- bizonyítás bélyeg: bizonyítás
- vázlat bélyeg: indoklás – vázlat
- x tengely: x (km)
- y tengely: y (km)
- torony 1: 1. torony
- torony 2: 2. torony
- torony 3: 3. torony
- itt vagy: itt vagy
- távolság felirat: # km
- párhuzamos felirat: párhuzamos: ugyanaz a meredekség

### Adatok
<!-- forrás (az alábbiakra): kitalált példa – a tornyok és a hely koordinátái (km) kitaláltak; a távolságokat,
     egyeneseket és a metszéspontot a lecke számolja ki belőlük, és összeveti az itt és a panelen kiírt értékkel. -->
- 1. torony: (0; 0)
- 2. torony: (10; 0)
- 3. torony: (4; 8)
- valódi hely: P(6; 3)
- első távolság négyzete: 45
- második távolság: 5 km
- harmadik távolság négyzete: 29

## 1. Tippelj! Hány torony kell?
A telefonod megméri, milyen messze van tőle egy adótorony: pontosan {második távolság}. ==Hány torony távolsága kell ahhoz, hogy pontosan tudd, hol vagy?==

Egy torony csak annyit árul el, hogy egy **kör** valamelyik pontján állsz. Két kör két pontban is metszheti egymást – a harmadik torony dönt.

> megjegyzés: A modell síkbeli, a mért távolságokat pontosnak vesszük.

### Feliratok
- tipp kérdés: Egy adótoronytól pontosan # km-re vagy.
- tipp kérdés 2: Hány torony távolsága kell, hogy tudd, hol vagy?
- egy torony tipp: 1 torony elég
- két torony tipp: 2 torony
- három torony tipp: 3 torony
- 1 torony eredmény: 1 torony: egy egész kör
- 2 torony eredmény: 2 torony: két lehetséges pont
- 3 torony eredmény: 3 torony: egyetlen pont
- hol vagy: Hol vagy?

## 2. A kör egyenlete – célba lövés
Egy **alakzat egyenlete** olyan egyenlet, amelyet az alakzat pontjai, és csak azok elégítenek ki. A `K(u; v)` középpontú, `r` sugarú kör egyenlete a Pitagorasz-tételből:

képlet: (x − u)^2 + (y − v)^2 = r^2

==Belül a bal oldal kisebb `r^2`-nél, kívül nagyobb.==

### Feliratok
- cím 2: Célba lövés: belül, a körön vagy kívül?
- középpont név: K
- lövés név: Q
- kör egyenlete felirat: A kör egyenlete:
- kör képlet: `(x - u)^2 + (y - v)^2 = r^2`
- ennél a körnél: ennél a körnél:
- a Q pontra: a Q pontra:
- befogó x: vízszintes: #
- befogó y: függőleges: #
- sugár felirat: r = # km
- belül: # < #: a körön belül
- körön: # = #: pontosan a körön!
- kívül: # > #: a körön kívül
- húzd a Q-t: Húzd a Q pontot!
- lövés x csúszka: a Q pont x-koordinátája
- lövés y csúszka: a Q pont y-koordinátája

## 3. Két torony: hány közös pont?
Az 1. torony `√45 ≈ 6,71` km-re, a 2. torony 5 km-re van, a két torony egymástól 10 km-re. Két kör közös pontjainak száma a középpontok `d` távolságán és a sugarakon múlik: 0, 1 vagy 2. ==Két toronnyal még két lehetséges hely marad.==

> megjegyzés: Húzd a második sugarat! Mikor érinti egymást a két kör?

### Feliratok
- cím 3: Két kör: hány közös pontjuk van?
- közös pontok: közös pont
- d felirat: d = # km
- érintik: érintik egymást
- két hely: két lehetséges hely
- nincs közös: nincs közös pont
- r2 csúszka: a 2. torony távolsága (km)

## 4. A trükk: vonjuk ki az egyenleteket!
A két kör: `x^2 + y^2 = 45` és `(x - 10)^2 + y^2 = 25`. Bontsuk fel a zárójelet, és vonjuk ki a másodikat az elsőből: `x^2` és `y^2` kiesik! Marad `20x - 100 = 20`, azaz `x = 6`. ==Két kör egyenletének különbsége egy egyenes egyenlete.== A közös pontok mindkét egyenletet kielégítik, így a különbséget is: az egyenesen vannak.

> megjegyzés: Húzd a csúszkát: az egyenes a metszéspontokkal együtt mozdul.

### Feliratok
- cím 4: Vonjuk ki a két egyenletet!
- 1. kör sor: 1. kör
- 2. kör sor: 2. kör
- különbség sor: különbség
- kiesik: kiesik!
- egyenes lett: egyenes!
- biz szöveg: Ha egy pont mindkét kör egyenletét kielégíti, a két egyenlet különbségét is – tehát rajta van ezen az egyenesen. ∎
- nincs közös pont felirat: nincs közös pont – az egyenes mégis megvan
- r2 négyzet csúszka: a 2. kör sugarának négyzete (km²)

## 5. Harmadik torony: második egyenes
Az 1. és a 3. kör különbsége: `8x + 16y = 96`, azaz `x + 2y = 12`. Az `x = 6`-ot behelyettesítve: `6 + 2y = 12`, `y = 3`. ==Itt vagy: `P(6; 3)`.== Mindhárom kör egyenletét kielégíti.

> megjegyzés: Mérési hibánál a körök nem egy pontban találkoznak – próbáld ki!

### Feliratok
- cím 5: Harmadik torony: második egyenes
- 1–2 sor: 1. és 2. kör:
- 1–3 sor: 1. és 3. kör:
- megoldás sor: metszéspont:
- ellenőrzés sor: ellenőrzés:
- húzd a P-t: Húzd a valódi helyet!
- háromszög felirat: a körök nem egy pontban metszik egymást
- becslés felirat: becslés: a két egyenes metszéspontja
- eltérés felirat: eltérés ≈ # km
- hiba csúszka: mérési hiba: minden távolság + (km)
- hely x csúszka: a valódi hely x-koordinátája
- hely y csúszka: a valódi hely y-koordinátája

## 6. Az egyenes egyenlete
Az **egyenes egyenlete** `y = mx + b`, ha nem függőleges. A **meredekség**, m: ennyit emelkedik, míg egyet halad jobbra; b-nél metszi az y-tengelyt. `x + 2y = 12` átrendezve: `y = -0,5x + 6`. ==A függőleges egyenesnek nincs meredeksége==, egyenlete `x = c`.

> megjegyzés: Grafikonként: a matek 9–10. sorozat 6. és 7. leckéje.

### Feliratok
- cím 6: Az egyenes egyenlete
- haladás felirat: haladás: #
- emelkedés felirat: emelkedés: #
- meredekség felirat: meredekség = emelkedés : haladás
- b felirat: tengelymetszet
- függőleges felirat: nincs meredeksége
- átrendezve felirat: az 5. lépés egyenese:
- m csúszka: meredekség (m)
- b csúszka: tengelymetszet (b)

## 7. Merőleges: nem az ellentett!
A 3. torony körével kapott `x + 2y = 12` egyenes meredeksége `-1/2`, a két tornyot összekötőé 2: szorzatuk `-1`, és merőlegesek. Miért? A 90°-os elforgatás az `(1; m)` irányt a `(-m; 1)` irányba viszi, ennek meredeksége `-1/m`. ==Az ellentett meredekségű egyenes nem merőleges!== Párhuzamosaknál a meredekség egyenlő.

> megjegyzés: Ez indoklási vázlat. Forgasd az egyenest!

### Feliratok
- cím 7: Mikor merőleges két egyenes?
- középpontokon át: a két tornyon át
- merőleges felirat: merőleges
- ellentett felirat: ellentett meredekség
- szög felirat: #°
- tévhit 7: Tévhit: a merőlegesé az ellentett.
- cáfolat 7: Nem: a szög csak ±1-nél 90°.
- szorzat felirat: `m_1 * m_2 = -1`
- függőleges eset: a merőleges függőleges: x = c
- m1 csúszka: az egyik egyenes meredeksége

## 8. Ponthalmaz egyenlőtlenséggel
„Hol lehetsz, ha mindhárom toronytól legfeljebb {legfeljebb} távolságra vagy?” A kör **belsejét** egyenlőtlenség írja le: `x^2 + y^2 <= 49`. Három egyenlőtlenség egyszerre: ==a három körlap közös része==. Túl kicsi távolságnál a közös rész üres.

> megjegyzés: „Oroszlánfogás”: egyenes helyett félsík, `y >= mx + b` – ugyanígy keressük a közös részt.

### Feliratok
- cím 8: Hol vagy mindhárom toronytól legfeljebb # km-re?
- közös rész felirat: mindhárom egyenlőtlenség igaz
- üres felirat: nincs ilyen pont
- egy pont felirat: egyetlen ilyen pont
- benne felirat: benne van
- kívül felirat: nincs benne
- legalább felirat: legalább ≈ # km kell
- R csúszka: legnagyobb távolság (km)

### Adatok
- legfeljebb: 7 km
<!-- forrás: kitalált példa (a kérdés távolsága) -->

## 9. Összefoglalás
A **kör egyenlete** a Pitagorasz-tételből jön. ==Két kör egyenletének különbsége egyenes==, amely a közös pontokon megy át; két ilyen egyenes metszéspontja a hely. Merőlegesnél `m_1 · m_2 = -1`, párhuzamosnál `m_1 = m_2`.

> megjegyzés: A valódi GPS térben dolgozik, műholdakkal; a vevő órája pontatlan, ezért legalább {GPS műholdak} műhold kell.

### Feliratok
- össz 1 cím: Kör
- össz 1: `(x - u)^2 + (y - v)^2 = r^2`
- össz 2 cím: Két kör különbsége
- össz 2: egyenes a közös pontokon át
- össz 3 cím: Két egyenes
- össz 3: metszéspont = egyenletrendszer megoldása
- össz 4 cím: Meredekség
- össz 4: merőleges: `m_1 * m_2 = -1`
- össz 4b: párhuzamos: `m_1 = m_2`

### Adatok
- GPS műholdak: 4
<!-- forrás: NOAA National Ocean Service, Geodesy tutorial „The Global Positioning System”
     (https://oceanservice.noaa.gov/education/tutorial_geodesy/geo09_gps.html, megnyitva: 2026-12-16):
     „It takes four GPS satellites to calculate a precise location on the Earth … three to determine a position on
     the Earth, and one to adjust for the error in the receiver's clock.” A gps.gov oldalt (a brief forrását) a
     gyártáskor nem sikerült megnyitni (404). -->

<!-- kitalált példa: a tornyok, a hely, a mérési hiba és a 8. lépés távolsága kitalált; valódi adótorony nincs. -->

<!-- Matematikai ellenőrzés (Python 3 + a lecke L.checks() kampója, 2026-12-16):
     Tornyok: T1(0; 0), T2(10; 0), T3(4; 8); hely P(6; 3).
     r1² = 6² + 3² = 45 (r1 ≈ 6,7082), r2² = (6 − 10)² + 3² = 25 (r2 = 5), r3² = (6 − 4)² + (3 − 8)² = 29 (r3 ≈ 5,3852).
     1. − 2. kör: x² + y² − (x² − 20x + 100 + y²) = 45 − 25 → 20x − 100 = 20 → x = 6. A két kör metszéspontjai: (6; 3)
       és (6; −3) – mindkettő az x = 6 egyenesen. Általában: 2(u2 − u1)x + 2(v2 − v1)y = (u2² + v2² − r2²) − (u1² + v1² − r1²).
     1. − 3. kör: x² + y² − (x² − 8x + 16 + y² − 16y + 64) = 45 − 29 → 8x + 16y − 80 = 16 → 8x + 16y = 96 → x + 2y = 12.
       x = 6 → 2y = 6 → y = 3. Ellenőrzés: 36 + 9 = 45; 16 + 9 = 25; 4 + 25 = 29.
     Meredekségek: T1T3: 8/4 = 2; x + 2y = 12 ⇔ y = −0,5x + 6: −1/2; szorzat −1. Az x = 6 ⟂ T1T2 (y = 0): függőleges–vízszintes.
       A két egyenes talppontja: y = 2x és x + 2y = 12 → (2,4; 4,8). Az ellentett (y = −2x) egyenes szöge az y = 2x-szel:
       180° − 2 · arctg 2 ≈ 53,13°; 90° csak m = ±1-nél (arctg 1 = 45°).
     Két kör (3. lépés): d = 10, r1 = √45; érintés kívülről r2 = 10 − √45 ≈ 3,29 (belülről ehhez r2 = 10 + √45 ≈ 16,71).
     Mérési hiba (5. lépés, minden távolság + e): e = 1 km-nél a páronkénti metszéspontok (6,17; 4,62), (7,28; 2,52),
       (4,22; 1,62); a két egyenes metszéspontja (6,17; 3,08), eltérés ≈ 0,19 km (a három „különbség-egyenes” mindig egy
       pontban metszi egymást – ezt a lecke csak ellenőrzi, nem mondja ki).
     Körlapok (8. lépés): R = 7 → R² = 49; a közös rész nem üres, P benne (legnagyobb távolsága √45 ≈ 6,71 ≤ 7).
       A legkisebb R, amelynél van közös pont: a T1T2T3 hegyesszögű háromszög köré írt kör sugara; középpont (5; 2,5),
       R² = 25 + 6,25 = 31,25, R ≈ 5,59. A lecke rácsmintavétellel is ellenőrzi.
     A lecke a vásznon minden levezetést a fenti adatokból számol; a panel képleteit az L.checks() a számolással veti össze. -->

<!-- Tanári megjegyzések:
     - Egyszerűsítés („síkbeli modell” bélyeg): sík térkép, a Föld görbülete nélkül; a távolságot pontosnak vesszük.
       A mobiltelefonos helymeghatározás a valóságban más módszereket (is) használ; a lecke csak a geometriai modellt mutatja.
     - A 6. lépés a merőlegesség szabályát forgatással indokolja; ez vázlat (a bizonyításhoz a meredekség és az
       irányszög kapcsolata kell). A skaláris szorzat a 4 évfolyamos kerettantervben nincs, ezért nem használjuk.
     - A brief lépésrendjétől eltérően a harmadik torony (5.) megelőzi az egyenes egyenletét (6.) és a merőlegességet
       (7.): így a 6–7. lépés a már kiszámolt x + 2y = 12 egyenesre épít.
     - A brief „ellenőrizendő” ténye (a GPS-hez legalább négy műhold kell) a NOAA oldalán ellenőrizve (fent).
     - Kapcsolódó leckék: matek 9–10/06 (egyenletrendszer grafikusan), 9–10/07 (függvénytranszformáció), 9–10/09
       (Pitagorasz), 9–10/11 (Thalész, érintő) – ezek kulcsképét a lecke nem ismétli. -->
