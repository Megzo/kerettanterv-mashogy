# Miért nem 0,3 a 0,1 + 0,2? – valós szám tárolása, kerekítési hiba
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 1. Algoritmizálás, formális programozási nyelv használata

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/02-lebegopontos.md

  A programok soronként feliratok („p1 01” = az 1. program 1. sora). A lecke ezeket a sorokat valóban lefuttatja
  (DigCode-értelmező): minden kiírt kimenet, változóérték és hibaüzenet a futásból jön – ha egy sort átírsz, a vásznon
  az eredmény is megváltozik. Egy sor legfeljebb 40 karakter; a sor eleji » jel egy behúzási szint (4 szóköz).
  A kódban tizedespont áll (0.1), a panelen és a vászon nem kód jellegű feliratain tizedesvessző (0,1).
  A # jel a feliratokban: a lecke ide írja a számot (a csúszka értékét, a futás eredményét).
  Az 1. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a többi csak a tipp után olvasható.
  A bitminták, a tárolt érték pontos tizedes alakja és a számegyenesek a lecke kódjában számolódnak az alábbi adatokból
  (első tag, második tag, várt összeg); a lecke önellenőrzése szól, ha a p1 program számai ettől eltérnek.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- egyszerűsítve bélyeg: egyszerűsítve
- kód kimenet: kimenet
- kód név fej: név
- kód típus fej: típus
- kód érték fej: érték
- kód nincs változó: még nincs változó
- kód hibás sor felirat: #. sor
- típus int: egész
- típus float: valós
- szalag felirat: #. sor kiértékelése:
- következő sor gomb: Következő sor
- végig gomb: Futtasd végig
- újra gomb: Elölről

### Adatok
- első tag: 0,1
- második tag: 0,2
- várt összeg: 0,3

<!-- forrás: a lecke kérdése (a terv 02-es briefje); a p1 program ugyanezeket a számokat adja össze -->

## 1. Mit ír ki ez a program?
A kódban tizedes**pont** áll (`"0.1"`), a magyar szövegben tizedesvessző (0,1) – ugyanaz a szám. Mit ír ki a program első sora? Tippelj!

Az eredmény `"0.30000000000000004"`, és a `"0.1 + 0.2 == 0.3"` hamis. Nem programhiba: a **valós szám** tárolása véges. Nézzük meg, hol csúszik el!

### Feliratok
- tipp kérdés 1: Mit ír ki a program első sora?
- tipp 1 pontos: kiírja: #
- tipp 1 hosszú: kiírja: #
- tipp 1 hiba: hibaüzenetet
- p1 01: print(0.1 + 0.2)
- p1 02: print(0.1 + 0.2 == 0.3)
- papíron cím: papíron
- papíron szöveg: 0,1 + 0,2 = 0,3
- gépen cím: a gépen

## 2. Tízes számrendszerben is van ilyen
Írd fel az 1/3-ot tizedes törtként: 0,3333… – a hármasok sosem fogynak el. Ha csak {kezdő jegyszám} jegy fér el, le kell vágni. Háromszor összeadva 0,99…9 lesz, nem 1. Ez a **kerekítési hiba**: jól számolunk, de a tárolt szám pontatlan. Húzd a csúszkát: több jeggyel kisebb a hiba, de nem tűnik el.

### Feliratok
- cím 2: Tízes számrendszerben: 1/3 = 0,3333…
- végtelen felirat: a hármasok sosem fogynak el
- elfér felirat: # jegy fér el
- összeg felirat: háromszor összeadva:
- nem egy felirat: nem 1 – hiányzik #
- jegyszám csúszka: tárolt jegyek száma

### Adatok
- kezdő jegyszám: 6

<!-- forrás: a lecke beállítása (a terv 02-es briefje: hat jegyre vágva) -->

## 3. A 0,1 kettes számrendszerben
A gép kettes számrendszerben tárol. Egy tört átírása: szorozd kettővel, az egészrész a következő jegy, a törtrésszel folytasd. A 0,1-nél a 0,2 újra előjön, innen minden ismétlődik: a 0,1 kettes számrendszerben ==végtelen tört==. Melyik tört véges? Próbáld ki a gombokkal!

