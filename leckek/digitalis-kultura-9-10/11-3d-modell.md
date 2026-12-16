# Hogyan rajzol a gép térbeli testet egy lapos képernyőre? – csúcs, él, lap, transzformáció, vetítés, takarás
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 5. Számítógépes grafika

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/11-3d-modell.md

  Az 1., a 3., a 6. és a 7. lépésben a panel első bekezdése a kérdés; a többi elmosódva látszik, és csak
  a tipp után válik olvashatóvá.
  A testek (kocka, gúla, gömb, deszkák) a lecke kódjában vannak (geometria). Minden kiírt szám –
  koordináta, lapszám, távolság, vetített képpont – a lecke számolásából jön.
  A feliratokban a # helyére a lecke számot ír.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- lánc modell: modell
- lánc transzformáció: transzformáció
- lánc vetítés: vetítés
- lánc takarás: takarás
- lánc raszter: raszterizálás
- húzd felirat: forgasd egérrel (vagy A, D, W, S)
- háromszög számláló: # háromszög
- csúcs számláló: # csúcs
- csúcslista fejléc: csúcslista
- laplista fejléc: laplista
- csúcs oszlop: csúcs
- lap oszlop: lap
- csúcsai oszlop: csúcsai

### Adatok
- kocka csúcsai: 8
- kocka élei: 12
- kocka lapjai: 6

## 1. Hány lapból áll egy gömb?
Ez a gömb a képernyőn simának látszik. ==Hány sík lapból rakta össze a gép? Tippelj!==

A rajzoló programok a görbe felületet is **sík lapokkal**, jellemzően háromszögekkel közelítik: ez a **3D-s alakzat** modellje. Sok kis lap együtt simának tűnik – a 8. lépésben szétszedjük, mitől.

### Feliratok
- tipp kérdés: Hány sík lapból áll ez a sima gömb?
- egy tipp: egyből – görbe felület
- tucat tipp: néhány tucatból
- száz tipp: több százból
- sík felirat: mind sík háromszög

### Adatok
- gömb szeletei: 32

## 2. Csúcs, él, lap
A modell két listából áll. A **csúcslista** minden sarokpont helyét három számmal adja meg (x, y, z). A **laplista** megmondja, mely csúcsok fognak közre egy lapot; két szomszédos csúcs között **él** fut. ==A kockának {kocka csúcsai} csúcsa, {kocka élei} éle, {kocka lapjai} lapja van.==

> megjegyzés: A programok a négyszöget is két háromszögre bontják – nyomd meg a gombot!

### Feliratok
- jelenet 2 cím: A kocka modellje: két lista
- él számláló: # él
- lap számláló: # lap
- euler felirat: csúcs − él + lap = # − # + # = #
- háromszög gomb: Négyszöglapok ↔ háromszögek
- mutass felirat: vidd az egeret egy sorra

## 3. Tömör a test?
Töröljük a laplistából a felső lapot. ==Mit mutat ezután a gép? Tippelj!==

A modellben nincs „anyag”: csak a felület van leírva, a test egy **héj**. Ha egy lap hiányzik a listából, lyuk marad, és belelátunk az üres belsejébe. ==A gép csak azt rajzolja, ami a listában van.==

### Feliratok
- tipp 3 kérdés: Töröljük a felső lapot. Mit mutat a gép?
- tömör tipp: a tömör belsejét
- üres tipp: belül üres, belelátunk
- eltűnik tipp: eltűnik az egész kocka
- törlés gomb: Felső lap: törlés ↔ vissza
- belső felirat: a lapok belső oldala
- törölve felirat: törölve
- héj felirat: nincs „anyag”: csak héj

## 4. Transzformáció: új számok
Eltolás, forgatás, nagyítás: ezek a **transzformációk**. A gép minden csúcsot újraszámol, ==a laplista nem változik.== Forgatásnál:

képlet: x' = x · cos φ − y · sin φ

### Feliratok
- jelenet 4 cím: Transzformáció: csak a csúcsok mozdulnak
- forgatás csúszka: forgatás (függőleges tengely)
- nagyítás csúszka: nagyítás
- eltolás csúszka: eltolás (x irányban)
- változatlan felirat: változatlan
- eredeti felirat: eredeti helyzet
- kiemelt csúcs felirat: a #. csúcs: (#; #; #) → (#; #; #)

### Adatok
- minta forgatás: 30°

