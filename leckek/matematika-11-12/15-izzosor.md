# Miért sötét az egész izzósor, ha csak egy izzó rossz? – független események, szorzat, összeg, komplementer
tantárgy: Matematika · évfolyam: 11–12. · témakör: 11. Valószínűség-számítás

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/15-izzosor.md
  Feliratban a # jel helyére a lecke számot ír (pl. „# sorból # világít” → „20 sorból 12 világít”).
  A kísérletek (izzósorok, véletlen pontok, kockadobások) a gépen „történnek”: rögzített kezdőértékből (seed)
  számolt álvéletlen sorozat, ezért minden megnyitáskor ugyanaz jön ki.
  Az eredményeket (0,605; 0,395; 0,9999; 0,5177; 9,17 % …) a lecke a bemenő adatokból maga is kiszámolja, és piros
  sávval jelez, ha az itt írt érték nem egyezik. A panelszövegben `…` között álló számok (pl. 0,99^50) a
  képlet részei: ha a bemenő adatot átírod, ezeket is igazítsd.
  A vásznon kódban rögzített: a tengelyszámok, a képletek számai és jelei (P, A, B, Ā, ·, +, −).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kísérlet
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell: soros kapcsolás
- kitalált bélyeg: kitalált adat
- mérés bélyeg: mérés (szimuláció)
- jó: jó
- rossz: rossz
- sorok sablon: # sorból # világított
- izzók csúszka: izzók száma
- jóság csúszka: egy izzó jó (%)
- plusz 100 sor: +100 sor
- plusz 1000 sor: +1000 sor
- izzók tengely: izzók száma
- esély tengely: valószínűség
- A def: A: az 1. izzó jó
- B def: B: a 2. izzó jó
- első izzó: 1. izzó
- második izzó: 2. izzó

## 1. Tippelj! Ötven izzó egy sorban
Egy izzósor ötven **sorba kötött** izzóból áll: ha egy is rossz, az egész sor sötét. Minden izzó a többitől függetlenül {izzó jósága} eséllyel jó. Mekkora eséllyel világít a sor?

==Csak kb. 60 % eséllyel!== Számoljuk ki!

> megjegyzés: Modell: sok mai füzér izzói söntöltek vagy párhuzamos ágon vannak – ott egy kiégett izzó nem oltja ki a sort.

### Feliratok
- tipp kérdés: Ötven izzó sorba kötve, mindegyik # %-ban jó.
- tipp kérdés 2: Mekkora eséllyel világít a sor?
- tipp 99: # %
- tipp 60: kb. 60 %
- tipp 50: kb. 50 %

### Adatok
- izzók száma: 50
- izzó jósága: 99 %
<!-- kitalált példa: az 50 izzó és a 99 % a brief választása, valódi termékre nem utal. -->

## 2. Két izzó: elemi események
Két izzónál négy **elemi esemény** van. Legyen A: „az 1. izzó jó”, B: „a 2. jó”. Az **események szorzata** (`A · B`): A és B is bekövetkezik – ==csak ekkor világít a sor==. Az **összegük** (`A + B`): legalább az egyik. A **komplementer** (`Ā`): A nem következik be. **Egymást kizáró** események nem következhetnek be egyszerre.

### Feliratok
- cím 2: Két izzó: mi történhet?
- elemi jj: jó – jó
- elemi rj: rossz – jó
- elemi jr: jó – rossz
- elemi rr: rossz – rossz
- gomb szorzat: A · B
- gomb összeg: A + B
- gomb komplementer: Ā
- gomb kizáró: kizáró pár
- szorzat név: szorzat: A és B is
- összeg név: összeg: legalább az egyik
- komplementer név: komplementer: A nem
- kizáró név: kizáró: A · B és „mindkettő rossz”
- elemei felirat: elemi eseményei:
- világít felirat: világít
- közös nincs: nincs közös elemi eseményük
- omega felirat: Ω: a 4 elemi esemény

## 3. Geometriai modell: az egységnégyzet
Véletlen pont az egységnégyzetben: **geometriai valószínűség**, az esély a terület. A pont vízszintes helye dönti el A-t, a függőleges B-t; az `A · B` téglalap területe `P(A) · P(B)`. A **független** események definíciója: ==`P(A · B) = P(A) · P(B)`==.

