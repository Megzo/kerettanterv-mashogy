# Miért keveredtek össze a nevek és a pontszámok? – rendezés, szűrés, függvény, adattípus
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 7. Táblázatkezelés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/12-rendezes-fuggveny.md

  A „Tippelj!” lépésben (1.) a panel első bekezdése a kérdés; a második elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
  A „tanuló N” sorok a táblázat sorai: név; osztály; idő (mp); pont – pontosvesszővel elválasztva, tizedesvesszővel.
  A „… képlet” kulcsú feliratok a táblázat valódi képletei: a lecke ezekből számol, és ellenőrzi őket. A képletekben
  pontosvessző választja el a paramétereket – mint a magyar nyelvű táblázatkezelőkben.
  Az 1. lépés három tippje a táblázatból ellenőrzött: a helyes („Ábel – 90 ponttal”) az első sor neve és a legtöbb pont.
  Ha a tanulók sorait átírod, a tippeket is igazítsd hozzá – a lecke önellenőrzése (L.checks) jelzi, ha nem egyeznek.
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
- név fejléc: név
- osztály fejléc: osztály
- idő fejléc: idő (mp)
- pont fejléc: pont
- tanuló 1: Ábel; 7.b; 10,6; 35
- tanuló 2: Bianka; 7.a; 9,1; 75
- tanuló 3: Csongor; 7.c; 8,7; 85
- tanuló 4: Dóra; 7.b; 9,6; 60
- tanuló 5: Emese; 7.a; 10,9; 30
- tanuló 6: Flóra; 7.c; 9,9; 55
- tanuló 7: Gergő; 7.b; 8,5; 90
- tanuló 8: Hanna; 7.c; 10,2; 45
- tanuló 9: Iván; 7.a; 9,3; 70
- tanuló 10: Jázmin; 7.b; 11,3; 20
- tanuló 11: Kende; 7.c; 9,5; 65
- tanuló 12: Lili; 7.a; 8,9; 80
- tanuló 13: Máté; 7.b; 10,5; 40
- tanuló 14: Nóra; 7.c; 9,8; 55
- tanuló 15: Olivér; 7.a; 11,6; 10
- tanuló 16: Panna; 7.b; 9,0; 75
- SZUM képlet: =SZUM(D2:D17)
- összesen sor: összesen

## 1. Tippelj! Ki áll majd az első sorban?
Egy évfolyam 60 méteres futóversenyének eredményei. A sorok névsorban állnak. Most **csak a pont oszlopát** rendezzük csökkenő sorrendbe. Ki kerül az első sorba, és hány ponttal?

==A nevek a helyükön maradtak, csak a pontok vándoroltak el== – a táblázat most hamis. Kattints egy pontra: kié volt valójában?

### Feliratok
- tipp kérdés: Csak a pont oszlopát rendezem csökkenőbe.
- tipp kérdés 2: Ki áll majd az első sorban?
- győztes tipp: Gergő – 90 ponttal
- első sor tipp: Ábel – 90 ponttal
- eredeti tipp: Ábel – 35 ponttal
- vándorlás felirat: # pontja (#) most # mellett áll
- hamis győztes felirat: A táblázat szerint # nyert!
- csak D felirat: csak ez az oszlop mozgott

## 2. A sor összetartozik
Egy **sor** egy tanuló összes adata: név, osztály, idő, pont. Ezért ==a rendezés a teljes tartományt mozgatja, soronként.== Megadod a **kulcsoszlopot** és az irányt: **növekvő** vagy **csökkenő**. Egyenlő pontnál egy második kulcs dönt: itt az idő, a gyorsabb kerül előre. Próbáld ki!

### Feliratok
- név gomb: név szerint
- idő gomb: idő szerint
- pont gomb: pont szerint
- irány gomb: irány váltása
- csak gomb: csak ezt az oszlopot
- rendezés cím: Rendezés
- első kulcs felirat: 1. kulcs: #, #
- második kulcs felirat: 2. kulcs: #, #
- növekvő: növekvő
- csökkenő: csökkenő
- soronként felirat: a teljes sor mozog
- csak oszlop felirat: csak ez az oszlop mozog!
- holtverseny felirat: egyenlő pont: a 2. kulcs dönt
- tévhit kérdés 2: Elég egy oszlopot rendezni?
- tévhit válasz 2: Nem: a sor együtt mozog

## 3. A függvény egy gép
A `"=SZUM(D2:D17)"` egy **függvény**: a bemenete egy **tartomány**, a pontok oszlopa, a kimenete egyetlen szám. ==Tartomány be, egy szám ki.== Az `"ÁTLAG"`, a `"MIN"` és a `"MAX"` ugyanígy működik, csak mást számol. Válassz függvényt a gombokkal!

