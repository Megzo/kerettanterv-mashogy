# Miért üres a lista, ha a 9.a és a 9.b diákjait kéred? – adattábla, rekord, mező, szűrési feltétel, logikai műveletek, jogosultság
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 10. Adatbázis-kezelés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/17-adatbazis.md

  A „Tippelj!” lépésben (1.) a panel első bekezdése a kérdés; a második elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
  A „rekord N” sorok az adattábla rekordjai, pontosvesszővel elválasztva: név; osztály; születési dátum
  (ÉÉÉÉ. HH. NN.); ebédel (IGAZ vagy HAMIS); matekjegy (1–5). Minden találatszám, darabszám és átlag a lecke
  számolása ezekből a sorokból – a vásznon és a panelen nincs kézzel beírt eredmény.
  Az „A érték” és a „B érték” a két feltétel osztálya; ha átírod, a tipp kérdését és válaszait is igazítsd (az
  önellenőrzés jelzi, ha nem egyeznek).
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
- sematikus bélyeg: szemléltetés
- igaz érték: IGAZ
- hamis érték: HAMIS
- név mező: név
- osztály mező: osztály
- született mező: született
- ebédel mező: ebédel
- matek mező: matek
- típus szöveg: szöveg
- típus szám: szám
- típus dátum: dátum
- típus logikai: logikai
- A érték: 9.a
- B érték: 9.b
- ÉS művelet: ÉS
- VAGY művelet: VAGY
- NEM művelet: NEM
- lekérdezés cím: lekérdezés: diákok
- eredmény felirat: eredmény: # rekord
- rekord 1: Bodnár Anna; 9.a; 2011. 10. 03.; IGAZ; 4
- rekord 2: Fekete Márk; 9.b; 2012. 02. 17.; HAMIS; 3
- rekord 3: Lengyel Zoé; 10.a; 2010. 11. 25.; IGAZ; 5
- rekord 4: Csonka Máté; 9.a; 2012. 05. 08.; HAMIS; 3
- rekord 5: Somogyi Lili; 9.c; 2011. 12. 30.; IGAZ; 4
- rekord 6: Pintér Dániel; 9.b; 2011. 09. 14.; IGAZ; 2
- rekord 7: Vass Emese; 9.a; 2012. 01. 21.; IGAZ; 5
- rekord 8: Kerekes Ábel; 10.a; 2011. 03. 02.; HAMIS; 3
- rekord 9: Fazekas Nóra; 9.b; 2012. 07. 11.; IGAZ; 4
- rekord 10: Barta Olivér; 9.c; 2012. 04. 19.; HAMIS; 2
- rekord 11: Gál Réka; 9.a; 2011. 11. 06.; HAMIS; 4
- rekord 12: Orosz Bence; 9.b; 2012. 03. 27.; HAMIS; 5
- rekord 13: Major Flóra; 10.a; 2010. 09. 30.; IGAZ; 4
- rekord 14: Hegedűs Kata; 9.a; 2012. 06. 15.; IGAZ; 3
- rekord 15: Antal Levente; 9.c; 2011. 10. 22.; IGAZ; 3
- rekord 16: Rácz Panna; 9.b; 2011. 12. 09.; IGAZ; 4
- rekord 17: Bíró Zsombor; 9.a; 2012. 08. 04.; IGAZ; 2
- rekord 18: Takács Hanna; 10.a; 2011. 05. 13.; HAMIS; 5
- rekord 19: Mészáros Ádám; 9.b; 2012. 01. 05.; HAMIS; 3
- rekord 20: Szűcs Villő; 9.c; 2012. 02. 28.; IGAZ; 5

## 1. Tippelj! Hány rekord?
Egy iskolai **adatbázis** egyik táblájában a diákok adatai vannak. A tanár ezt kéri: „a 9.a és a 9.b diákjai”. A lekérdezés feltétele: **osztály = 9.a ÉS osztály = 9.b**. Hány rekordot kap?

