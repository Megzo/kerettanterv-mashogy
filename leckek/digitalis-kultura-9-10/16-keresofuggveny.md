# Hogyan ad jegyet háromszáz dolgozatra egyetlen képlet? – keresőfüggvény, beágyazott HA, feltételes statisztika
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 9. Táblázatkezelés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/16-keresofuggveny.md

  A „Tippelj!” lépésben (1.) a panel első bekezdése a kérdés; a második elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
  A „… képlet” kulcsú feliratok a táblázat valódi képletei: a lecke ezekből számol, és ellenőrzi őket (L.checks).
  A képletekben pontosvessző választja el a paramétereket – mint a magyar nyelvű táblázatkezelőkben.
  A 300 pontszámot a lecke állítja elő az „Adatok” alatti átlagból, szórásból és magból (kitalált példa); a
  jegyeloszlás, a megváltozott és a hibás jegyek száma mind a lecke számolása.
  A ponthatárok („ponthatárok” adat) és a HA-képletek számai egyezzenek – az önellenőrzés jelzi, ha nem.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált adatok
- modell bélyeg: modell
- sematikus bélyeg: szemléltetés
- kód fejléc: kód
- évfolyam fejléc: évfolyam
- pont fejléc: pont
- jegy fejléc: jegy
- határ fejléc: alsó határ
- kód előtag: D-
- D2 képlet: =FKERES(C2;$F$2:$G$6;2;IGAZ)
- HA képlet: =HA(C2>=85;5;HA(C2>=70;4;HA(C2>=55;3;HA(C2>=40;2;1))))
- további sorok felirat: … és még # sor, a #. sorig
- jegyek felirat: a # jegy (D2:D#) egy pillantásra
- hiányzik hiba: #HIÁNYZIK
- igaz érték: IGAZ
- hamis érték: HAMIS

## 1. Tippelj! Hány képlet?
Háromszáz jegyet képlet számol: fent beágyazott HA, lent keresőfüggvény és ponthatár-tábla. **A 4-es határ 70-ről 68-ra változik.** Hány képletet írsz át lent?

==Egyet sem:== csak a tábla egy celláját. A 300 képlet újraszámol. Fent a 70 mind a 300 képletben ott van.

### Feliratok
- tipp kérdés: A 4-es határ 70-ről 68-ra változik.
- tipp kérdés 2: Hány képletet írsz át a lenti megoldásban?
- mind tipp: mind a 300-at
- öt tipp: ötöt, jegyenként egyet
- egy tipp: egyet sem, csak egy cellát
- HA megoldás cím: 1. megoldás: beágyazott HA minden sorban
- FKERES megoldás cím: 2. megoldás: keresőfüggvény + ponthatár-tábla
- HA javítás felirat: # képletben kell átírni a 70-et
- FKERES javítás felirat: 1 cella: F5 · # jegy megváltozott

## 2. Beágyazott HA: lépcső
A **beágyazott** HA egy újabb HA a hamis ágban. A kiértékelés balról halad, és ==az első IGAZ feltételnél megáll.== Ezért számít a sorrend: ha a 40-es határ áll elöl, a 90 pont is kettes. Húzd a pontszámot, fordítsd meg a sorrendet!

### Feliratok
- rossz HA képlet: =HA(C2>=40;2;HA(C2>=55;3;HA(C2>=70;4;HA(C2>=85;5;1))))
- pont csúszka: C2 pontszáma
- fordít gomb: sorrend megfordítása
- jó sorrend gomb: helyes sorrend
- különben felirat: különben
- eredmény felirat: D2 = #
- helyes jegy felirat: helyes jegy: #
- megáll felirat: első IGAZ: itt megáll
- hibás sorrend felirat: rossz sorrend: mindenki ≥ 40 kettes

## 3. Keresőtábla és FKERES
A határok **keresőtáblába** kerülnek. Az `"=FKERES(C2;$F$2:$G$6;2;IGAZ)"` a C2 pontszámát keresi a tábla első oszlopában, és a 2. oszlopból adja a jegyet. ==Az IGAZ közelítő keresés: a legnagyobb határ, amely nem nagyobb a pontszámnál.== A `"$"` rögzíti a táblát: a képlet lemásolható. Kattints egy sorra!

> megjegyzés: A te programodban a nevek és a jelek kicsit eltérhetnek.

### Feliratok
- nem nagyobb felirat: # ≤ #
- nagyobb felirat: # > #
- másolva felirat: lemásolva: D2 → D# (# képlet)
- tévhit kérdés 3: A legközelebbi határt adja?
- tévhit válasz 3: Nem: a legnagyobbat, amely nem nagyobb
- közel felirat: # pont: a legközelebbi határ #, a jegy mégis #
- kattints sor felirat: Kattints egy sorra a táblázatban!

## 4. Egy cella, háromszáz jegy
Írd át a 4-es határt a ponthatár-táblában! Mind a 300 jegy-képlet ugyanarra a táblára mutat, ezért ==egy cella módosítása mind a 300 jegyet újraszámolja.== A keretes négyzetek a megváltozott jegyek. A HA-s megoldásban ehhez 300 képletet kellene átírni – és egy elírás csendben rossz jegyet adna.