### Feliratok
- cím 3: Tizedes tört átírása kettes számrendszerbe
- duplázás fej: törtrész · 2
- jegy fej: jegy
- tört felirat: # tízes számrendszerben =
- kettes felirat: kettes számrendszerben
- ismétlődik felirat: ismétlődik – végtelen tört
- újra felirat: újra #!
- véges felirat: elfogyott – véges tört
- p3 01: print(0.5 + 0.25 == 0.75)
- p3 02: print(0.1 + 0.2 == 0.3)
- p3 fej: a véges törtek összege pontos

### Adatok
- választható törtek: 0,1; 0,2; 0,25; 0,5; 0,75

<!-- forrás: a terv 02-es briefje (interaktív elem) -->

## 4. 64 bit, ebből 53 értékes
A valós szám (float) **64 biten** tárolódik: előjel, kitevő és **53 értékes bit**. A kitevő adja meg, hová kerül a kettedes vessző – ezért **lebegőpontos** szám. A 0,1 végtelen jegysorát 53 bitnél el kell vágni. A levágott rész több mint fél, ezért az utolsó jegyek felfelé kerekednek: a tárolt szám kicsit ==több, mint 0,1==.

### Feliratok
- cím 4: Így tárolódik a # – 64 bit
- előjel felirat: előjel
- kitevő felirat: kitevő
- értékes felirat: 52 tárolt bit + a rejtett 1-es = 53 értékes bit
- végtelen sor felirat: a # kettes számrendszerben, az első 1-estől:
- első 53 felirat: 53 értékes bit
- levágott felirat: levágott rész: több mint fél
- kerekítés felirat: felfelé kerekít: # → #
- tárolt érték felirat: a tárolt érték pontosan:
- több felirat: kicsit több, mint #
- egyszerűsítés felirat: Egyszerűsítve: a kitevő pontos szabályát és a különleges értékeket (0, végtelen) nem mutatjuk.

## 5. Miért nem 0,3?
Három kerekítés történik. A 0,1 és a 0,2 kicsit nagyobb számként tárolódik, a 0,3 kicsit kisebbként. A két tárolt szám pontos összege épp két tárolható szám közé esik, félúton; ilyenkor a páros végű nyer, itt a felső. A `"0.1 + 0.2"` és a `"0.3"` így két ==szomszédos tárolható szám==: az `"=="` hamis.

### Feliratok
- cím 5: Két szomszédos szám, nem ugyanaz
- tárolva több: # tárolva: kicsit több
- tárolva kevesebb: # tárolva: kicsit kevesebb
- tárolható felirat: tárolható számok
- pontos felirat: pontosan #
- összeg pontos felirat: a két tárolt szám pontos összege
- félúton felirat: pont félúton
- kerekít felirat: kerekítés a páros végűre
- utolsó bitek felirat: az utolsó # értékes bit:
- különbözik felirat: csak itt különböznek

## 6. Tévhit: tízszer 0,1 pontosan 1
Sokan úgy gondolják: ha tízszer hozzáadod a 0,1-et, pontosan 1 lesz. Futtasd! Az `"x"` végül `"0.9999999999999999"`, és az `"x == n / 10"` hamis. Minden összeadás újra kerekít, az eltérések összeadódnak – néha ki is oltják egymást. A gép nem „rosszul számol”: szabály szerint kerekít. Húzd a csúszkát!

### Feliratok
- cím 6: Tízszer 0,1 = 1?
- ismétlés csúszka: ismétlések száma (n)
- p6 01: n = #
- p6 02: x = 0.0
- p6 03: for i in range(n):
- p6 04: »x = x + 0.1
- p6 05: print(x)
- p6 06: print(x == n / 10)
- eltérés cím: k összeadás után: hány tárolható számnyival tér el az x a k / 10-től?
- egyezik felirat: egyezik
- k tengely: k

### Adatok
- kezdő ismétlésszám: 10

<!-- forrás: a terv 02-es briefje (tízszer x = x + 0.1; csúszka 1–20) -->

## 7. Az egész pontos, a valós közelítő
Az **egész** típus (int) pontos, és akármekkora lehet: a `"2 ** 100"` mind a 31 jegye pontos. A valós szám csak 53 értékes bitet tárol, ezért `"2.0 ** 53"` fölött már csak minden második egész fér el – a `"+ 1"` elvész. Darabszámhoz, sorszámhoz, pénzhez a pontos egész típus a jó választás.

