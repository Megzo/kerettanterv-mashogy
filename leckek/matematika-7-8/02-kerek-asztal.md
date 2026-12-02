# Hányféleképpen ülhettek le a kerek asztalhoz? – összeszámlálás, gráfok, „minden” és „van olyan”
tantárgy: Matematika · évfolyam: 7–8. · témakör: 2. Matematikai logika, kombinatorika, gráfok

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/02-kerek-asztal.md
  Feliratban a # jel helyére a lecke számot vagy nevet ír (pl. „# ültetés” → „6 ültetés”).
  Az eredményeket (sorrendek, ültetések, golyósorrendek, utak száma) a lecke maga számolja, és piros
  sávval jelez, ha a .md-ben írt érték nem egyezik a számolásával.
  A neveket („név 1” … „név 6”) átírhatod; ekkor a panelszövegben és a „kezdő ismeretségek” sorban is
  írd át őket (a lecke piros sávval jelez, ha egy ismeretségben ismeretlen név áll). A kör jele a név
  kezdőbetűje (Cs, Gy, Sz… kettős betűvel).
-->

## Közös

### Feliratok
- tippelj: Tippelj előbb!
- név 1: Anna
- név 2: Bence
- név 3: Cili
- név 4: Dani
- név 5: Emma
- név 6: Feri
- igaz: igaz
- hamis: hamis
- tévhit: tévhit
- kupac sablon: ×#

## 1. Négy barát, egy kerek asztal
Négy barát – Anna, Bence, Cili és Dani – leül egy kerek asztalhoz. Két ültetés **ugyanaz**, ha mindenkinek ugyanaz a bal és a jobb szomszédja. ==Tippelj előbb!== Hányféleképpen ülhetnek le?

> megjegyzés: Szavazzatok, mielőtt bárki megnyomja a gombot! A választ a 3. lépés adja meg.

### Feliratok
- kérdés 1: Hányféleképpen ülhetnek le?
- bal szomszéd: bal szomszédja
- jobb szomszéd: jobb szomszédja
- tipp gomb: # ültetés
- a tipped: a te tipped: # ültetés
- kiderül: A 3. lépésben kiderül!

### Adatok
- barátok száma: 4

## 2. Ha egy padon ülnek
Előbb üljenek **egy sorban**, egy padon! Az 1. helyre 4 ember ülhet. Ha Anna ül ott, a következő helyekre 3, 2, végül 1 ember marad: az **ágrajz** 6 ága. Bárki ül elöl, 6 sorrend jut. ==`4 * 3 * 2 * 1` = {sorrendek sorban} sorrend.==

> megjegyzés: A táblázat egy oszlopa: ki ül elöl. Ez a szisztematikus felsorolás.

### Feliratok
- kérdés 2: Hányféle sorrendben ülhetnek egy padon?
- hely sablon: #. hely
- választás sablon: # ember
- elöl sablon: # elöl

### Adatok
- sorrendek sorban: 24
<!-- 4 · 3 · 2 · 1 = 24. A lecke a táblázat kártyáit megszámolja, és összeveti. -->

## 3. Forgasd el az asztalt!
A kerek asztalnál nincs „első hely”: ha mindenki eggyel arrébb ül, a szomszédok nem változnak. Forgasd el minden kártyán az asztalt, amíg Anna felülre kerül! Az egyforma kártyák egy kupacba kerülnek, kupaconként {barátok száma}. ==`24 : 4` = {ültetések körben} ültetés.==

> megjegyzés: A tükörkép itt más ültetés: abban a bal és a jobb szomszéd helyet cserél.

### Feliratok
- kérdés 3: Hány ültetés van a kerek asztalnál?
- forgasd gomb: Forgasd el!
- létszám csúszka: létszám (fő)
- ugyanaz: ugyanaz az ültetés
- köteg sablon: # sorrend → # kupac
- kupacban sablon: kupaconként # kártya
- jó tipp: jó tipp!
- rossz tipp: nem talált

### Adatok
- ültetések körben: 6
- ültetések 5 fővel: 24
- ültetések 6 fővel: 120
<!-- Sorban n · (n − 1) · … · 1, körben ennek n-ed része: 3 fő: 6 : 3 = 2; 4 fő: 24 : 4 = 6;
     5 fő: 120 : 5 = 24; 6 fő: 720 : 6 = 120. A tükörképeket különbözőnek számoljuk. -->