### Feliratok
- négyes határ csúszka: a 4-es alsó határa (F5)
- változott felirat: # jegy változott a 70-es határhoz képest
- nem változott felirat: a 70-es határ: ez az eredeti tábla
- újraszámolt felirat: 1 cella → 300 képlet újraszámolva

## 5. Pontos keresés: kód → név
Az FKERES szöveget is keres: a dolgozat **kódjához** kikeresi a nevet a névsorból. A 4. paraméter itt `"HAMIS"`: ==pontos egyezés kell==, a névsor sorrendje mindegy. Ha nincs ilyen kód, nem üres cellát kapsz, hanem a `"#HIÁNYZIK"` hibaértéket. A `"HAHIBA"` ilyenkor saját szöveget ír ki. Válassz kódot!

### Feliratok
- névsor 1: D-245; Kiss Ádám
- névsor 2: D-117; Nagy Boglárka
- névsor 3: D-388; Tóth Csaba
- névsor 4: D-102; Szabó Dóra
- névsor 5: D-301; Horváth Előd
- névsor 6: D-176; Varga Fanni
- névsor 7: D-263; Kovács Gergely
- névsor 8: D-150; Molnár Hanna
- hiányzó kód: D-401
- név fejléc: név
- keresett fejléc: keresett
- FKERES fejléc: csak FKERES
- HAHIBA fejléc: HAHIBA-val
- E2 képlet: =FKERES(D2;$A$2:$B$9;2;HAMIS)
- F2 képlet: =HAHIBA(FKERES(D2;$A$2:$B$9;2;HAMIS);"nincs ilyen kód")
- kód gomb: # keresése
- egyezik felirat: egyezik
- nem egyezik felirat: nem egyezik
- nincs találat felirat: a lista végére ért: nincs találat
- tévhit kérdés 5: Ha nincs találat, üres a cella?
- tévhit válasz 5: Nem: hibaérték – a HAHIBA kezeli

## 6. Tévhit: rendezetlen táblán is működik?
Itt összekeveredtek a ponthatár-tábla sorai. A közelítő keresés ebben a modellben ==nem nézi végig a táblát, hanem felez:== a közepén összehasonlít, és a megmaradt fél felé lép. Rendezett táblán ez gyors és pontos, rendezetlenen hibaüzenet nélkül rossz jegyet ad. A valódi programok is növekvő sorrendet várnak.

### Feliratok
- kever gomb: keverd össze
- rendez gomb: rendezd növekvőbe
- felezés lépés felirat: #. összevetés
- lejjebb felirat: # ≤ #: lejjebb keres
- feljebb felirat: # > #: feljebb keres
- hibás felirat: # jegy hibás – hibaüzenet nincs
- mind jó felirat: mind a # jegy helyes
- példa felirat: # pont → kapott jegy: #, helyes: #
- hibás jegy felirat: hibás jegy
- helyes jegy felirat 6: helyes jegy
- rendezett felirat: növekvő sorrend
- kevert felirat: összekevert sorrend
- tévhit kérdés 6: Rendezetlen táblán is jó?
- tévhit válasz 6: Nem: közelítőhöz növekvő sorrend kell

## 7. Feltételes statisztika
Hány ötös lett? A `"DARABTELI"` megszámolja a jegyoszlop ötöseit. Az `"ÁTLAGHA"` csak azoknak a soroknak az átlagát veszi, amelyekben az évfolyam megfelel a feltételnek, a `"SZUMHA"` ugyanezek összegét. ==Mindhárom egy feltétel szerint válogat, és csak az illő sorokkal számol.== Kattints az összesítő egy cellájára!

### Feliratok
- darab fejléc: darab
- átlag fejléc: átlagpont
- összeg fejléc: pontösszeg
- J2 képlet: =DARABTELI($D$2:$D$301;I2)
- M2 képlet: =ÁTLAGHA($B$2:$B$301;L2;$C$2:$C$301)
- N2 képlet: =SZUMHA($B$2:$B$301;L2;$C$2:$C$301)
- jegy feltétel felirat: feltétel: jegy = # · # találat
- évfolyam feltétel felirat: feltétel: évfolyam = # · # találat
- osztás felirat: pontösszeg ÷ darab = # ÷ # = #
- összesítő kattints felirat: Kattints az összesítő egy cellájára!

## 8. Diagram: mi lenne, ha…?
A jegyeloszlás **oszlopdiagramja** a DARABTELI-cellákból rajzol. Húzd az elégséges határát: a ponthatár-tábla egy cellája változik, és vele a 300 jegy, az összesítő és a diagram. ==A diagram megmutatja a következményt – a határról a tanár dönt.==

### Feliratok
- elégséges csúszka: a 2-es alsó határa (F3)
- diagram cím: dolgozatok száma
- jegy tengely: jegy
- elégtelen felirat: # dolgozat 1-es (# %)

## 9. Összefoglaló: egy tábla, egy képlet
Egy képlet háromszáz jegyet ad, ha a határok **táblában** vannak, nem a képletben. ==A tábla egy helyen javít mindent.== A négy szabály a képen: a határ a táblában; `"$"` a táblán; közelítő kereséshez növekvő sorrend; hibaértékre HAHIBA.