> megjegyzés: A te programodban a nevek és a jelek kicsit eltérhetnek.

### Feliratok
- ÁTLAG képlet: =ÁTLAG(D2:D17)
- MIN képlet: =MIN(D2:D17)
- MAX képlet: =MAX(D2:D17)
- átlag sor: átlag
- MIN sor: legkevesebb
- MAX sor: legtöbb
- bemenet felirat: be: # cella
- kimenet felirat: ki: egyetlen szám
- tévhit kérdés 3: A függvény varázslat?
- tévhit válasz 3: Egy gép: tartomány be, szám ki

## 4. Feltétel a függvényben
Hányan értek el legalább 50 pontot? A **DARABTELI** végignézi a tartományt, és ==csak azokat a cellákat számolja meg, amelyekre igaz a feltétel.== A feltétel idézőjelben áll: ">=50". A két paramétert pontosvessző választja el. Húzd a csúszkát: hogyan változik a képlet és az eredmény?

### Feliratok
- DARABTELI képlet: =DARABTELI(D2:D17;">=50")
- darabteli sor: legalább ennyi
- határ csúszka: Határ (pont)
- darabteli eredmény: # tanulónak van legalább # pontja
- vizsgálat felirat: a gép soronként vizsgál

## 5. HA: a függvény dönt
Ki jut a döntőbe? A **HA** három paramétert kap: egy **feltételt**, azt, amit igaz esetén ír, és azt, amit hamis esetén. ==Az eredmény itt nem szám, hanem szöveg.== Lemásolva a D2 hivatkozás lecsúszik (lásd a 11. leckét), de az 50 a helyén marad. Kattints egy cellára!

### Feliratok
- döntő fejléc: döntő
- E2 képlet: =HA(D2>=50;"bejutott";"nem jutott be")
- igaz érték: IGAZ
- hamis érték: HAMIS
- feltétel felirat: # értéke: #
- igaz ág felirat: ha IGAZ:
- hamis ág felirat: ha HAMIS:
- E kattints felirat: Kattints egy cellára az E oszlopban!

## 6. A szűrés elrejt, nem töröl
A **szűrés** csak azokat a sorokat mutatja, amelyek megfelelnek a feltételnek – most a 7.b-seket. ==A többi sor nem törlődött, csak elbújt:== a sorszámok ugrása elárulja. Ha kikapcsolod a szűrést, minden sor előkerül. Válassz osztályt!

### Feliratok
- szűrő gomb: csak a #
- mind gomb: mindenki
- szűrő felirat: szűrő: osztály = #
- nincs szűrő felirat: nincs szűrő
- rejtett felirat: # sor elrejtve
- ugrás felirat: a #. sor után a #. jön
- tévhit kérdés 6: A szűrés törli a sorokat?
- tévhit válasz 6: Nem: elrejti őket

## 7. Ami számnak látszik…
Valaki egy másik fájlból másolta be Lili pontját, és **szövegként** érkezett. ==A szöveg balra igazodik, a szám jobbra== – ez árulja el. A SZUM és a DARAB a szöveget kihagyja, ezért kevesebbet mutatnak. Ez az **adattípus**: szám, szöveg, logikai érték. Kattints a gyanús cellára, és javítsd ki!

### Feliratok
- darab sor: darab
- DARAB képlet: =DARAB(D2:D17)
- típus felirat: típus: #
- szám típus: szám
- szöveg típus: szöveg
- javítás gomb: Javítás: legyen szám
- kevés felirat: # tanuló van, a DARAB mégis #
- javítva felirat: Javítva: újraszámolva
- tévhit kérdés 7: Ami számnak látszik, az szám?
- tévhit válasz 7: Nem mindig: lehet szöveg is

### Adatok
- szövegként tárolt tanuló: 12
<!-- forrás: kitalált példa – a 12. tanuló (Lili, a táblázat 13. sora) pontja szövegként került a cellába. -->

## 8. Csoportosítás, kiemelés, diagram
Rendezzük **osztály szerint**: így minden osztály egy összefüggő tartomány, és egy ÁTLAG kiszámolja az osztályátlagot. A **feltételes kiemelés** színnel jelöli, kinek van legalább 50 pontja. ==A diagram egy pillantással mutatja, amit a számokból sokáig keresnénk.==

> megjegyzés: A diagramokról a 13. lecke szól részletesen.

### Feliratok
- osztályátlag sor: # átlaga
- kiemelés gomb: kiemelés ki/be
- kiemelés felirat: kiemelve: legalább # pont
- diagram cím: osztályátlag (pont)

