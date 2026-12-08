# Miért romlik el a képlet, ha lemásolom? – cella, képlet, relatív és abszolút hivatkozás
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 7. Táblázatkezelés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/11-cellahivatkozas.md

  A „Tippelj!” lépésben (1.) a panel első bekezdése a kérdés; a második elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
  A „… képlet” kulcsú feliratok a táblázat valódi képletei: a lecke ezekből számol, és ellenőrzi őket (a cellák
  helye – melyik oszlopban mi áll – a kódban van). Ha átírsz egy képletet, a táblázat is másképp számol.
  A képletekben pontosvessző választja el a paramétereket, és tizedesvessző áll – mint a magyar nyelvű
  táblázatkezelőkben.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált adatok
- kategória fejléc: kategória
- szeptember fejléc: szept. (Ft)
- október fejléc: okt. (Ft)
- összesen fejléc: összesen (Ft)
- arány fejléc: arány
- élelem cella: élelem
- mozi cella: mozi
- könyv cella: könyv
- telefon cella: telefon
- egyéb cella: egyéb
- összesen cella: összesen
- D2 képlet: =B2+C2
- B7 képlet: =SZUM(B2:B6)
- C7 képlet: =SZUM(C2:C6)
- D7 képlet: =SZUM(D2:D6)
- E2 képlet: =D2/D7
- zéróosztó hiba: #ZÉRÓOSZTÓ!
- irány cím: A képlet ezt jegyzi:
- balra irány: # oszloppal balra
- jobbra irány: # oszloppal jobbra
- feljebb irány: # sorral feljebb
- lejjebb irány: # sorral lejjebb
- oszlop ugyanott: ugyanabban az oszlopban
- sor ugyanott: ugyanabban a sorban
- oszlop rögzítve: rögzített oszlop: #
- sor rögzítve: rögzített sor: #
- tartomány irány: # cellás tartomány
- kattints felirat: Kattints egy cellára!
- váltás gomb: A $ helyének váltása
- jó oszlop felirat: Jó az egész oszlop!
- rossz oszlop felirat: # sor rossz

### Adatok
- szeptemberi kiadások: 6400; 3000; 2500; 2000; 1600 Ft
<!-- forrás: kitalált példa – egy diák havi zsebpénz-kiadásai (élelem, mozi, könyv, telefon, egyéb). -->
- októberi kiadások: 5800; 4500; 1200; 2000; 1500 Ft
<!-- forrás: kitalált példa (ugyanaz a diák, a következő hónap). -->

## 1. Tippelj! Mi lesz a lemásolt képletben?
Egy diák két hónapig felírta, mire költi a zsebpénzét. Az E2-ben egy **képlet** számolja ki, mekkora része jut élelemre. Most lemásoljuk az E3-ba. Mi lesz ott?

==A gép nem a számot másolta, hanem a szabályt== – és a szabály elcsúszott. Lépésenként kibontjuk, hogyan.

### Feliratok
- tipp kérdés: Az E2-ben =D2/D7 áll. Lemásolom az E3-ba. Mi lesz ott?
- helyes arány tipp: a helyes arány
- hibaérték tipp: hibaérték
- ugyanaz tipp: ugyanaz a szám
- eredmény felirat: Az E3-ban ez lett: #

## 2. Cella, oszlop, sor
A **munkalap** egy rács. Az **oszlopokat** betű, a **sorokat** szám jelöli; ahol találkoznak, ott van a **cella**. A cella neve a **cellahivatkozás**: ==előbb az oszlop betűje, aztán a sor száma==, például D4. Több munkalap együtt a **munkafüzet**. Kattints egy cellára!

### Feliratok
- sematikus bélyeg: sematikus – a te programodban másképp néz ki
- oszlop felirat: # oszlop
- sor felirat: #. sor
- hivatkozás felirat: cellahivatkozás: #
- munkalap 1 felirat: 1. munkalap
- munkalap 2 felirat: 2. munkalap
- munkafüzet felirat: munkafüzet: a munkalapok együtt

## 3. A cellában képlet is lehet
A D2-ben nem szám áll, hanem **képlet**: `"=B2+C2"`. Az = jel azt jelzi: számolni kell. ==Ha a B2 változik, a D2 magától újraszámolódik== – és vele minden, ami tőle függ. Próbáld ki! A D7-ben egy **függvény** ad össze: `"=SZUM(D2:D6)"`.

> megjegyzés: A te programodban a nevek és a jelek kicsit eltérhetnek.

### Feliratok
- tévhit kérdés 3: A cellában a szám van?
- tévhit válasz 3: Lehet benne képlet is – abból jön a szám
- plusz gomb: B2 növelése
- mínusz gomb: B2 csökkentése
- képletek gomb: képletek / értékek
- újraszámolva felirat: újraszámolva: # cella

### Adatok
- változtatás lépése: 500 Ft
<!-- forrás: kitalált példa (ennyivel lép a B2 egy gombnyomásra). -->

## 4. Másolás: a képlet irányt jegyez
Lemásoljuk a D2 képletét lefelé. A D3-ba nem `"=B2+C2"` kerül, hanem `"=B3+C3"`. A **relatív hivatkozás** ugyanis irányt jegyez: ==„két cellával balra” és „egy cellával balra”.== A nyilak együtt csúsznak a képlettel. Húzd le te is a kitöltőfogót!

### Feliratok
- tévhit kérdés 4: Másoláskor a képlet ugyanaz marad?
- tévhit válasz 4: Nem: a relatív hivatkozás csúszik
- kézi gomb: Újra, kézzel
- húzd felirat: Húzd le a kitöltőfogót a D6-ig!

