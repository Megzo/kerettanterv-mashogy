# Mennyit fizetsz vissza egy tízmilliós hitelért? – kamatos kamat, gyűjtőjáradék, törlesztés
tantárgy: Matematika · évfolyam: 11–12. · témakör: 6. Sorozatok

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/07-kamat-hitel.md
  Feliratban a # jel helyére a lecke számot ír (pl. „# év” → „10 év”).
  Minden hitel, betét, kamatláb KITALÁLT példa (valódi bank, termék nincs). Az eredményeket (részlet,
  visszafizetett összeg, gyűjtőjáradék, duplázódási idő …) a lecke maga is kiszámolja, és piros sávval jelez,
  ha az itt írt érték nem egyezik. A bemenő adatot (hitelösszeg, futamidő, kamatláb, befizetés) átírhatod:
  ilyenkor az eredményeket is át kell írni – a piros sáv megmondja, mi a helyes érték.
  A vásznon kódban rögzített: a tengelyszámok, az oszlop- és sorjelek (A, B, … 1, 2, …), a képletek betűi.
  Kapcsolódó leckék: matek 7–8/05 (százalék, százalékpont, két bankszámla), földrajz 9–10/14 (infláció,
  jegybank, reálkamat), matek 11–12/06 (a mértani sorozat összegképletének bizonyítása).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: számolás
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált adat
- modell bélyeg: modell
- levezetés felirat: levezetés
- tőkerész felirat: tőkerész
- kamatrész felirat: kamatrész
- millió Ft tengely: millió Ft
- év tengely: év
- hónap tengely: hónap
- év sablon: # év
- Ft sablon: # Ft
- kamatláb csúszka: évi kamatláb
- százalék sablon: # %

### Adatok
<!-- forrás (az alábbiakra): kitalált példa (a terv 07-es briefje), a lecke saját számolása -->
- hitelösszeg: 10 000 000 Ft
- futamidő: 20 év
- hitel kamatlába: 6 %

## 1. Mennyit fizetsz vissza?
Felveszel {hitelösszeg} hitelt {futamidő}re, évi {hitel kamatlába} kamattal. Minden hónapban ugyanannyit fizetsz vissza: ez a **törlesztőrészlet**. Tippelj: összesen mennyi lesz?

A válasz: ==összesen ≈ {visszafizetett összeg}==, ebből kamat ≈ {teljes kamat}. Nem `10 · 1,06 = 10,6` millió: a kamatot minden hónapban a még meglévő tartozás után számolják.

### Feliratok
- tipp kérdés: # hitel, # futamidőre, évi # kamattal.
- tipp kérdés 2: Összesen mennyit fizetsz vissza?
- tipp a: 10,6 millió Ft
- tipp b: kb. 12 millió Ft
- tipp c: kb. 17 millió Ft
- tipp d: kb. 22 millió Ft
- felvett felirat: felvett hitel
- visszafizetett felirat: visszafizetsz: # havi részlet
- ebből kamat sablon: ebből kamat: ≈ #

### Adatok
<!-- forrás (az alábbiakra): kitalált példa, a lecke saját számolása -->
- visszafizetett összeg: 17 194 345 Ft
- teljes kamat: 7 194 345 Ft

## 2. Egyszerű és kamatos kamat
Betetsz {betét} **tőké**t (a kamatozó pénzt). A **kamatláb** megmondja, egy év alatt a tőke hány százaléka a **kamat**: itt {betéti kamatláb}.

**Egyszerű kamat**nál minden évben ugyanannyi jár: számtani sorozat. **Kamatos kamat**nál a kamat is kamatozik: évente q-szoros lesz (`q = 1 + p/100`) – mértani sorozat. {betéti idő} után: {egyszerű kamattal} ↔ ==≈ {kamatos kamattal}==.

### Feliratok
- cím 2: Egyszerű vagy kamatos kamat?
- egyszerű cím: egyszerű kamat
- kamatos cím: kamatos kamat
- számtani felirat: számtani sorozat
- mértani felirat: mértani sorozat
- számtani alak: a_n = a_0 + n · d
- mértani alak: b_n = b_0 · q^n
- évente plusz sablon: évente + #
- évente szor sablon: évente × #
- n év után sablon: # év után: #
- különbség sablon: különbség: #
- évek csúszka: évek száma (n)

### Adatok
<!-- forrás (az alábbiakra): kitalált példa, a lecke saját számolása -->
- betét: 1 000 000 Ft
- betéti kamatláb: 5 %
- betéti idő: 10 év
- egyszerű kamattal: 1 500 000 Ft
- kamatos kamattal: 1 628 895 Ft