## 5. Vetítés: a távolabbi kisebb
A csúcsok leképezése a sík képernyőre a **vetítés**. **Perspektivikusan** a gép a távolsággal osztja a koordinátát (f: a képsík távolsága):

képlet: x' = f · x / z

Így ==kisebb a távolabbi tárgy==. **Párhuzamos** vetítésnél nincs osztás.

### Feliratok
- jelenet 5 cím: Vetítés: a 3D-s pontból képpont lesz
- oldalnézet felirat: oldalnézetből
- képernyő felirat: a képernyőn
- szem felirat: szem
- képsík felirat: képsík
- perspektíva gomb: Perspektivikus ↔ párhuzamos
- szem csúszka: a szem távolsága az első kockától
- perspektivikus felirat: perspektivikus: osztás a távolsággal
- párhuzamos felirat: párhuzamos: nincs osztás
- számpélda felirat: x' = f · x / z = # · # / # = # px
- párhuzamos számpélda: x' = # · x = # · # = # px

### Adatok
- képtávolság: 400 px

## 6. Takarás: a festő algoritmusa
A gép egymás után festi ki a lapokat, és a később festett eltakarja a korábbit. ==Milyen sorrendben fessen? Tippelj!==

Hátulról előre: a gép a lapokat távolság szerint sorba rendezi – ez a **festő algoritmusa**. A **hátlap-eldobás** a tőlünk elfelé néző lapokat ki sem festi: kevesebb munka, ugyanaz a kép.

### Feliratok
- tipp 6 kérdés: Milyen sorrendben fesse ki a gép a lapokat?
- előre tipp: elölről hátra
- hátra tipp: hátulról előre
- mindegy tipp: mindegy, a gép tudja
- sorrend fejléc: festési sorrend
- távolság oszlop: távolság
- eldobva felirat: eldobva
- eldobás gomb: Hátlap-eldobás: ki ↔ be
- újrafestés gomb: Festés újra
- jó sorrend felirat: hátulról előre
- rossz sorrend felirat: elölről hátra
- festett számláló: festett lapok: #
- eldobott számláló: eldobott hátlapok: #

## 7. Hol hibázik a festő?
Most két lap **átdöfi** egymást. A festő minden lapot egészben tesz sorba. ==Mit rajzol? Tippelj!==

Az egyik lapot végig elöl rajzolja, pedig a metszésvonalnál helyet cserélnek: ilyenkor nincs jó sorrend. A valódi programok ezért **képpontonként** döntenek: mindegyikben a legközelebbi lap színe marad (**mélységpuffer**). ==Húzd el a kék lapot!==

### Feliratok
- tipp 7 kérdés: Két lap átdöfi egymást. Mit rajzol a festő?
- kereszt tipp: helyesen, keresztezve
- egyik tipp: az egyik lapot végig elöl
- csík tipp: csíkosan, felváltva
- festő kép felirat: a festő algoritmusa
- helyes kép felirat: helyes takarás
- hibás felirat: hibás takarás
- egyezik felirat: egyezik
- metszés felirat: metszésvonal
- hely csúszka: a kék lap helye (előre ↔ hátra)
- átdöfi felirat: a két lap átdöfi egymást
- nem érnek felirat: a két lap nem ér össze

## 8. Görbe felület: hány lap kell?
Több lap simább gömböt ad, de több számolást kér. A lap fényességét a gép a lap és a fény irányából számolja (**árnyalás**); a **simított** árnyalás a laphatárokat is elmossa. Végül a háromszögekből képpontok lesznek: **raszterizálás** (10. lecke).

> megjegyzés: A lapszám a 3D-ben az, ami a felbontás a rasztergrafikában.

### Feliratok
- jelenet 8 cím: Görbe felület: hány lap kell?
- finomság csúszka: szeletek száma
- árnyalás gomb: Lapos ↔ simított árnyalás
- lapos felirat: lapos árnyalás
- simított felirat: simított árnyalás
- körvonal felirat: a körvonal elárulja a lapokat
- raszter fejléc: # × # képpontra bontva

### Adatok
- raszter mérete: 24

## 9. Összefoglalás: a gép útja a képig
Modell → transzformáció → vetítés → takarás → raszterizálás: ezt a láncot a gép mozgó képnél másodpercenként sokszor végigszámolja. ==A test csak csúcsok és lapok listája – a kép számolás eredménye.==

> megjegyzés: A programodban mindezt egy kattintás intézi – most már tudod, mi történik mögötte.