## 9. Összefoglaló: rendez, számol, szűr
Három művelet, három szabály. A **rendezés** a teljes sort mozgatja. A **függvény** egy tartományból egyetlen eredményt ad. A **szűrés** elrejt, nem töröl. ==Húzd a kártyákat a helyükre!==

> megjegyzés: Az órán használt programban dolgozzátok fel egy osztályszavazás adatait (pl. kedvenc sportok) – név nélkül!

### Feliratok
- rendezés zóna: rendezés
- függvény zóna: függvény
- szűrés zóna: szűrés
- sor kártya: a sor együtt mozog
- kulcs kártya: kulcsoszlop és irány
- tartomány kártya: tartomány be, egy érték ki
- nevek kártya: SZUM, ÁTLAG, DARABTELI
- elrejt kártya: elrejt, nem töröl
- sorszám kártya: a sorszám ugrik
- megoldás gomb: Megoldás

<!--
  Tanári megjegyzések és források:
  - Minden név, osztály, idő és pont kitalált példa (egy évfolyam 60 m-es futóversenye), a „kitalált adatok” bélyeg
    jelzi. A pontok egy kitalált, sávos pontozást követnek (a gyorsabb több pontot kap; 0,2 mp-enként 5 ponttal
    kevesebb), ezért fordulhat elő egyenlő pont eltérő idővel (Bianka–Panna 75, Flóra–Nóra 55).
  - A táblázatrács SEMATIKUS: betűs oszlopfej, számozott sor, szerkesztőléc – nem egy valódi program képernyője. A
    rendezés, a szűrés és a függvények beállítását (menük, párbeszédablakok) a tanár a saját programjában mutassa meg.
    A „függvény mint gép” és a soronkénti „vizsgálat” szemléltetés: a valódi program nem így rajzolja ki.
  - Függvénynevek és szintaxis (magyar nyelvű súgó, support.microsoft.com/hu-hu, megnézve 2026-12-08): SZUM
    („figyelmen kívül hagyja a szöveges értékeket, és csak a számértékeket adja össze”), ÁTLAG, MIN („Ha az argumentumok
    között nem szerepel szám, a MIN függvény eredményként nullát ad”), MAX, DARAB (hivatkozásban csak a számokat számolja),
    DARABTELI(tartomány; kritérium) – a súgó példája: =DARABTELI(B2:B5;">55"), HA(logikai_vizsgálat; érték_ha_igaz;
    [érték_ha_hamis]). Más programban (angol felületen) a nevek eltérnek, és az elválasztó vessző is lehet.
  - Szűrés: „A szűrt adatok csak a megadott feltételeknek megfelelő sorokat jelenítik meg, és elrejtik a szükségtelen
    sorokat” (Microsoft hu-hu súgó, „Adatok szűrése tartományban vagy táblázatban”, 2026-12-08).
  - Szövegként tárolt szám: a szövegként formázott számok „balra igazodnak jobbra helyett”, gyakran hibajelzővel; ez
    „néha adatok importálása vagy másolása után” fordul elő (Microsoft súgó, „Fix text-formatted numbers by applying a
    number format”, 2026-12-08). A lecke ezért a bemásolást mondja okaként. Hogy egy záró szóközzel BEGÉPELT szám
    („12 ”) szövegként marad-e, az programonként eltérhet – ezt a lecke nem állítja.
  - Nem állítjuk a leckében, de jó órai kísérlet: a súgó szerint a RÉSZÖSSZEG függvény a szűréssel elrejtett sorokat
    kihagyja. Hogy a SZUM a szűrt (rejtett) sorokat is összeadja-e, arról elsődleges forrásban nem találtunk kimondott
    állítást – próbáljátok ki a saját programotokban (szűrés előtt és után ugyanaz-e a SZUM?).
  - A lecke táblázata egy egyszerűsített modell szerint számol (DigSheet): a függvények csak a számokat veszik; a
    rendezés stabil, az egyenlő kulcsú sorok sorrendjét a második kulcs dönti el.
  - Kapcsolódás: az átlag, a medián és a diagramok értelmezése a matematika 5–6/17., 7–8/13. és 9–10/14. leckéjében van;
    itt a függvény mechanizmusa és a rendezés az új. A hivatkozás másolása a 11., a diagram részletesen a 13. leckében.
  - Adatvédelem: valódi osztályeredményeket (név + teljesítmény) ne dolgozzatok fel nyilvánosan – az órai feladathoz
    névtelen vagy kitalált adat ajánlott.
-->
