# Hogyan lesz egy levélből háromszáz? – körlevél, adatforrás, mező, szűrés, feltétel
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 4. Szövegszerkesztés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/08-korlevel.md

  A „Tippelj!” lépésben (1.) a panel első bekezdése a kérdés; a második elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
  A levél sablonja a „sablon …” feliratokban van. A «…» közé írt szó a MEZŐ: a nevének pontosan egyeznie kell az
  adatforrás egyik fejlécével („fejléc …” feliratok) – az önellenőrzés jelzi, ha nem.
  A 300 diák adatát (név, osztály, összeg, befizetve) a lecke állítja elő az „Adatok” alatti névlistákból,
  osztálylétszámokból, arányokból és magból (kitalált példa): minden megnyitáskor ugyanazok. A levelek száma, a
  szűrés után maradt rekordok száma és a hibás levelek száma mind a lecke számolása.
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
- sematikus bélyeg: a te programodban másképp néz ki
- fejléc név: Név
- fejléc osztály: Osztály
- fejléc összeg: Összeg
- fejléc befizetve: Befizetve
- igen érték: igen
- nem érték: nem
- pénznem: Ft
- családnevek: Kovács; Nagy; Tóth; Szabó; Horváth; Varga; Kiss; Molnár; Németh; Farkas; Balogh; Papp; Takács; Juhász; Lakatos; Mészáros; Oláh; Simon; Rácz; Fekete
- keresztnevek: Anna; Bence; Dóra; Máté; Eszter; Levente; Fanni; Dániel; Hanna; Ádám; Zsófia; Gergő; Luca; Bálint; Réka; Márk; Lili; Zoltán; Nóra; Péter; Emma; Dominik; Boglárka; Balázs; Kitti; Tamás; Vivien; Botond; Laura; Kristóf
- osztályok: 9.a; 9.b; 9.c; 9.d; 9.e; 10.a; 10.b; 10.c; 10.d; 10.e
- alap szűrő: 9.b
- sablon megszólítás: Kedves «Név»!
- sablon 1: A «Osztály» osztály kirándulása május 22-én lesz.
- sablon 2: A részvételi díj: «Összeg».
- sablon zárás: Üdvözlettel: a szervezők
- feltétel: Befizetve = igen
- ha jel: HA
- különben jel: KÜLÖNBEN
- ha igaz szöveg: Köszönjük, a díjat már befizetted.
- különben szöveg: Kérjük, május 8-ig fizesd be.
- sablon felirat: sablon (törzsdokumentum)
- adatforrás felirat: adatforrás (táblázat)
- levelek felirat: # levél
- további rekordok felirat: … és még # rekord
- szűrő felirat: szűrő: Osztály = # · névsorban

## 1. Tippelj! Hány dokumentum?
Kirándulási értesítőt küldesz {diákok száma} diáknak. Mindegyikben a saját neve, osztálya és befizetendő összege áll. Hány dokumentumot kell megírnod?

==Egyet, és egy táblázatot.== A **körlevél** egy közös szövegből és egy adattáblából annyi levelet készít, ahány sor van a táblázatban.

