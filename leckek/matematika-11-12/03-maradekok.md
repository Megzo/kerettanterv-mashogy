# Mi a `7^2026` utolsó jegye? – maradékok, oszthatóság, számrendszerek
tantárgy: Matematika · évfolyam: 11–12. · témakör: 3. Számelméleti ismeretek, számhalmazok épülése

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/03-maradekok.md
  Képlet a szövegben `…` között (* → ·, - → −). Feliratban a # jel helyére a lecke számot ír.
  A vásznon megjelenő számokat (hányadosok, maradékok, dátumok, számjegyek, átváltások) a lecke maga számolja
  az alábbi adatokból. A panelszöveg képleteiben a számok szó szerint állnak (pl. `100 = 14 · 7 + 2`) – ha egy
  adatot átírsz, a hozzá tartozó mondatot is írd át; a lecke önellenőrzése (piros sáv / QA) jelzi az eltérést.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: számoljunk
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg, miért!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- mérés bélyeg: mérés
- bizonyítás bélyeg: bizonyítás
- maradék felirat: maradék #
- szám csúszka: a gondolt szám
- nap 0: hétfő
- nap 1: kedd
- nap 2: szerda
- nap 3: csütörtök
- nap 4: péntek
- nap 5: szombat
- nap 6: vasárnap

## 1. Egy bűvésztrükk
Gondolj egy háromjegyű számot, és írd le kétszer egymás után! A hatjegyű számot oszd el 7-tel, a hányadost 11-gyel, azt pedig 13-mal. ==Szerinted marad-e valahol maradék?==

Próbáld ki más számokkal is! Sosem marad maradék, és visszakapod a gondolt számot. Véletlen?

> megjegyzés: Bűvésztrükként: a diákok titokban számolnak, te „kitalálod” a számukat.

### Feliratok
- tipp kérdés 1: Lesz maradék a három osztás valamelyikénél?
- tipp1 van: igen, valahol lesz
- tipp1 függ: a számtól függ
- tipp1 nincs: sosem lesz
- kétszer leírva: a gondolt szám kétszer leírva:
- visszajött: visszajött a gondolt szám!
- mind a 900: mind a 900 háromjegyű szám
- maradék nélkül: maradék nélkül: # / #

### Adatok
- gondolt szám: 427
- osztók: 7; 11; 13

## 2. A titok: 1001 = 7 · 11 · 13
Ha a gondolt szám *n*, a kétszer leírt szám `n · 1000 + n`, vagyis `n · 1001`. Az 1001 pedig éppen `7 · 11 · 13`! A három osztás együtt tehát 1001-gyel oszt, ==így mindig maradék nélkül megy, és *n* marad.== Ez **bizonyítás**: minden háromjegyű számra igaz, nem csak a kipróbáltakra.

> megjegyzés: Négyjegyű számnál `10 001 = 73 · 137` kellene.

### Feliratok
- cím 2: A titok: a kétszer leírt szám
- általános: `n · 1000 + n = n · 1001`
- általános osztás: `n · 1001 : 7 : 11 : 13 = n`
- prímtényezők: prímtényezők

### Adatok
<!-- 10 001 = 73 · 137 (a megjegyzés példája; a lecke ellenőrzi). -->
- négyjegyű ismétlés: 10001

## 3. Maradékóra: milyen nap lesz?
Ma, {mai nap} szerda van. Milyen nap lesz {napok száma} múlva? A hét napjai körbeérnek: 7 nap után ugyanaz a nap jön. `100 = 14 · 7 + 2`: 14 teljes kör és még 2 lépés. A **maradék** az osztás után megmaradó, az osztónál kisebb nemnegatív egész. ==Az összeg maradéka a maradékok összegének maradéka.==

> megjegyzés: Húzd a csúszkát! Hány nap múlva lesz újra szerda?

### Feliratok
- cím 3: Maradékóra: a hét napjai
- ma felirat: ma
- nap csúszka: hány nap múlva?
- napok múlva: + # nap
- körök: # teljes kör + # lépés
- csak a maradék: # nap ugyanoda visz, mint # nap

### Adatok
<!-- 2026. december 16. szerda; + 100 nap = 2027. március 26., péntek (Python datetime, 2026-12-16).
     Ha a dátumot átírod, a panel „szerda” szavát is igazítsd. -->
- mai nap: 2026. december 16.
- napok száma: 100 nap