## 4. Tévhit: egyforma golyók
Sorba teszünk 2 piros és 2 kék golyót. Tévhit: `4 * 3 * 2 * 1` = 24 sorrend. De két egyforma golyó cseréje nem ad új sort! Töröld le a számokat: ==minden sor 4-szer szerepelt, tehát `24 : (2 * 2)` = {golyók sorrendjei}.==

> megjegyzés: Próbáld 3 pirossal és 2 kékkel is!

### Feliratok
- kérdés 4: Hányféle sorrend van, ha a golyók egyformák?
- töröld gomb: Töröld a számokat!
- piros csúszka: piros golyók
- kék csúszka: kék golyók
- pirosak cseréi: a pirosak cseréi:
- kékek cseréi: a kékek cseréi:
- számozva: számozott golyók
- egyformák: egyforma golyók

### Adatok
- piros golyók: 2
- kék golyók: 2
- golyók sorrendjei: 6
- golyók sorrendjei 3 pirossal: 10
<!-- 2 piros + 2 kék: 24 : (2 · 2) = 6 (PPKK, PKPK, PKKP, KPPK, KPKP, KKPP).
     3 piros + 2 kék: 120 : (6 · 2) = 10. A lecke a kártyákat ténylegesen kupacokba rendezi és megszámolja. -->

## 5. Útvonalak a rácson
Otthonról csak **jobbra** vagy **fel** léphetsz. Egy sarokba csak balról vagy alulról érkezhetsz, ezért ==oda annyi út vezet, amennyi a bal és az alsó szomszédjába összesen.== Az iskolához {utak száma}.

> megjegyzés: Minden út egy J–F betűsor, mint a golyók sora!

### Feliratok
- kérdés 5: Hány úton juthatsz el az iskolába?
- otthon: otthon
- iskola: iskola
- jobbra csúszka: lépések jobbra
- fel csúszka: lépések fel
- út gomb: Mutass egy utat!
- csak jobbra fel: csak jobbra vagy fel
- utak sablon: # út
- jobbra betű: J
- fel betű: F
- balról alulról: balról + alulról

### Adatok
- rács jobbra: 3
- rács fel: 3
- utak száma: 20
- nagyobb rács jobbra: 4
- utak a nagyobb rácson: 35
<!-- 3 jobbra + 3 fel: a 6 lépésből 3 a J: 20 út. 4 jobbra + 3 fel: 35 út. A lecke a sarkokba írt összegekből
     számolja, és összeveti. -->

## 6. Gráf: ki kit ismer?
Hat barát: ki kit ismer? Rajzoljuk le! Minden ember egy pont: a gráf **csúcsa**. Ha ketten ismerik egymást, vonal köti össze őket: ez a gráf **éle**. ==A gráfban csak az számít, mi mivel van összekötve==, a rajz alakja nem.

> megjegyzés: Kattints két névre: az él megjelenik vagy eltűnik!

### Feliratok
- kérdés 6: Ki kit ismer?
- csúcs: csúcs: egy ember
- él: él: ismerik egymást
- ismerősök: szám: hány ismerőse van
- kattints: Kattints két névre!
- átrajzol gomb: Rajzold át!
- ugyanaz a gráf: ugyanaz a gráf!
- kezdő ismeretségek: Anna–Bence; Anna–Cili; Bence–Cili; Cili–Dani; Dani–Emma

## 7. „Minden” vagy „van olyan”?
Egy **„van olyan”** állítás igazolásához elég egy példa. Egy **„minden”** állításnál mindenkit meg kell nézni – cáfolni viszont egyetlen **ellenpélda** is elég. ==Egy példa nem igazol „minden” állítást.== Kattints egy állításra, és nézd a gráfot!

> megjegyzés: Kösd be Ferit! Melyik állítás lett igaz?

### Feliratok
- kérdés 7: Igaz vagy hamis?
- állítás 1: Mindenkinek van ismerőse.
- állítás 2: Van, aki mindenkit ismer.
- állítás 3: Van, aki senkit sem ismer.
- állítás 4: Mindenkinek pontosan 2 ismerőse van.
- minden jel: minden
- van olyan jel: van olyan
- ellenpélda: ellenpélda
- példa: példa
- mindenkit megnéztünk: mindenkit megnéztük: igaz
- senki sem ilyen: senki sem ilyen: hamis
- kattints állításra: Kattints egy állításra!