## 5. Miért lett hibaérték?
Az E2-ben `"=D2/D7"` áll. Az E3-ba másolva `"=D3/D8"` lesz: a D7 is lejjebb csúszott! ==A D8 üres, az üres cella 0-nak számít, nullával pedig nem lehet osztani.== A `"#ZÉRÓOSZTÓ!"` nem a program hibája, hanem üzenet nekünk.

### Feliratok
- üres felirat: üres → 0
- tévhit kérdés 5: A hibaérték a program hibája?
- tévhit válasz 5: Nem: üzenet – nullával osztottunk

## 6. A $ horgonyt vet
Az **abszolút hivatkozásban** `"$"` áll a betű és a szám előtt: `"=D2/$D$7"`. ==A `"$"` itt nem pénz, hanem horgony: ami utána áll, nem csúszik.== Kattints a hivatkozásra a szerkesztőlécen: melyik alakkal lesz jó az egész oszlop?

### Feliratok
- E2 javított képlet: =D2/$D$7
- tévhit kérdés 6: A $ a pénz jele?
- tévhit válasz 6: Itt horgony: ami utána áll, nem csúszik
- alak cím: A D7 négy alakja:

## 7. Vegyes hivatkozás: egy képlet, száz cella
A B2 képletében a `"$A2"` oszlopa és a `"B$1"` sora rögzített: ez a **vegyes hivatkozás**. ==Egyetlen képlet, jobbra és lefelé másolva, kitölti mind a száz cellát.== Kattints egy cellára: honnan veszi a két számot?

### Feliratok
- B2 szorzó képlet: =$A2*B$1

### Adatok
- szorzótábla mérete: 10
<!-- forrás: kitalált példa (a szorzótábla 10 × 10-es). -->

## 8. Próbáld ki: ha drágul minden
Mennyi lenne a kiadás, ha minden {drágulás}-kal drágulna? A C2 képlete a B2-t szorozza `"(1+D2)"`-vel. Tedd ki a `"$"` jelet, ahová kell, és másold le! ==Figyelj: rossz hivatkozásnál nem mindig jön hibaérték – néha csak csendben rossz a szám.==

### Feliratok
- drágulás után fejléc: drágulás után (Ft)
- drágulás fejléc: drágulás
- C2 drágulás képlet: =B2*(1+D2)
- másold gomb: Másold lefelé!
- drágulás csúszka: Drágulás
- feladat felirat: Tedd ki a $ jelet, aztán másold le!
- csendes hiba felirat: Nincs hibaérték, mégis rossz!
- elcsúszott felirat: elcsúszott: üres cella

### Adatok
- drágulás: 20 %
<!-- forrás: kitalált példa (a csúszkán 0 és 50 % között állítható). -->

## 9. Összefoglaló: négy hivatkozás
Négy alak, négy viselkedés. A **relatív** hivatkozás mindkét irányban csúszik, az **abszolút** egyikben sem, a **vegyes** az egyikben igen, a másikban nem. ==Másolás előtt kérdezd meg: mi maradjon a helyén?==

> megjegyzés: Az órán használt programban építsétek fel a szorzótáblát egyetlen képletből!

### Feliratok
- relatív kártya: relatív – minden csúszik
- abszolút kártya: abszolút – semmi sem csúszik
- sor horgony kártya: vegyes – a sor marad
- oszlop horgony kártya: vegyes – az oszlop marad
- eredeti felirat: eredeti képlet
- másolat felirat: másolat: 1 jobbra, 1 le
- záró kérdés: Másolás előtt: mi maradjon a helyén?

<!--
  Tanári megjegyzések és források:
  - Minden adat kitalált példa (egy diák zsebpénz-kiadásai két hónapban), a „kitalált adatok” bélyeg jelzi.
  - A táblázatrács SEMATIKUS: betűs oszlopfej, számozott sor, szerkesztőléc – nem egy valódi program képernyője.
    A valódi programokban a szerkesztőléc, a kitöltőfogó és a hivatkozás-színek másképp néznek ki; a hivatkozás
    nyilai a valódi programok hivatkozás-nyomkövető eszközére emlékeztetnek. Menüutat, gyorsbillentyűt a lecke
    szándékosan nem mutat: ezt a tanár a saját programjában mutassa meg.
  - Függvénynevek és hibaértékek (magyar nyelvű súgó, support.microsoft.com/hu-hu, megnézve 2026-12-08): SZUM, ÁTLAG,
    MIN, MAX, DARAB, DARABTELI, HA, KEREKÍTÉS; #ZÉRÓOSZTÓ! („ha egy képlet üres vagy nullát tartalmazó cellára
    hivatkozik” – a „#ZÉRÓOSZTÓ! hiba javítása” lap), #ÉRTÉK!, #NÉV?, #HIV! (a „#HIV! hiba javítása” lap). Más
    programban (pl. angol nyelvű felületen) a nevek eltérnek, és a paraméterek elválasztója vessző is lehet.
  - A lecke táblázata egy egyszerűsített modell szerint számol (DigSheet): az üres cella 0, a hibaérték
    továbbterjed. A 3. lépés „újraszámolás” villanása szemléltetés: a valódi program nem villantja a cellákat.
  - A „vegyes hivatkozás” kifejezés a kerettanterv fogalomlistájában nincs benne (ott: „relatív és abszolút
    cellahivatkozás”), de a táblázatkezelési tankönyvek szokásos neve – a 7. lépés kiegészítés.
  - Kapcsolódás: a százalékszámítás a matematika 7–8. sorozatában van; itt csak eszköz. A rendezés, szűrés és a
    statisztikai függvények a 12., a táblázatos szimuláció és a diagram a 13. leckében jön.
-->