## 4. Szorzat maradéka
Tévhit: a maradékokkal csak összeadni lehet. Nézd a `13 · 15` pontból álló téglalapot! `13 = 7 + 6` és `15 = 14 + 1`, ezért négy részre vágható. Három rész 7-es csoportokra bontható, csak a `6 · 1`-es sarok nem. ==A szorzat maradéka a maradékok szorzatának maradéka==: itt 6.

> megjegyzés: Mi lesz, ha az egyik tényező osztható 7-tel? És ha a két maradék 6 és 6?

### Feliratok
- cím 4: Szorzat maradéka
- tévhit szorzat: „A maradékokkal csak összeadni lehet.”
- cáfolat szorzat: Szorozni is lehet – nézd a sarkot!
- a csúszka: első tényező
- b csúszka: második tényező
- héttel osztható: 7-tel osztható részek
- sarok: a maradékok szorzata
- ismételt lépés: # · # lépés a körön

### Adatok
- szorzat tényezői: 13; 15
- óra osztója: 7

## 5. Hatvány maradéka: a ciklus
A `7^2026` ezernél több jegyű. Ki kell számolni az utolsó jegyéhez?

Az utolsó jegy a 10-zel osztás maradéka, és csak az előző utolsó jegytől függ: `9 · 7 = 63`. A körön négyes ciklus jön: 7, 9, 3, 1. `2026 = 4 · 506 + 2`, ==így az utolsó jegy a `7^2`-éé: {utolsó jegy}.==


### Feliratok
- tipp kérdés 5: Mi a `7^2026` utolsó jegye?
- tipp5 1: 1
- tipp5 3: 3
- tipp5 7: 7
- tipp5 9: 9
- osztó csúszka: osztó (m)
- alap csúszka: alap (a)
- kitevő csúszka: kitevő (n)
- maradék fej: maradék
- osztó felirat: osztó: #
- ciklus felirat: ciklushossz: #
- előperiódus felirat: előtte még # lépés
- tévhit hatvány: „Ehhez ki kell számolni az egész hatványt.”
- cáfolat hatvány: Elég a maradékokkal!
- jegyszám felirat: # jegyű szám
- hatvány sor: `#^#` maradéka = `#^#` maradéka = #

### Adatok
- hatvány alapja: 7
- kitevő: 2026
- hatvány osztója: 10
<!-- A lecke számolja (BigInt) és összeveti: 7^2026 utolsó jegye 9, a szám 1713 jegyű (Python: len(str(7**2026))). -->
- utolsó jegy: 9
- hatvány jegyei: 1713

## 6. Miért működik a 9-es szabály?
`10 = 9 + 1`, ezért `100 = 99 + 1`, `1000 = 999 + 1`: ==minden helyiérték maradéka 9-cel osztva 1.== A szám tehát egy 9-cel osztható rész és a számjegyösszeg összege, így a maradékuk egyenlő. ∎ A 3-as szabály ugyanígy jön. A 11-esnél `10 = 11 − 1`, ezért váltakozó előjelű összeg kell.

> megjegyzés: A helyiérték-modell (ezres kocka, százas lap) a matek 5–6\/03-ban volt.

### Feliratok
- cím 6: A 9-es szabály bizonyítása
- kilences csúszka: a vizsgált szám
- kilences rész: 9-cel osztható
- jegyösszeg felirat: számjegyösszeg: #
- kilences zárás: # és # maradéka 9-cel osztva: #
- hármas sor: 3-mal ugyanígy: `10 = 3 · 3 + 1`
- tizenegyes sor: 11-gyel: `10 = 11 − 1`, váltakozó összeg:

### Adatok
- kilences példa: 2026

## 7. Összetett szabály: relatív prímek
„Ami 4-gyel és 6-tal is osztható, az 24-gyel is.” Ellenpélda: a 12! A 4 és a 6 közös osztója a 2. A 24-hez **3 és 8** kell: ezek **relatív prímek**, közös pozitív osztójuk csak az 1. ==Relatív prímeknél a két szabály együtt a szorzat szabálya.==

> megjegyzés: 6-tal osztható ⇔ 2-vel és 3-mal is. Lnko: matek 7–8\/03.

### Feliratok
- cím 7: Összetett szabály
- tévhit 24: „Ami 4-gyel és 6-tal osztható, az 24-gyel is.”
- cáfolat 24: Ellenpélda: a 12
- pár gomb: # és #
- többszörösei: # többszörösei
- alaphalmaz: egészek 1-től #-ig
- nem relatív prímek: nem relatív prímek
- relatív prímek felirat: relatív prímek
- közös rész: közös rész: # többszörösei
- ellenpélda felirat: # nem osztható #-gyel
- pontosan: pontosan a # többszörösei