### Feliratok
- cím 3: Az esély mint terület
- A csúszka: P(A)
- B csúszka: P(B)
- plusz 100 pont: +100 pont
- plusz 1000 pont: +1000 pont
- független cím: független események
- definíció felirat: ez a definíció
- pontok sablon: # pontból # esett az A · B-be
- relatív felirat: relatív gyakoriság:
- terület felirat: az A · B téglalap területe:
- húzd felirat: húzd a vonalakat

### Adatok
- A esélye: 0,8
- B esélye: 0,7
<!-- kitalált példa: a négyzet kezdő felosztása; a két érték a csúszkán 0,05 és 0,95 között állítható. -->

## 4. Ötven izzó: szorzási szabály
Ha az izzók függetlenek, a szorzási szabály ötvenszer alkalmazható: `0,99^50 ~=` {sor esélye}. ==A sor csak kb. 60 %-ban világít.== A gép sok sort kipróbál: a **relatív gyakoriság** a számolt érték körül ingadozik. Állítsd a csúszkákat!

### Feliratok
- cím 4: Hány sor világít?
- számolt felirat: számolva
- mért felirat: mérve
- utolsó sorok: az utolsó 20 sor

### Adatok
- sor esélye: 0,605
<!-- 0,99^50 = 0,605006… (Python, 2026-12-16); a lecke kiszámolja és összeveti (3 tizedesre kerekítve). -->

## 5. Tévhit: 50 · 1 % = 50 %?
„Ötven izzó, mindegyik 1 %-ban rossz, tehát {tévhit összeg} eséllyel rossz a sor.” ==Hamis: összeadni csak egymást kizáró eseményeket szabad.== A négyzeten az átfedő sarok kétszer számolódna. Helyesen a komplementerrel: „legalább egy rossz” = nem „mind jó”, így `1 − 0,99^50 ~=` {legalább egy rossz}.

### Feliratok
- cím 5: Összeadhatók a kockázatok?
- első rossz: 1. rossz
- második rossz: 2. rossz
- kétszer felirat: kétszer számolva
- tévhit felirat: tévhit: összeadás
- valóban felirat: valójában: 1 − P(mind jó)
- lehetetlen felirat: 100 % fölött – lehetetlen!
- összeg rossz: összeadva:
- valódi rossz: valójában:

### Adatok
- tévhit összeg: 50 %
- legalább egy rossz: 0,395
<!-- 50 · 1 % = 50 % (a tévhit); 1 − 0,99^50 = 0,394994; 1 − 0,99^100 = 0,633968 (Python, 2026-12-16). A négyzet
     példája: P(1. rossz) + P(2. rossz) = 0,2 + 0,3 = 0,5, de P(legalább egy rossz) = 1 − 0,8 · 0,7 = 0,44. -->

## 6. Tartalék izzó – és a közös ok
Két párhuzamosan kötött izzó csak akkor sötét, ha mindkettő rossz: `1 − 0,01^2 =` {párhuzamos esély}. De ez a függetlenségre épül! Egy közös biztosíték, amely {közös hiba} eséllyel kiold, egyszerre oltja ki mindkettőt: ==a „mindkettő sötét” esélye így sokszorosa a szorzatnak.==

> megjegyzés: Független ≠ kizáró. Ha A és B kizáró, `P(A · B) = 0`, nem `P(A) · P(B)`.

### Feliratok
- cím 6: Két izzó a sötétség ellen
- soros felirat: sorba kötve
- párhuzamos felirat: párhuzamosan
- biztosíték felirat: párhuzamosan, közös biztosítékkal
- biztosíték: biztosíték
- közös csúszka: a biztosíték kiold (%)
- este sablon: 10 000 estéből sötét: #
- független számolás: ha független volna
- közös számolás: közös biztosítékkal

### Adatok
- párhuzamos esély: 0,9999
- közös hiba: 1 %
<!-- kitalált példa. Párhuzamos: P(sötét) = 0,01 · 0,01 = 0,0001 → P(világít) = 0,9999. Közös biztosítékkal (s = 1 %,
     a biztosíték az izzóktól függetlenül old ki): P(sötét) = s + (1 − s) · 0,01² = 0,010099 → P(világít) ≈ 0,9899;
     10 000 estéből átlagosan 1, illetve kb. 101 sötét. A lecke kiszámolja. -->