## 8. Tagadás: „nem mindenki”
Mi az ellentéte ennek: „Mindenki ismer mindenkit”? Sokan mondják: „Senki sem ismer senkit.” De a mi gráfunkon ==mindkettő hamis==, így nem lehetnek egymás tagadásai. A helyes tagadás: **„Van olyan, aki valakit nem ismer.”** Ez mindig ellentétes igazságértékű.

> megjegyzés: Próbáld ki a két gombot is!

### Feliratok
- kérdés 8: Mi a tagadása?
- tagadandó: Mindenki ismer mindenkit.
- tagadás: Nem mindenki ismer mindenkit.
- rossz tagadás: Senki sem ismer senkit.
- jó tagadás: Van olyan, aki valakit nem ismer.
- állítás jel: állítás
- tagadás jel: tagadása
- nem ugyanaz: nem ugyanaz!
- ugyanaz jel: ugyanaz
- nem ismerik: nem ismerik egymást
- mindenki gomb: Mindenki ismerjen mindenkit!
- senki gomb: Töröld az éleket!

## 9. Összefoglalás
- **Sorban:** `n * (n - 1) * … * 1` sorrend.
- **Körben:** ennek az `n`-ed része.
- **Egyforma golyók:** osztunk a cserék számával.
- **Gráf:** csúcs és él.
- **„Minden”** cáfolata: egy ellenpélda.
- **„Van olyan”** igazolása: egy példa.

==„Nem mindenki…” = „Van olyan, aki nem…”==

### Feliratok
- kérdés 9: Sorban, körben, gráfon
- létszám oszlop: létszám
- sorban oszlop: sorban
- körben oszlop: körben
- sor szabály: `n * (n - 1) * … * 1`
- kör szabály: `(n - 1) * (n - 2) * … * 1`
- tagadás szabály: „nem mindenki…” = „van olyan, aki nem…”
- minden szabály: „minden”: egy ellenpélda cáfolja
- van olyan szabály: „van olyan”: egy példa igazolja

<!-- kitalált példa: a nevek, az ismeretségek, a golyók és a rács didaktikai példák. -->

<!-- Tanári megjegyzések:
  - A kerettanterv szavai: „minden”, „van olyan”, gráf, gráf csúcsa, gráf éle. A „fokszám” szót a lecke nem
    használja (a vásznon „hány ismerőse van”).
  - Kör mentén a lecke a forgatással egymásba vihető ültetéseket azonosnak, a tükörképeket különbözőnek
    veszi (a panel kimondja). Ha a tükörkép is azonos (pl. nyaklánc, ahol megfordítható), 4 főnél 3 lenne.
  - A „faktoriális” szót a lecke nem használja; a 9–10. évfolyam vezeti be.
  - A 9–10. évfolyam leckéje (03-fa-diagram) a szorzási elvet és a kézfogás-gráfot mutatja; itt ezért nincs
    kézfogás és körmérkőzés, a gráf ismeretséget ábrázol, és csak „minden” / „van olyan” állításokhoz kell.
  - Tévhitek, amelyekre a lecke ellenpéldát mutat: körben ugyanannyi, mint sorban (3. lépés: a 24 kártya
    6 kupacba áll össze); egyforma golyóknál is 24 (4. lépés); „Senki sem ismer senkit” a tagadás (8. lépés:
    a kezdő gráfon az állítás és a „tagadás” is hamis); egy példa igazol egy „minden” állítást (7. lépés).
-->

<!-- Matematikai ellenőrzés: sorban 3, 4, 5, 6 fő: 6, 24, 120, 720; körben ezek n-ed része: 2, 6, 24, 120.
     2 piros + 2 kék: 4! : (2! · 2!) = 6; 3 piros + 2 kék: 5! : (3! · 2!) = 10. Rács 3 + 3: C(6; 3) = 20; 4 + 3:
     C(7; 3) = 35. Kezdő gráf: Anna 2, Bence 2, Cili 3, Dani 2, Emma 1, Feri 0 ismerős → „mindenkinek van
     ismerőse” hamis (Feri), „van, aki mindenkit ismer” hamis, „van, aki senkit sem ismer” igaz (Feri),
     „mindenkinek pontosan 2” hamis (Cili); „mindenki ismer mindenkit” hamis, „senki sem ismer senkit” hamis.
     Pythonnal (itertools.permutations, math.comb) és a lecke L.checks() önellenőrzésével (kupacok száma és
     mérete, rácsösszegek, igazságértékek), 2026-12-02. -->