### Feliratok
- tipp kérdés: # diák, mindegyik a saját nevével és összegével.
- tipp kérdés 2: Hány dokumentumot kell megírnod?
- sok tipp: #-at, mindenkinek külön
- osztály tipp: osztályonként egyet (#)
- egy tipp: egyet, és egy táblázatot
- egy levél felirat: egy kész levél
- kézzel felirat: # levél kézzel?
- egyesítés felirat: egyesítés

## 2. Két rész: sablon és adatforrás
A körlevél két részből áll. A **törzsdokumentum** – más néven **sablon** – a mindenkinek közös szöveg. Az **adatforrás** egy táblázat: ==az első sora a mezőnevek sora, minden további sora egy **rekord**==, vagyis egy diák adatai. Egy oszlop egy **mező**, például mindenki osztálya. Kattints egy cellára!

### Feliratok
- mezőnevek felirat: mezőnevek
- rekord felirat: rekord: # adatai
- mező felirat: mező: #
- közös felirat: mindenkinek ugyanaz
- kattints cella felirat: Kattints egy cellára!

## 3. A mező helyőrző, nem szöveg
A sablonban a színes «Név» nem szöveg, hanem **mező**: a helyére minden levélbe a rekord értéke kerül. Ha kézzel írsz be egy nevet, az minden levélben ugyanaz marad. ==A mező neve egyezzen az adatforrás egyik fejlécével== – innen tudja a program, melyik oszlopból vegye az értéket. Kattints egy mezőre!

### Feliratok
- beírt felirat: kézzel beírt név
- mezős felirat: mező
- példa rekord felirat: # levele
- kattints mező felirat: Kattints egy mezőre a sablonban!
- oszlop felirat: «#» mező ← # oszlop

## 4. Egyesítés: rekordonként egy levél
Az **egyesítés** rekordonként egy levelet készít: kiolvassa a sor értékeit, beírja őket a mezők helyére, és a kész levelet a többi mellé teszi. Az első hármat lassan látod, utána gyorsítva. ==Ahány rekord, annyi levél.== Lapozz a rekordok között: ez az előnézet.

### Feliratok
- rekord csúszka: előnézet: rekord
- előző gomb: előző rekord
- következő gomb: következő rekord
- előnézet felirat: előnézet: # / #
- gyorsítva felirat: gyorsítva

## 5. Szűrés és rendezés
A kirándulásról osztályonként külön értesítő megy. A **szűrés** csak a feltételnek megfelelő rekordokat hagyja meg, a **rendezés** névsorba teszi őket. ==Az egyesítés csak a látható rekordokból készít levelet, ebben a sorrendben.== Válassz osztályt a csúszkával!

> megjegyzés: Rendezést és szűrést táblázatban a 7–8. évfolyam 12. leckéje mutat.

### Feliratok
- osztály csúszka: szűrő: osztály
- mind felirat: minden osztály
- szűrés előtt felirat: szűrés előtt
- szűrés után felirat: szűrés és rendezés után
- rekordból felirat: # rekord → # levél

## 6. Feltételes szöveg
Nem mindenki kapja ugyanazt a mondatot. A **feltétel** a rekord egy mezőjét vizsgálja: ha a Befizetve értéke „igen”, a köszönő mondat kerül a levélbe, különben a fizetési kérés. ==Egy sablon, két változat – a táblázat adata dönt.== Kattints a kiemelt sorok Befizetve cellájára!

### Feliratok
- igaz ág felirat: ha igen
- hamis ág felirat: különben
- befizetve kattints felirat: Kattints egy kiemelt Befizetve cellára!

## 7. Tévhit: „majd a levelekben javítom”
„Ha a táblázat hibás, majd kijavítom a leveleket.” Nézd meg: az üres név, a név végén maradt szóköz és a szövegként beírt összeg mind a levélben köt ki. ==A levélben javított hiba a következő egyesítéskor visszajön.== A hiba helye a táblázat. Kattints a piros cellákra!

### Feliratok
- szöveges összeg: # Ft
- üres név felirat: üres név
- szóköz felirat: szóköz a név végén
- szöveg felirat: szöveg, nem szám
- kézi javítás felirat: kézzel javítva a levélben
- újraegyesítés felirat: újraegyesítés (emlékeztető)
- visszajött felirat: a hiba visszajött
- hibás levelek felirat: # hibás levél a # közül
- mind jó levél felirat: mind a # levél jó
- piros cella felirat: Kattints a piros cellákra!
- tévhit kérdés 7: Elég a leveleket javítani?
- tévhit válasz 7: Nem: a táblázatot kell javítani

## 8. Személyes adat az e-mailben
E-mailben a körlevél **külön leveleket** küld: mindegyikben egy címzett, a saját adataival. Ha egyetlen levelet küldesz az egész osztálynak, ==mindenki látja mindenki e-mail-címét.== Az e-mail-cím személyes adat: ilyen kiadása adatvédelmi hiba. Lapozz a címzettek között!

### Feliratok
- e-mail tartomány: pelda.example
- feladó sor: Feladó: szervezok@pelda.example
- címzett sor: Címzett: #
- levél tárgy: Kirándulás: értesítő
- közös megszólítás: Kedves Diákok!
- közös szöveg: A kirándulás május 22-én lesz.
- egy levél felirat 8: egy levél, # címzett
- külön levelek felirat: körlevél: # külön levél
- mindenki látja felirat: mindenki látja mindenki címét
- csak a sajátját felirat: mindenki csak a saját címét látja
- címzett csúszka: címzett
- további címek felirat: … és még # cím

## 9. Összefoglaló: egy sablon, egy tábla
Egy **sablon** és egy **adatforrás** annyi levelet ad, ahány rekordot kiválasztasz. A négy szabály a képen: a mező neve a fejléc neve; szűrés és rendezés az egyesítés előtt; feltétel a változó mondathoz; tiszta adat a táblázatban. ==Javítani mindig a forrást kell.==

> megjegyzés: Készítsetek meghívót egy kitalált vendéglistához!

### Feliratok
- szabály 1: mező = a fejléc neve
- szabály 2: előbb szűrés és rendezés
- szabály 3: változó mondat: feltétel
- szabály 4: hiba? a táblát javítsd
- összefoglaló cím: 1 sablon + 1 táblázat = minden levél

### Adatok
<!-- forrás (az alábbiakra): kitalált példa – egy kitalált iskola 9–10. évfolyamának tíz osztálya; a létszámok összege
     a diákok száma (az önellenőrzés jelzi, ha nem); a nevek a „családnevek” és „keresztnevek” listából, rögzített
     maggal sorsolt párok (minden név egyszer); a díjak és az arányok kitaláltak; a hibás rekordok a 9.b névsorának
     sorszámai (1-től), sorban: üres név, szóköz a név végén, szövegként beírt összeg. -->
- diákok száma: 300
- osztálylétszámok: 31; 28; 30; 32; 29; 30; 31; 29; 30; 30
- teljes díj: 12 000 Ft
- kedvezményes díj: 9000 Ft
- kedvezményesek aránya: 20 %
- befizetők aránya: 60 %
- mag: 2026
- hibás rekordok: 2; 5; 9

<!--
  Tanári megjegyzések és források:
  - Minden név, osztály, összeg, e-mail-cím és dátum kitalált példa (a „kitalált adatok” bélyeg jelzi). A nevek a
    leggyakoribb magyar család- és keresztnevekből sorsolt párok, valós személyre nem utalnak; az e-mail-címek a
    foglalt, „.example” végű tartományban vannak (RFC 2606), ilyen cím nem létezik.
  - A szövegszerkesztő oldala és a táblázat SEMATIKUS: nem egy valódi program képernyője. A körlevél-varázsló
    lépéseit, a menüket és a mezőbeszúrás módját a tanár a saját programjában mutassa meg; a lecke a FOGALMAT
    mutatja (törzsdokumentum, adatforrás, mező, rekord, egyesítés, szűrés, rendezés, feltétel). A «…» jelölés a
    valódi programokban is gyakori (pl. «Név»), de a megjelenés programonként eltér.
  - A „feltételes mező” a valódi programokban többféleképpen működik (szabály, HA-mező, feltételes blokk); a lecke
    az elvet mutatja: egy mező értéke dönti el, melyik mondat kerül a levélbe.
  - MODELL: a rendezés a magyar ábécé szerint történik (a böngésző magyar rendezési szabálya; Cs, Sz stb. külön
    betű); a valódi programok rendezése a nyelvi beállítástól függ.
  - A 7. lépés hibái közül a szöveges összeg a valódi programokban sokféleképpen jelenhet meg; a lényeg: a
    szövegként tárolt szám nem formázódik egységesen, és nem lehet vele számolni (lásd a 15. lecke, érték és
    formátum). A levélben kézzel javított hiba a következő egyesítéskor visszajön, mert az egyesítés mindig az
    adatforrásból dolgozik.
  - Személyes adat: a lecke nem ad jogi tanácsot. Ha mégis egy levelet kell sok címzettnek küldeni, a címeket a
    „titkos másolat” mezőbe szokás tenni – de a személyre szóló adat (név, összeg) csak körlevéllel kerül a
    levélbe. Valódi diákadatokkal (név, cím, befizetés) órán ne dolgozzatok: kitalált adat ajánlott.
  - Kapcsolódás: formázás, stílus az 5–6. évfolyam 10. leckéjében; rendezés és szűrés táblázatban a 7–8. évfolyam
    12. leckéjében; érték és formátum a 15. leckében; hosszú dokumentum, mező, tartalomjegyzék a 9. leckében.
-->