## 7. Tippelj! De Méré lovag fogadása
Pascal 1654-es levele szerint de Méré lovag két fogadást vetett össze: legalább egy hatos 4 kockadobásból, illetve legalább egy dupla hatos 24 dobásból két kockával. Szerinte `4 : 6 = 24 : 36`, tehát egyformák.

==Az első: {egy hatos}, a második csak {dupla hatos}== – mindkettőt a komplementerrel számoljuk.

### Feliratok
- tipp kérdés 7: De Méré lovag két fogadása:
- tipp kérdés 7b: melyik nyer gyakrabban?
- tipp egy hatos: 4 dobás, egy hatos
- tipp dupla hatos: 24 dobás, dupla hatos
- tipp egyforma: egyformák
- fogadás 1: egy kocka, 4 dobás: van hatos?
- fogadás 2: két kocka, 24 dobás: van dupla hatos?
- nyert: nyert
- vesztett: vesztett
- lovag érve: a lovag érve:
- játszma sablon: # játszma
- plusz 1000 játszma: +1000 játszma
- tízezer játszma: 10 000 játszma
- játszma tengely: játszmák száma
- nyerési tengely: a nyerések relatív gyakorisága
- Pascal felirat: Pascal levele (#): #

### Adatok
- egy hatos dobások: 4
- dupla hatos dobások: 24
- egy hatos: 0,5177
- dupla hatos: 0,4914
- Pascal aránya: 671 : 625
<!-- forrás: B. Pascal levele P. Fermat-nak, 1654. július 29. (Œuvres de Fermat II, 1894, 288–314. o.; angol fordítás:
     R. J. Pulskamp, https://gtfp.cs.rhul.ac.uk/pulskamp/Pascal/Sources/pasfer.pdf, megnyitva 2026-12-16): „If one
     undertakes to make a six with one die, there is advantage to undertake it in 4, as 671 to 625. If one undertakes to
     make sonnez with two dice, there is a disadvantage to undertake it in 24. And nevertheless 24 is to 36 … as 4 to 6”.
     671 = 6^4 − 5^4, 625 = 5^4. 1 − (5/6)^4 = 671/1296 = 0,517747; 1 − (35/36)^24 = 0,491404 (Python, pontos törtekkel).
     A dupla hatos fogadás 25 dobástól kedvező (0,505532). -->
- levél éve: 1654

## 8. Két teszt egymás után: fagráf
Egy kitalált betegség {előfordulás} gyakoriságú; a teszt a betegeknél {érzékenység}, az egészségeseknél {álpozitív} eséllyel pozitív. Egy pozitív teszt után a beteg-esély csak {első után}. Egy második, független pozitív után ==már {második után}== – az ágak mentén szorzunk. A függetlenség **feltevés**: ha a két teszt ugyanattól téved, nem igaz.

> megjegyzés: Ez kitalált példa, nem orvosi tanács.

### Feliratok
- cím 8: Két pozitív teszt után
- beteg: beteg
- egészséges: egészséges
- első teszt: 1. teszt
- második teszt: 2. teszt
- előfordulás csúszka: előfordulás (%)
- egy pozitív után: egy pozitív után beteg: #
- két pozitív után: két pozitív után beteg: #
- beteg rész: beteg
- egészséges rész: egészséges
- modell tesztek: modell: független tesztek

### Adatok
- előfordulás: 1 %
- érzékenység: 90 %
- álpozitív: 9 %
- első után: 9,17 %
- második után: 50,25 %
<!-- kitalált példa (betegség, teszt és minden szám). Egy pozitív: 0,01 · 0,9 = 0,009; 0,99 · 0,09 = 0,0891;
     0,009 / 0,0981 = 0,091743 → 9,17 %. Két független pozitív: 0,01 · 0,81 = 0,0081; 0,99 · 0,0081 = 0,008019;
     0,0081 / 0,016119 = 0,502513 → 50,25 % (Python, 2026-12-16). A lecke a fa leveleiből számolja és összeveti. -->

## 9. Összefoglalás
- **Szorzat** (`A · B`): mindkettő; ha függetlenek, `P(A) · P(B)`.
- **Összeg** (`A + B`): legalább az egyik; `P(A) + P(B)` csak kizáró eseményekre.
- **Komplementer**: `P(Ā) = 1 − P(A)`.
- ==„Legalább egy”: `1 − P`(egyik sem).==
- A függetlenség feltevés – egy közös ok elrontja.

> megjegyzés: Rokon leckék: matek 9–10\/15 (geometriai valószínűség), biológia 9–10\/14 (egy teszt).

### Feliratok
- cím 9: Események az egységnégyzeten
- össz szorzat: szorzat
- össz szorzat sor: ha függetlenek
- össz kizáró: összeg
- össz kizáró sor: csak kizáró eseményekre
- össz komplementer: komplementer
- össz komplementer sor: a maradék terület
- össz legalább: legalább egy rossz
- össz legalább sor: # izzónál ≈ #

<!-- Matematikai ellenőrzés (Python 3, pontos törtekkel, 2026-12-16):
  - 0,99^50 = 0,6050061; 0,99^100 = 0,3660323; 1 − 0,99^50 = 0,3949939; 1 − 0,99^100 = 0,6339677.
  - Párhuzamos: 1 − 0,01² = 0,9999; közös biztosítékkal (s = 1 %): 1 − (0,01 + 0,99 · 0,0001) = 0,989901.
  - De Méré: 1 − (5/6)^4 = 671/1296 = 0,5177469; 1 − (35/36)^24 = 0,4914039; 25 dobásnál 0,5055315.
  - Teszt: 0,009/0,0981 = 0,0917431; 0,0081/0,016119 = 0,5025126.
  - Négyzet: 0,8 · 0,7 = 0,56; 0,2 + 0,3 = 0,5 ≠ 1 − 0,56 = 0,44.
  A lecke ugyanezeket a bemenő adatokból számolja (L.checks, MatText.check), és a szimulációk relatív gyakoriságát a
  kirajzolt kísérletekből számolja.
-->
<!-- kitalált példa: az izzósor, a jóság, a biztosíték, a betegség és a tesztek adatai kitaláltak. -->
<!-- Tanári megjegyzések:
  - Modell: az izzósor tisztán soros kapcsolású, az izzók egymástól függetlenül romlanak el. A valódi füzérek
    gyakran söntölt izzókkal vagy párhuzamos ágakkal készülnek (forrás: Wikipedia, „Christmas lights”,
    https://en.wikipedia.org/wiki/Christmas_lights, megnyitva 2026-12-16: „In the 1950s and 1960s, the series
    circuit connected light sets would go completely dark when a single bulb failed” … „mini-lights have come with
    shunts”). A panel ezt a 4. lépésben kimondja.
  - Jelölés: a kerettanterv szavaival események „összege” (A + B) és „szorzata” (A · B); egyes tankönyvek A ∪ B,
    A ∩ B jelölést is használnak. Komplementer: Ā (felülvonás); a vásznon a második esemény komplementerét szóval
    írjuk („2. rossz”), mert a B̄ jel a fontkészletben nem biztos.
  - A szorzási szabály a független események definíciója (a panel így mondja); a „legalább egy” képlete a
    komplementerből következik. A szimulációk „mérés” bélyeget kapnak.
  - A 8. lépés feltételes valószínűséget számol, a kifejezést nem vezeti be (a 4 évfolyamos kerettantervben a
    fagráfos esélyelemzés javasolt tevékenység). A teszt kitalált, valódi szűrést nem minősít.
  - De Méré: a történetet Pascal 1654. július 29-i levele mondja el (forrás a 7. lépés adatainál). A „Pascal–Fermat
    levelezés mint a valószínűség-számítás kezdete” közkeletű megfogalmazását a lecke nem használja.
-->
<!-- Szakmai ellenőrzés: orvos vagy epidemiológus (8. lépés), dátum: –, ajánlás verziója: – (még nincs lektorálva:
     a második teszt függetlenségi feltevése, a kitalált példa ne keltsen félelmet egy valódi szűréstől, a
     megfogalmazás ne legyen orvosi tanács) -->