### Feliratok
- cím 7: Egész és valós: pontos és közelítő
- p7 01: print(2 ** 100)
- p7 02: print(2 ** 53 + 1)
- p7 03: print(2.0 ** 53 + 1)
- egész típus felirat: egész: pontos, akármekkora
- valós típus felirat: valós: 53 értékes bit
- számegyenes cím: egész számok 2⁵³ körül – melyik tárolható valós számként?
- tárolható jel: tárolható
- nem tárolható jel: nem tárolható
- elvész felirat: 2⁵³ + 1 helyett 2⁵³
- minden egész felirat: itt még minden egész
- minden második felirat: innen csak minden második

## 8. Mit tegyünk? Három jó szokás
Ez a ciklus sosem áll meg: az `"x"` átugorja az `"1.0"`-t, így az `"x != 1.0"` mindig igaz. Valós számot ne `"=="`-vel vagy `"!="`-vel hasonlíts, hanem küszöbbel: elég közel van-e. Kiíráskor kerekíts (`"round"`). Ahol pontosság kell, például pénznél, számolj egészben, centekben. Javítsd ki a ciklust!

### Feliratok
- cím 8: Mit tegyünk? Három jó szokás
- p8a 01: x = 0.0
- p8a 02: while x != 1.0:
- p8a 03: »x = x + 0.1
- p8a 04: print(round(x, 2))
- p8b 01: x = 0.0
- p8b 02: while abs(x - 1.0) > 1e-9:
- p8b 03: »x = x + 0.1
- p8b 04: print(round(x, 2))
- javítás gomb: Javítás küszöbbel
- eredeti gomb: Eredeti ciklus
- végtelen hiba: A feltétel sosem hamis: az x átugorja az 1-et, a ciklus nem áll le.
- cél felirat: itt kellene megállnia
- megállt felirat: megállt: #
- szokás 1 cím: küszöbbel hasonlíts
- sz1 01: abs(a - b) < 1e-9
- szokás 2 cím: kiíráskor kerekíts
- sz2 01: round(x, 2)
- szokás 3 cím: pénz: egészben, centben
- p8c 01: ar = 10 + 20
- p8c 02: print(ar == 30)

## 9. Összefoglalás
A valós szám véges helyen, 53 értékes biten tárolódik, ezért a legtöbb tizedes tört – a 0,1 is – csak kerekítve fér el. Ez nem hiba, hanem szabvány: **IEEE 754 duplapontosságú lebegőpontos szám**; a legtöbb programnyelv valós típusa ilyen. Valósat küszöbbel hasonlíts, kiíráskor kerekíts; ahol pontosság kell, egészet használj.

### Feliratok
- cím 9: A valós szám közelítő
- szabvány felirat: IEEE 754 duplapontosságú lebegőpontos szám
- szabály 1 cím: a tárolás véges
- szabály 1 szöveg: 53 értékes bit: a 0,1 is csak kerekítve fér el.
- szabály 2 cím: küszöbbel hasonlíts
- szabály 2 szöveg: Valósat ne ==-vel: elég közel van-e?
- szabály 3 cím: pontos kell? egész!
- szabály 3 szöveg: Darab, sorszám, pénz centben: egész típus.