> megjegyzés: Készítsetek ponthatár-táblát egy kitalált pontlistához, és próbáljátok ki a rendezetlen táblát is!

### Feliratok
- szabály 1: a határ a táblában, nem a képletben
- szabály 2: a táblára $ mutat: lemásolható
- szabály 3: közelítőhöz növekvő sorrend
- szabály 4: nincs találat? HAHIBA
- összefoglaló cím: egy tábla + egy képlet = 300 jegy

### Adatok
<!-- forrás (az alábbiakra): kitalált példa – a pontszámok egy kitalált, normális eloszlású dolgozatsor (átlag, szórás,
     mag: a lecke állítja elő, 0–100 közé vágva, egészre kerekítve); a ponthatárok egy szokásos, kitalált ötfokú skála
     (a 03. lecke ugyanezt használja); a kevert sorrend a ponthatár-tábla sorainak sorrendje a 6. lépésben (az 1. a 0-s
     határ sora, a 2. a 40-esé …). -->
- dolgozatok száma: 300
- pontátlag: 62 pont
- pontszórás: 18 pont
- mag: 2026
- ponthatárok: 40; 55; 70; 85 pont
- új határ: 68 pont
- kevert sorrend: 1; 4; 2; 5; 3


<!--
  Tanári megjegyzések és források:
  - Minden kód, név, évfolyam és pontszám kitalált példa (a „kitalált adatok” bélyeg jelzi); a nevek gyakori magyar
    nevek, valós személyre nem utalnak. A pontszámokat a lecke egy rögzített maggal generálja: minden megnyitáskor
    ugyanazok.
  - A táblázatrács SEMATIKUS: betűs oszlopfej, számozott sor, szerkesztőléc – nem egy valódi program képernyője. A
    függvények beírását (menük, varázslók) a tanár a saját programjában mutassa meg.
  - Függvénynevek és szintaxis (Microsoft magyar súgó, support.microsoft.com/hu-hu, megnézve 2026-12-16):
    „FKERES(keresési_érték; tábla; oszlop_szám; [tartományban_keres])”; a súgó szerint a közelítő egyezés „feltételezi,
    hogy a táblázat első oszlopa szám vagy betűrend szerint van rendezve”, és „Ha az első oszlop nem rendezett,
    előfordulhat, hogy nem a várt eredményt kapja vissza.”; tanács: „Rendezze a table_array első oszlopát az FKERES
    használata előtt, ha az range_lookup értéke IGAZ.” A hibaérték neve ugyanott: „#HIÁNYZIK hiba egy cellában”.
    Az angol súgó példája: a közelítő keresés „the largest value less than or equal to” a keresett értéket adja.
    „HAHIBA(érték; érték_ha_hiba)”, „ÁTLAGHA(tartomány; kritérium; [átlag_tartomány])” – „Ha a tartomány egyetlen
    cellája sem tesz eleget a feltételnek, akkor az ÁTLAGHA eredménye a #ZÉRÓOSZTÓ! hibaérték lesz.” A SZUMHA és a
    DARABTELI a súgó függvénylistájában. Más programban (angol felületen) a nevek eltérnek, az elválasztó vessző is
    lehet.
  - MODELL: a közelítő keresést a lecke táblázatmodellje (DigSheet) FELEZÉSSEL végzi (a 7–8. évfolyam bináris
    keresésének elve). Hogy egy valódi program pontosan milyen lépésekben keres, és rendezetlen táblán pontosan melyik
    rossz jegyet adná, azt a lecke nem állítja: a súgó csak annyit mond, hogy rendezetlen táblán „nem a várt
    eredményt” kaphatod. A 3. lépés „guruló golyója” a „legnagyobb, amely nem nagyobb” szabály szemléltetése, nem a
    keresés lépései. A pontos keresés (HAMIS) soronkénti összevetése szintén szemléltetés.
  - Újabb programokban van egy rugalmasabb keresőfüggvény is (a magyar súgó függvénylistájában XKERES néven) –
    érdemes egy mondatban megemlíteni; a lecke az elterjedtebb FKERES-t tanítja.
  - Az ÁTLAGHA és a SZUMHA a lecke modelljében csak a számot tartalmazó cellákat veszi; a feltétel lehet cellahivatkozás
    (L2), így a képlet lemásolható. A DARABTELI, a SZUMHA és az ÁTLAGHA a szűréssel elrejtett sorokat is számolja.
  - A 2. lépés sorrendhibája a programozásban is előjön (3. lecke, többirányú elágazás).
  - Kapcsolódás: cellahivatkozás és $ a 7–8. évfolyam 11., HA és DARABTELI a 12., bináris keresés az 1. leckéjében;
    itt a keresés, a beágyazás és a feltételes statisztika az új. Középértékek és diagramok: matematika 9–10/14.
  - Adatvédelem: valódi osztályeredményeket (név + pontszám) ne dolgozzatok fel nyilvánosan – az órai feladathoz
    kitalált vagy névtelen adat ajánlott.
-->