==Egyet sem.== Egy rekordban egyetlen osztály áll: senki sem jár egyszerre a 9.a-ba és a 9.b-be.

### Feliratok
- tipp kérdés: A tanár a 9.a és a 9.b diákjait kéri.
- tipp kérdés 2: Hány rekordot ad ez a lekérdezés?
- mind tipp: mind a # diákot
- egy sem tipp: egyet sem
- csak tipp: csak a 9.a diákjait (#)

## 2. Lefuttatva: üres a lista
A gép rekordonként kiértékeli a **szűrési feltételt**: az eredmény IGAZ vagy HAMIS. A lámpák mutatják: a 9.a diákjainál az A igaz, a B hamis, a 9.b diákjainál fordítva. ==Az ÉS csak akkor igaz, ha mindkét fele igaz== – ez egyetlen rekordra sem teljesül. Kattints egy rekordra!

### Feliratok
- üres felirat: üres a lista
- sosem felirat: A és B egyszerre sosem igaz
- kiértékelés cím: # (#)
- kiértékelés sor: #: # = # → #
- kiértékelés eredmény: # # # → #
- kattints rekord felirat: Kattints egy rekordra!
- egy osztály felirat: egy rekordban egy osztály

## 3. Adattábla, rekord, mező, típus
Az **adattábla** sora a **rekord** (egy diák), oszlopa a **mező** (egy tulajdonság). Minden mezőnek **adattípusa** van: szöveg, szám, dátum vagy logikai. A táblázat cellájába bármit beírhatsz, de ==az adatbázis a típushoz nem illő értéket elutasítja.== Próbáld ki! A név és a születési dátum személyes adat; itt kitalált.

### Feliratok
- adattábla felirat: adattábla: diákok
- rekord felirat: rekord = egy sor
- mező felirat: mező = egy oszlop
- mezőnév felirat: mezőnév
- típus felirat: adattípus
- új rekord felirat: új rekord
- bevitel cím: új rekord bevitele
- bevitel felirat: # → #
- elfogadva felirat: elfogadva
- elfogadva ok felirat: illik a mező típusához
- elutasítva felirat: elutasítva
- elutasítva ok felirat: a mező típusa: #
- próba 1: 2011. 09. 02.
- próba 2: jövő kedd
- próba 3: talán
- próba gomb: beírom: #

## 4. ÉS, VAGY, NEM
A **logikai műveletek** feltételeket kapcsolnak össze. **ÉS**: mindkettő igaz. **VAGY**: legalább az egyik igaz. **NEM**: megfordítja. A jobb oldali táblázat a négy lehetséges esetet mutatja, és hogy hány rekord tartozik hozzá. ==Az IGAZ–IGAZ sor üres: ezért ad az ÉS nulla rekordot.== Válts műveletet, cseréld a B feltételt!

### Feliratok
- igazságtábla cím: négy eset, rekordszámmal
- rekordszám fejléc: rekord
- lehetetlen felirat: egy rekordban egy osztály
- ÉS gomb: ÉS
- VAGY gomb: VAGY
- NEM gomb: NEM A
- B osztály gomb: B: osztály = 9.b
- B ebédel gomb: B: ebédel = IGAZ
- művelet kattints felirat: a műveletre kattintva is válthatsz

## 5. Tévhit: a hétköznapi „és”
A „9.a és 9.b diákjai” két csoport együtt. A feltételben ez **VAGY**: a rekord bármelyiknek megfelelhet. Ha tovább szűkítesz (ebédel = IGAZ), ==a zárójel számít:== az ÉS erősebben köt, mint a VAGY, ahogy a szorzás az összeadásnál. Zárójel nélkül más lesz az eredmény. Próbáld ki!

### Feliratok
- tévhit kérdés 5: „9.a és 9.b” = 9.a ÉS 9.b?
- tévhit válasz 5: Nem: a feltételben VAGY
- vagy mód gomb: A VAGY B
- zárójel mód gomb: (A VAGY B) ÉS C
- nélkül mód gomb: A VAGY B ÉS C
- zárójel felirat: zárójel
- így köt felirat: így köt: ÉS előbb
- összevetés felirat: zárójellel: # · zárójel nélkül: #

## 6. Lekérdezés, nézet, jelentés
A **lekérdezés** rögzíti, mely mezők kellenek, milyen feltétel szerint, milyen sorrendben. Az eredmény egy **nézet**: ==az adattábla érintetlen marad==, egy rekord sem törlődik. A **jelentés** a nyomtatható forma, például az ebédlista. Rendezz előbb osztály, azon belül név szerint!

> megjegyzés: Szűrés táblázatban: 7–8. évf., 12. lecke.

### Feliratok
- lekérdezés mezők: mezők:
- lekérdezés feltétel: feltétel:
- lekérdezés rendezés: rendezés:
- rendezés 1 gomb: osztály, majd név
- rendezés 2 gomb: csak név
- rendezés 3 gomb: született
- növekvő felirat: növekvő
- nézet felirat: nézet: # rekord
- tábla érintetlen felirat: adattábla: # rekord – érintetlen
- jelentés felirat: jelentés
- jelentés cím: Ebédlista
- jelentés csoport: # · # fő
- jelentés összesen: összesen: # fő

## 7. Összesített adat
Néha nem maguk a rekordok kellenek, hanem egy szám róluk: hány diák jár egy osztályba, mennyi a matekjegyek átlaga. Az **összesítés** csoportonként számol: ==minden csoport egyetlen sorrá sűrűsödik.== Válts csoportosítást, és kattints egy csoportra!

> megjegyzés: Összesítő lekérdezés, táblakapcsolat: a 11. évfolyamon részletesen.

### Feliratok
- összesítő cím: összesítés
- rekordszám mező: rekordszám
- átlag mező: matekátlag
- csoport osztály gomb: csoport: osztály
- csoport ebédel gomb: csoport: ebédel
- átlag számolás felirat: # ÷ # = #
- csoport kattints felirat: Kattints az összesítő egy sorára!
- csoport felirat: csoport: # = #

## 8. Ki mit láthat, mit írhat?
Ugyanaz az adattábla mindenkinek másképp néz ki. A **hozzáférési jogosultság** megszabja, ki melyik rekordot és mezőt látja, mit módosíthat, mit törölhet. ==Az olvasás és az írás külön jog:== a szülő látja a gyermeke jegyét, de nem írhatja át. Kattints egy szerepkörre, és próbáld átírni a jegyet!

### Feliratok
- diák szerep: diák
- szülő szerep: szülő
- tanár szerep: szaktanár
- admin szerep: adminisztrátor
- diák név: Bodnár Anna
- gyermek név: Csonka Máté
- diák fejléc: diák: #
- szülő fejléc: szülő: # szülője
- tanár fejléc: matektanár: # és #
- admin fejléc: adminisztrátor: minden rekord
- lát felirat: lát
- ír felirat: ír
- töröl felirat: töröl
- diák lát: a saját rekordját
- szülő lát: a gyermeke rekordját
- tanár lát: osztályai nevét, matekjegyét
- admin lát: minden rekordot
- semmit felirat: semmit
- tanár ír: a matekjegyet
- admin ír: minden mezőt
- admin töröl: rekordot is
- átír gomb: matekjegy átírása
- szerep kattints felirat: Kattints egy szerepkörre!
- átírva felirat: átírva: # → #
- megtagadva felirat: megtagadva: nincs írási jog
- rejtett felirat: nem látható
- tévhit kérdés 8: Aki látja, átírhatja is?
- tévhit válasz 8: Nem: az olvasás és az írás külön jog

## 9. Összefoglaló: tábla, feltétel, nézet
Az adattábla rekordokból és típusos mezőkből áll. A szűrési feltétel rekordonként IGAZ vagy HAMIS; ==a „9.a és 9.b” a feltételben VAGY.== A lekérdezés nézetet ad, az adattáblát nem változtatja. A jogosultság dönti el, ki mit lát és mit írhat.

> megjegyzés: Keressetek közérdekű adatbázist (menetrend, katalógus), és írjátok le a feltételt ÉS/VAGY szavakkal!

### Feliratok
- összefoglaló cím: tábla → feltétel → nézet
- összegzés tábla: adattábla: rekord × mező
- összegzés feltétel: feltétel: rekordonként IGAZ/HAMIS
- összegzés nézet: nézet: a tábla érintetlen
- összegzés szabály: „9.a és 9.b” = 9.a VAGY 9.b
- szerepek cím: ki mit lát, mit ír?

<!--
  Tanári megjegyzések és források:
  - Minden név, osztály, születési dátum, ebédelés és jegy kitalált példa (a „kitalált adatok” bélyeg jelzi); a nevek
    gyakori magyar nevek, valós személyre nem utalnak. Az e-napló, az iskola és a szerepkörök kitaláltak, egyetlen valódi
    rendszert sem utánoznak. A név és a születési dátum személyes adat: valódi osztálylistát az órán ne dolgozzatok fel
    nyilvánosan.
  - A lecke táblarácsa SEMATIKUS (a táblázatkezelő-leckék rácsa fejléc nélkül): nem egy valódi adatbázis-kezelő
    képernyője. A lekérdezés-építő kártyái a feltétel szerkezetét mutatják; az órán használt programban a feltételt
    űrlapon, rácsban vagy lekérdezőnyelven adod meg, a nevek és a jelek kicsit eltérhetnek.
  - Lekérdezőnyelven (SQL) a tévhit feltétele így hangzana: WHERE osztaly = '9.a' AND osztaly = '9.b' – üres
    eredmény; a helyes: WHERE osztaly = '9.a' OR osztaly = '9.b', vagy rövidebben osztaly IN ('9.a', '9.b'). A lecke
    a vásznon nem mutat SQL-t (fogalom, nem kezelés).
  - Elsőbbség: az SQL-ben és a legtöbb programozási nyelvben (pl. Python: not > and > or) az ÉS erősebben köt, mint a
    VAGY; a NEM a legerősebb. A lecke értelmezője is így számol: az „A VAGY B ÉS C” jelentése „A VAGY (B ÉS C)”.
    Lekérdezőrácsban (egy sorban több feltétel = ÉS, több sorban = VAGY) a zárójel helyett a sorok szerkezete dönt –
    ott a feltételeket soronként kell ismételni.
  - MODELL-egyszerűsítések: a típusellenőrzés csak a négy típust nézi (szöveg: bármi; szám: számalak; dátum:
    ÉÉÉÉ. HH. NN. alakú, létező nap; logikai: IGAZ/HAMIS). A valódi rendszerek ezen felül tartományt, kötelező mezőt,
    egyedi kulcsot is ellenőrizhetnek. A dátumot a lecke napszámként tárolja (mint a táblázatkezelők), a vásznon
    ÉÉÉÉ. HH. NN. alakban mutatja.
  - A rendezés a magyar ábécé szerint halad (Cs a C után); azonos osztályon belül név szerint.
  - Az összesítés (rekordszám, átlag csoportonként) csak bemutatás; az összesítő lekérdezés és a táblák kapcsolata a
    11. évfolyam anyaga.
  - A jogosultsági példa egyszerűsített: a valódi e-naplókban a szerepkörök finomabbak (osztályfőnök, igazgatóság,
    több gyermek, tantárgyanként több tanár), és a módosításokat a rendszer naplózza.
  - Kapcsolódás: rendezés, szűrés, szám és szöveg táblázatban – 7–8. évfolyam 12. lecke; körlevél adatforrása,
    szűrése – 9–10. évfolyam 8. lecke; feltételes statisztika táblázatban (DARABTELI, ÁTLAGHA) – 9–10. évfolyam
    16. lecke; logikai kifejezés programban – 9–10. évfolyam 3. lecke.
-->