## 3. Mikor duplázódik a pénz?
Hány év alatt lesz {betéti kamatláb} kamatos kamattal a pénz kétszerese? Az ismeretlen a kitevőben van: `1,05^n = 2`. Vedd mindkét oldal 10-es alapú **logaritmus**át, és használd: `lg(a^n) = n · lg a`. Így ==`n = lg 2 : lg 1,05 ~=` {duplázódási idő}==. Évente írják jóvá, ezért a {első kétszeres év}. év végén lesz először kétszeres.

> megjegyzés: Fejben: „72-es szabály”, `72 : 5 = 14,4` év – jó közelítés kis kamatlábra.

### Feliratok
- cím 3: Mikor lesz kétszer annyi?
- szorzó tengely: hányszoros
- kétszeres felirat: kétszeres
- egyenlet 1: #^n = 2
- egyenlet 2: lg(#^n) = lg 2
- egyenlet 3: n · lg # = lg 2
- egyenlet 4: n = [[lg 2/lg #]] ≈ [[#/#]]
- egyenlet 5: n ≈ #
- első év sablon: #. év végén már több
- kamatláb 3 csúszka: kamatláb (p)

### Adatok
<!-- forrás (az alábbiakra): a lecke saját számolása -->
- duplázódási idő: 14,21 év
- első kétszeres év: 15

## 4. Gyűjtőjáradék: rendszeres befizetés
**Gyűjtőjáradék**: rendszeresen ugyanannyit fizetsz be, és minden befizetés kamatozik. Év elején {éves befizetés}, {befizetési évek} át, {betéti kamatláb}. Az első befizetés {befizetési évek}ig kamatozik, az utolsó egyig: `a · q^n, …, a · q` – mértani sorozat. Összegképletével: ==S ≈ {gyűjtőjáradék}==, pedig csak {befizetett összeg} volt a befizetés.

### Feliratok
- cím 4: Gyűjtőjáradék
- ezer Ft tengely: ezer Ft
- befizetés éve tengely: a befizetés éve
- befizetve sablon: befizetve: #
- számlán sablon: a számlán: ≈ #
- kamat sablon: ebből kamat: ≈ #
- sor 4a: S = a · q^n + a · q^(n − 1) + … + a · q
- sor 4b: S = a · q · [[q^n − 1/q − 1]]
- sor 4 szöveg: mértani sorozat: első tag a · q, hányados q, n tag
- befizetés felirat: befizetés
- kamata felirat: kamata
- évek 4 csúszka: befizetések száma (n)

### Adatok
<!-- forrás (az alábbiakra): kitalált példa, a lecke saját számolása -->
- éves befizetés: 120 000 Ft
- befizetési évek: 10 év
- gyűjtőjáradék: 1 584 814 Ft
- befizetett összeg: 1 200 000 Ft

## 5. A hitel: fordított gyűjtőjáradék
A bank pénze havonta kamatozik – a **havi kamatláb** itt évi {hitel kamatlába} : 12 = {havi kamatláb} (a bankok számítása ettől eltérhet). A részleteid is kamatoznak, mint egy gyűjtőjáradék. ==A futamidő végén a kettő egyenlő==, közben a különbségük a tartozás. Ebből a részlet:

képlet: A = P · r · q^n / (q^n − 1)

`n = 240` hónap, `q = 1,005` → `A ~=` {havi részlet}.

### Feliratok
- cím 5: A hitel: fordított gyűjtőjáradék
- bank görbe: a bank pénze, ha kamatozna
- részlet görbe: a részleteid, kamatozva
- tartozás felirat: tartozás
- egyenlők felirat: egyenlők: a hitel kifizetve
- még tartozol sablon: a végén még tartozol: #
- kifizetve sablon: már a(z) #. hónapban kifizetve
- részlet 5 csúszka: havi részlet (A)
- sor 5a: P · q^n = A · [[q^n − 1/q − 1]]
- sor 5b: q − 1 = r  ⇒  A = [[P · r · q^n/q^n − 1]]
- behelyettesítés sablon: P = #,  r = #,  n = #  →  A ≈ #

### Adatok
<!-- forrás (az alábbiakra): kitalált példa, a lecke saját számolása -->
- havi kamatláb: 0,5 %
- hónapok száma: 240
- havi részlet: 71 643 Ft

## 6. Hová megy a részlet?
A **törlesztési táblázat** soraiban: kamat = tartozás · havi kamatláb, tőkerész = részlet − kamat. Az 1. hónapban a részletből {első kamat} kamat, és csak {első tőkerész} csökkenti a tartozást. Tévhit, hogy minden részlet ugyanannyit törleszt: ==félidőben még {félidős tartozás} a tartozás==. Húzd a hónapot!

### Feliratok
- cím 6: Hová megy a részlet?
- fej hónap: hónap
- fej előtte: tartozás előtte
- fej kamat: kamat
- fej tőkerész: tőkerész
- fej utána: tartozás utána
- param évi: évi kamatláb
- param havi: havi kamatláb
- param hitel: hitelösszeg
- param hónapok: hónapok
- param részlet: havi részlet
- havi bontás felirat: minden oszlop egy havi részlet
- félidő felirat: félidő: # még hátra
- hónap csúszka: hónap

### Adatok
<!-- forrás (az alábbiakra): kitalált példa, a lecke saját számolása -->
- első kamat: 50 000 Ft
- első tőkerész: 21 643 Ft
- félidős tartozás: 6 453 142 Ft

## 7. Kockázat: ha nő a kamat
**Változó kamat**nál a kamatláb a futamidő alatt módosulhat – itt a „kockázat” csak ez, a kamatkockázat. {alacsony kamatláb}-on a részlet {részlet alacsony kamaton}, {magas kamatláb}-on {részlet magas kamaton}. Vigyázz: 1 **százalékpont** emelés (6 → 7 %) nem 1 %-kal, hanem ==≈ {részletnövekedés}-kal növeli a részletet==.

> megjegyzés: Viszonyításként: a jegybanki alapkamat {alapkamat kezdete} óta {jegybanki alapkamat}.

### Feliratok
- cím 7: Mi lesz, ha nő a kamat?
- hegy cím: a tartozás hegye
- alap görbe: 6 %-on
- részlet sablon: havi részlet: #
- összesen sablon: összesen: #
- kamat 7 sablon: ebből kamat: #
- változás sablon: # százalékpont → részlet #
- összevetés cím: ugyanez a hitel más kamatlábbal
- sor sablon: # / hó · összesen #
- hitelösszeg csúszka: hitelösszeg
- millió sablon: # millió Ft

### Adatok
<!-- forrás (az alábbiakra): kitalált példa, a lecke saját számolása -->
- alacsony kamatláb: 4 %
- magas kamatláb: 8 %
- részlet alacsony kamaton: 60 598 Ft
- részlet magas kamaton: 83 644 Ft
- összesen alacsony kamaton: 14 543 528 Ft
- összesen magas kamaton: 20 074 562 Ft
- részletnövekedés: 8,2 %
- jegybanki alapkamat: 5,50 % (2026, frissítendő)
<!-- forrás: MNB, A jegybanki alapkamat alakulása, https://www.mnb.hu/Jegybanki_alapkamat_alakulasa, lekérdezve: 2026-12-16 (a lap szerint az érvényes alapkamat 5,50 %, 2026. augusztus 26. óta) -->
- alapkamat kezdete: 2026. augusztus 26.
<!-- forrás: MNB, https://www.mnb.hu/Jegybanki_alapkamat_alakulasa, lekérdezve: 2026-12-16 -->

## 8. Tévhit: a hosszabb futamidő olcsóbb?
„Hosszabb futamidő = olcsóbb, hiszen kisebb a részlet.” ==Kisebb a részlet, de többet fizetsz vissza==, mert a tartozás tovább kamatozik. {rövid futamidő} alatt a részlet {részlet rövid futamidőre}, összesen {összesen rövid futamidőre}; {futamidő} alatt összesen {visszafizetett összeg}. A **THM** (teljes hiteldíj mutató) a kamat mellett a díjakat is tartalmazza.

### Feliratok
- tévhit 8: Hosszabb futamidő = olcsóbb hitel?
- válasz 8: Kisebb a részlet, de több az összeg.
- futamidő tengely: futamidő (év)
- ezer Ft havonta tengely: havi részlet (ezer Ft)
- millió összesen tengely: összesen (millió Ft)
- futamidő csúszka: futamidő
- adott futamidő sablon: # alatt: havi #, összesen #, ebből kamat #

### Adatok
<!-- forrás (az alábbiakra): kitalált példa, a lecke saját számolása -->
- rövid futamidő: 10 év
- részlet rövid futamidőre: 111 021 Ft
- összesen rövid futamidőre: 13 322 460 Ft

## 9. Összefoglalás: négy sorozat
- egyszerű kamat: számtani sorozat;
- kamatos kamat: mértani sorozat;
- gyűjtőjáradék: mértani sorozat **összege**;
- törlesztés: a hitel kamatozó értéke = a részletek kamatozó összege.

==Mindegyik mögött ugyanaz a `q^n` áll.== Kisebb kamatláb és rövidebb futamidő: kevesebb kamat.

> megjegyzés: Lásd még: matek 7–8\/05, földrajz 9–10\/14, matek 11–12\/06.

### Feliratok
- cím 9: Négy sorozat – egy ábrán
- össz 1 cím: egyszerű kamat
- össz 2 cím: kamatos kamat
- össz 3 cím: gyűjtőjáradék
- össz 4 cím: törlesztés
- össz 1 sor: számtani sorozat
- össz 2 sor: mértani sorozat
- össz 3 sor: mértani sorozat összege
- össz 4 sor: a tartozás fogy
- össz 1 alak: a_n = a_0 + n · d
- össz 2 alak: b_n = b_0 · q^n
- össz 3 alak: S = a · q · [[q^n − 1/q − 1]]
- össz 4 alak: A = [[P · r · q^n/q^n − 1]]

<!-- Matematikai ellenőrzés (2026-12-16, python3 -I és a lecke L.checks()-e): 1 000 000 · 1,05^10 ≈ 1 628 894,63 →
     1 628 895 Ft; egyszerű kamattal 1 000 000 · (1 + 10 · 0,05) = 1 500 000 Ft. lg 2 / lg 1,05 = 0,30103 / 0,021189
     ≈ 14,2067 → 14,21 év; 1,05^14 ≈ 1,9799 < 2 < 1,05^15 ≈ 2,0789 → a 15. év végén. Gyűjtőjáradék év eleji befizetéssel:
     120 000 · 1,05 · (1,05^10 − 1) / 0,05 ≈ 1 584 814,46 (év végi befizetéssel 1 509 347,10 – a lecke az év elejit
     használja). Hitel: r = 0,06 / 12 = 0,005, n = 240, q^n = 1,005^240 ≈ 3,310204; A = 10^7 · 0,005 · q^n / (q^n − 1)
     ≈ 71 643,11 Ft; A · n ≈ 17 194 345,40 Ft (a kerekítetlen részlettel); kamat ≈ 7 194 345 Ft. 1. hónap: kamat 50 000,
     tőkerész 21 643,11; 120. hónap után a tartozás ≈ 6 453 141,95 Ft; 240. hónap: kamat ≈ 356,43, tőkerész ≈ 71 286,67,
     a végén a tartozás ≈ 0 (a táblázatban is). 4 %: 60 598,03 / 14 543 527,90; 8 %: 83 644,01 / 20 074 561,66; 7 %:
     77 529,89 → +8,22 % a 6 %-oshoz képest; 10 év 6 %-on: 111 020,50 / 13 322 460,23; 30 év: 59 955,05 / 21 583 818,91.
     A terv briefjének számai mind egyeztek. -->
<!-- kitalált példa -->
<!-- Tanári megjegyzések: A havi kamatláb itt az évi kamatláb tizenketted része (nominális kamat); a bankok THM-je és
     tényleges kamatszámítása ettől eltérhet (díjak, napszám-konvenció) – a panel ezt kimondja. A törlesztőrészletet a
     lecke kerekítetlenül számolja (a valóságban egész forintra kerekítik, és az utolsó részlet kiegyenlít). Az összegképletet
     a lecke nem bizonyítja újra, a 06-os leckére hivatkozik; a 4. és 5. lépés képlete levezetés belőle. A „kockázat” itt
     csak a kamatkockázat (a jövedelem, az árfolyam, a díjak kockázata nem). A jegybanki alapkamat gyorsan avul
     („frissítendő”). Nincs benne valódi bank, termék, befektetési vagy hitelezési tanács. A brief „(ellenőrizendő)”
     alapkamat-adata: a terv csak a 2026. februári 6,25 %-ot találta, az MNB lapja szerint 2026. augusztus 26. óta 5,50 % –
     ez került a leckébe. -->
<!-- Szakmai ellenőrzés: pénzügyi oktatásban jártas tanár vagy közgazdász, dátum: –, ajánlás verziója: – (még nincs
     lektorálva: az annuitásképlet és a havi kamat egyszerűsítésének megfogalmazása, a THM egymondatos leírása, a
     „kockázat” szóhasználata, a kitalált hitel valószerűsége) -->