### Adatok
- rossz pár: 4; 6
- jó pár: 3; 8
- számok vége: 48

## 8. Más alapú számrendszerek
A 2026 kettes számrendszerben `11111101010_2`. Ismételten osztunk 2-vel, és a maradékokat alulról felfelé olvassuk. A **helyi értékes írásmódban** minden jegy az alap egy hatványát szorozza. ==Az utolsó jegy a szám maradéka az alappal osztva:== kettes alapban ez a párosság. *b* alapban a `b − 1` játssza a 9 szerepét.

> megjegyzés: Tizenhatos alapban: 7EA (jegyei 7, 14, 10).

### Feliratok
- cím 8: A 2026 más alapokban
- alap csúszka 8: a számrendszer alapja
- olvasd: olvasd alulról felfelé
- utolsó jegy sor: utolsó jegy = maradék az alappal osztva:
- jegyösszeg sor: jegyösszeg és szám: azonos maradék
- helyiértékek: helyiértékek

### Adatok
- átváltott szám: 2026

## 9. Összefoglalás
- Összeg, szorzat, hatvány maradéka ==a maradékokból== jön.
- Oszthatóság: a helyiértékek maradékából; összetett szabályhoz relatív prímek.
- **Természetes** (`NN`), **egész** (`ZZ`), **racionális** (`QQ`: két egész hányadosa), **valós** (`RR`: a számegyenes pontjai); **irracionális**: nem racionális valós.
- **Zárt** egy műveletre a halmaz, ha az eredmény benne marad: `NN` a kivonásra nem.

> megjegyzés: √2: matek 9–10\/01.

### Feliratok
- cím 9: Összefoglalás
- R név: `RR` valós számok
- Q név: `QQ` racionális
- Z név: `ZZ` egész
- N név: `NN` természetes
- irracionális név: irracionális
- kivonás: kivonás
- osztás: osztás
- gyökvonás: gyökvonás
- össz 1: hatvány maradéka: ciklus
- össz 2: összeg, szorzat: maradékokból
- össz 3: 9-es szabály: `10 = 9 + 1`
- össz 4: relatív prímek: `3 · 8 = 24`
- össz 5: utolsó jegy = maradék az alappal

<!-- Matematikai ellenőrzés (2026-12-16, Python 3, `python3 -I`):
  427 427 : 7 = 61 061; 61 061 : 11 = 5551; 5551 : 13 = 427; 1001 = 7 · 11 · 13; 10 001 = 73 · 137.
  A 900 háromjegyű számra a lecke a vásznon maga futtatja le a három osztást (mind maradék nélkül).
  2026-12-16 szerda (date.weekday() = 2), + 100 nap = 2027-03-26 péntek; 100 = 14 · 7 + 2.
  13 · 15 = 195 = 27 · 7 + 6; 13 = 7 + 6, 15 = 2 · 7 + 1.
  pow(7, 2026, 10) = 9; 7 utolsó jegyei: 7, 9, 3, 1 (ciklus 4); 2026 = 4 · 506 + 2; len(str(7**2026)) = 1713.
  2026 = 2 · 1000 + 0 · 100 + 2 · 10 + 6; jegyösszeg 10; 2026 = 225 · 9 + 1; 11-gyel: 6 − 2 + 0 − 2 = 2, 2026 = 184 · 11 + 2.
  2026 = 11111101010_2 = 2210001_3 = 133222_4 = 31101_5 = 13214_6 = 5623_7 = 3752_8 = 2701_9 = 7EA_16.
  Minden kiírt számot a lecke kódja számol (BigInt a 7^2026-hoz), és L.checks() / MatText.check veti össze.
-->
<!-- Tanári megjegyzések:
  A terv briefjében a 2026 hármas alakja hibásan szerepelt (2202001_3 = 1999); a helyes 2210001_3 – a lecke számolja.
  A bűvésztrükk osztásai egymás után következnek (a hányadost osztjuk tovább); így jön vissza a gondolt szám.
  A kongruenciajel (≡) szándékosan nincs a leckében (a kerettanterv nem kéri); a panel „maradéka … osztva” alakot használ.
  A maradékóra képe rokon a matek 7–8/01 osztási „maradékórájával” (ott a tizedes tört szakasza), a számhalmazok ábrája
  a matek 7–8/01 6. lépésével; itt a műveleti zártság az új elem. A 4 és 6 → 12 példa a matek 5–6/03 „Bumm” játékában is
  szerepelt (ott lkkt), itt az összetett oszthatósági szabály ellenpéldája.
  Tizenhatos alap: csak megjegyzésben (a csúszka 2–10).
-->