### Feliratok
- összefoglaló cím: A gép útja a térbeli testtől a képig
- modell kártya: csúcslista + laplista – a test csak héj
- transzformáció kártya: új koordináták, ugyanaz a laplista
- vetítés kártya: osztás a távolsággal: a távolabbi kisebb
- takarás kártya: hátulról előre festve, hátlap nélkül
- raszter kártya: háromszögekből képpontok
- határ kártya cím: Hol hibázik a festő?
- határ kártya szöveg: átdöfő lapoknál – ott képpontonként kell dönteni
- gömb kártya cím: Görbe felület?
- gömb kártya szöveg: sok kis sík lap és simított árnyalás

<!-- Tanári megjegyzések és források:
  - Modell, nem mért adat: a testek, a kamera, a fény és a képsík távolsága a lecke didaktikus
    beállításai („modell” bélyeg). Minden kiírt szám a lecke saját számolásából jön.
  - Koordináták: x jobbra, y hátra (tőlünk el), z felfelé – a matematika 9–10/13 térbeli rajzaival
    azonos. Sok 3D-s program a függőleges tengelyt y-nak nevezi: a programodban a betűk eltérhetnek.
  - Ellenőrző értékek (Pythonnal számolva): kocka 8 csúcs, 12 él, 6 lap; háromszögekre bontva 8 csúcs,
    18 él, 12 háromszög. Euler-képlet (csúcs − él + lap = 2) mindkettőre és a gömbre is igaz. A
    lecke gömbje n szelet és n/2 öv: n · (n − 2) háromszög – n = 32-nél 960 háromszög, 482 csúcs,
    1440 él; n = 4-nél 8 háromszög (oktaéder). Az (1; 1; 1) csúcs 30°-os forgatás után
    (0,37; 1,37; 1). Vetítés f = 400 px-szel: az (1,5; −0,5; 3) pont x' = 400 · 1,5 / 3 = 200 px (z = 1,5-nél 400 px, z = 6-nál
    100 px); párhuzamosan x' = 100 · 1,5 = 150 px.
  - Egyszerűsítés: a gömb „földgömbháló” (szélességi és hosszúsági körök), a programok gyakran
    egyenletesebb hálót használnak. A mérnöki (CAD) programok a görbe felületet pontos képlettel is
    tárolhatják – a képernyőre rajzoláskor azonban ők is háromszögekre bontják.
  - Árnyalás: lapos árnyalásnál egy lap egy szín (a lap normálisa és a fény iránya közti szög
    koszinuszából); a simított árnyalás a csúcsokban számolt fényességet mossa át a lapon (a
    szakirodalomban Gouraud-árnyalás). A valódi programok ennél többet tudnak (fényes csillanás,
    textúra) – a lecke ezt nem tanítja.
  - Vetítés: a lecke a kamera koordinátarendszerében számol (a szem az origóban, z a látóirányban),
    x' = f · x / z, y' = f · y / z. Párhuzamos vetítésnél a lecke állandó szorzót használ (f / 4),
    ezért ott a szem távolsága nem változtat a képen.
  - Festő algoritmusa: a lecke a lapokat a csúcsaik átlagos távolsága szerint rendezi. Hibázik, ha két
    lap átdöfi egymást (7. lépés), és akkor is, ha három lap körbe takarja egymást (mindegyik részben a
    következő előtt van) – ez utóbbit a lecke nem mutatja. A 7. lépés „helyes takarás” képe úgy készül,
    hogy a lecke a két lapot a metszésvonalnál kettévágja, és a darabokat rendezi. A valódi programok
    mélységpuffert használnak: minden képpontban eltárolják a legközelebbi lap távolságát (a lecke
    csak megemlíti).
  - A 8. lépés képpontrácsa a gömb vetített háromszögeiből számolódik: egy képpont annak a
    háromszögnek a színét kapja, amely a képpont középpontját utolsóként fedi (festő-sorrendben). Élsimítás
    nincs; a raszterizálás részletei: 10. lecke (raszter és vektor).
  - Kapcsolódás: testek, háló – matek 5–6/16; hasonlóság, a 3D-s rajz – matek 9–10/13 (hasonló
    háromszögek a vetítésnél); Bézier-görbe és csomópont – dk 7–8/10; raszter és vektor – dk 9–10/10.
  - Valódi 3D-s program, játék vagy grafikus motor neve, felülete nem szerepel. Az órán használt
    programban a testet létrehozó és módosító műveletek (kihúzás, csúcs mozgatása) más néven szerepelhetnek;
    a lecke a mögöttes modellt mutatja.
-->