<!-- Tanári megjegyzések és források:
  A lecke programjai a DigCode v1.0 értelmezővel futnak (a Python 3 egy részhalmaza, a lecke saját kódja – nem a
  valódi Python). Minden kimenetet a Python 3.14.8 is ugyanígy ad (ellenőrizve 2026-12-16-án): 0.1 + 0.2 →
  0.30000000000000004; 0.1 + 0.2 == 0.3 → False; 0.5 + 0.25 == 0.75 → True; tízszer x = x + 0.1 → 0.9999999999999999
  (n = 1…20: n = 1, 2, 4, 5, 6, 7, 12, 13-nál egyezik az n / 10-zel); 2 ** 100 → 1267650600228229401496703205376 (31
  jegy); 2 ** 53 + 1 → 9007199254740993; 2.0 ** 53 + 1 → 9007199254740992.0; a while x != 1.0 ciklus nem áll le; a
  küszöbös ciklus 10 kör után áll meg, round(x, 2) → 1.0; 10 + 20 == 30 → True.

  Számolt értékek (Python struct, decimal, fractions; 2026-12-16): a 0,1 tárolt alakja pontosan
  0,1000000000000000055511151231257827021181583404541015625 (= 3602879701896397 / 2^55); a 0,2-é
  0,200000000000000011102230246251565404236316680908203125; a 0,3-é 0,299999999999999988897769753748434595763683319091796875;
  a 0.1 + 0.2 eredménye 0,3000000000000000444089209850062616169452667236328125. A két tárolt szám pontos összege
  0,3000000000000000166533453693773481063544750213623046875 – pontosan félúton a 0,3 tárolt alakja és a következő
  tárolható szám között; a szabvány alapértelmezett kerekítése (a legközelebbire, egyenlőség esetén a páros végűre) a
  felsőt adja. A 0,1 kettes számrendszerben 0,0001100110011…, az első 1-estől 53 jegyre vágva a maradék 1001…
  (több mint fél), ezért a tárolt jegysor vége 1001 helyett 1010. A Python sys.float_info.mant_dig értéke 53.

  Modell-egyszerűsítések (a vásznon „egyszerűsítve” bélyeg): az IEEE 754 kettős pontosságú (binary64) formátum 1
  előjelbit, 11 kitevőbit és 52 tárolt törtbit; az első, mindig 1-es jegyet nem tárolja (rejtett bit), így 53 értékes
  bit. A lecke nem mutatja a kitevő eltolását (1023), a nullát, a végtelent, a NaN-t és a nagyon kicsi (denormalizált)
  számokat. A „tárolható számnyi lépés” a két szám bitmintájának különbsége (azonos előjelű, normál számoknál ez a
  köztük lévő tárolható számok száma + 1).

  A „minden nyelvben így van” pontosan: ugyanez az eredmény minden olyan környezetben, ahol a valós szám IEEE 754
  duplapontosságú lebegőpontos szám – ez a legtöbb mai programnyelv alapértelmezett valós típusa (a Python
  dokumentációja szerint szinte minden gépen a Python float is ilyen: docs.python.org, „Floating-Point Arithmetic: Issues
  and Limitations”, megnyitva 2026-12-16). Vannak pontos tizedes típusok is (Pythonban a decimal és a fractions modul):
  ezek lassabbak, és a 9–10. évfolyamon nem anyagok. A táblázatkezelők megjelenített kerekítése más jelenség: a 15-ös
  lecke témája.

  Miben tér el a DigCode a valódi Pythontól (a lecke programjait nem érinti): csak részhalmaz (nincs tuple, szótár,
  osztály, import, try); a valós számok listájára a sum() „nem támogatott” – a Python 3.12-től a sum() valós számokra
  pontosabb összeadást használ, ezért a sum([0.1] * 10) a Python 3.14-ben 1.0-t ad (ellenőrizve 2026-12-16), a
  ciklusos összeadás viszont 0.9999999999999999-et; a lecke ezért ciklust használ. A round() a felet a páros felé
  kerekíti, és a tárolt értékkel számol: round(2.5) → 2, round(2.675, 2) → 2.67 (a tárolt érték 2,67499999…). A lecke
  csak a round(x, 2)-t használja, a kiírás szépítésére.

  A küszöb (1e-9) a lecke választása: a feladattól függ, mekkora eltérés „elég közel”. A Pythonban erre a
  math.isclose() is használható (a lecke nem tanítja). A pénz-példa (centben) kitalált.

  Kapcsolódó leckék: dk 5–6/17 (bit, bájt), matek 9–10/04 (normálalak – a lebegőpontos szám a normálalak kettes
  számrendszerbeli rokona), dk 7–8/17 (tömörítés – ott a jegyek elhagyása szándékos); a sorozatban: 01 (típusok,
  értékadás), 15 (a táblázat megjelenített kerekítése).

  Beszélgetésindító: miért véges kettes számrendszerben a 0,75, és miért nem a 0,1? (A 0,75 = 3/4, a nevező 2 hatványa;
  a 0,1 = 1/10, a nevezőben 5 is van.) Melyik tizedes tört véges hármas számrendszerben?
-->

<!-- Szakmai ellenőrzés: informatikus (ajánlott), dátum: –, ajánlás verziója: – (még nincs lektorálva: a lebegőpontos
  tárolás leegyszerűsítése – 64 bit, 53 értékes bit, a kerekítés iránya és a „páros végű nyer” szabály –, a „legtöbb
  programnyelv valós típusa ilyen” állítás, a „tárolható számnyi lépés” mint eltérésmérték) -->
