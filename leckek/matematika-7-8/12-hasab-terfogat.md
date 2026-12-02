# Hány liter fér a dobozba? – hasáb, gúla, gömb, térfogat
tantárgy: Matematika · évfolyam: 7–8. · témakör: 10. Térgeometria

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/12-hasab-terfogat.md
  Feliratban a # jel helyére a lecke számot ír (pl. „# réteg” → „3 réteg”).
  Képlet a szövegben `…` között (* → ·, T_alap → alsó index).
  Az eredményeket (űrtartalom, terület, térfogat, felszín, kerület, a szélességi kör sugara) a lecke maga
  számolja a rajzolt testből, és piros sávval jelez, ha a .md-ben írt érték nem egyezik a számolásával.
  Az alapterület jele tankönyvenként eltér (T_alap, T_a, A_alap): a vásznon a „képlet térfogat” és a
  „képlet felszín” felirat állítja be, a panelszövegben kézzel írd át.
-->
<!-- kitalált példa -->

## Közös

### Feliratok
- tippelj: Tippelj előbb!
- forgasd: forgasd egérrel!
- kitekintés: kitekintés
- mérés: mérés
- képlet térfogat: `V = T_alap * m`
- képlet felszín: `A = 2 * T_alap + K * m`
- hasáb: hasáb
- gúla: gúla
- csúcs: csúcs
- él: él
- lap: lap
- térfogat: térfogat
- felszín: felszín
- alaplap: alaplap
- magasság: magasság

## 1. Melyik dobozba fér több?
Két doboz alja négyzet. A **magas** doboz alapéle {magas doboz alapéle}, magassága {magas doboz magassága}. A **lapos** doboz alapéle {lapos doboz alapéle}, magassága {lapos doboz magassága}. ==Tippelj előbb!== Melyikbe fér több víz? Aztán ugyanolyan vízsugár tölti mindkettőt.

> megjegyzés: Szavazzatok! Aki a magasra tippel, mondja el, miért.

### Feliratok
- kérdés 1: Melyik dobozba fér több víz?
- magas doboz: magas doboz
- lapos doboz: lapos doboz
- tipp magas: a magasba
- tipp lapos: a laposba
- tipp egyforma: egyforma
- a tipped: a te tipped
- jó tipp: jó tipp!
- rossz tipp: nem talált
- tele: tele!
- több fér: ebbe fér több!

### Adatok
- magas doboz alapéle: 10 cm
- magas doboz magassága: 30 cm
- lapos doboz alapéle: 20 cm
- lapos doboz magassága: 10 cm
- magas doboz űrtartalma: 3 l
- lapos doboz űrtartalma: 4 l
<!-- 10 · 10 · 30 = 3000 cm³ = 3 dm³ = 3 l; 20 · 20 · 10 = 4000 cm³ = 4 dm³ = 4 l. A lecke kiszámolja és összeveti.
     Az élek egész centiméterek és a 10 többszörösei, mert a 2. lépés 1 dm élű kockákkal rakja ki a dobozokat. -->

## 2. Rétegekből épül fel
Rakjuk ki a dobozt 1 dm élű kockákból! Egy rétegben annyi kocka van, amennyi az **alaplap területe**, a rétegek száma a **magasság**. A magas dobozba 3 · 1, a laposba 1 · 4 kocka fér. ==Térfogat = alapterület · magasság.==

képlet: V = T_alap * m

### Feliratok
- a csúszka: a (hosszúság)
- b csúszka: b (szélesség)
- m csúszka: m (magasság)
- egy réteg: egy réteg: # · # = # kocka
- rétegek: # réteg · # kocka = # kocka
- egységkocka: 1 dm³ = 1 dm élű kocka
- réteg sorszám: #. réteg

### Adatok
- doboz a: 4 dm
- doboz b: 3 dm
- doboz m: 3 dm
<!-- 4 · 3 = 12 kocka egy rétegben, 3 réteg → 36 dm³. A csúszkák 1–6 dm között egész dm-re ugranak. -->

## 3. Tévhit: háromszög alapú hasáb
Ha az alap **derékszögű háromszög**, sokan így számolnak: `a * b * m`. De az egy téglatest térfogata – ==a hasáb csak a fele!== Minden réteg háromszög, területe `a * b / 2`. Bármilyen alapú egyenes hasábnál:

képlet: V = T_alap * m

> megjegyzés: Próbáld ki a hatszöget is: hat egyforma háromszögből áll.

### Feliratok
- gomb téglalap: téglalap
- gomb háromszög: háromszög
- gomb hatszög: hatszög
- m csúszka 3: m (a hasáb magassága)
- téglatest lenne: ez a téglatest térfogata!
- fele: a hasáb ennek a fele
- hat háromszög: 6 egyforma háromszög

### Adatok
- befogó a: 4 dm
- befogó b: 3 dm
- hasáb magassága: 5 dm
- háromszög területe: 6 dm²
- háromszög-hasáb térfogata: 30 dm³
- hatszög oldala: 2 dm
<!-- T = 4 · 3 / 2 = 6 dm², V = 6 · 5 = 30 dm³; a téglatest 4 · 3 · 5 = 60 dm³ – pontosan kétszerese.
     Szabályos hatszög, 2 dm oldallal: 6 szabályos háromszög, T = 6 · √3 / 4 · 2² = 6√3 ≈ 10,39 dm². -->

## 4. Kitekintés: elcsúsztatott pakli
Csúsztasd el a kártyapakli lapjait! Minden lap ugyanaz marad, csak arrébb kerül, ezért ==a térfogat nem változik==. A ferde pakli **ferde hasáb**: térfogata is `T_alap * m`, de `m` a **merőleges** magasság, nem a ferde él hossza.

> megjegyzés: Ez Cavalieri elve – középiskolában tanuljátok.

### Feliratok
- elcsúsztatás csúszka: elcsúsztatás (a felső lap)
- ferde él: ferde oldalél
- nem változik: a térfogat nem változik
- eredeti: az eredeti pakli helye

### Adatok
- kártya hossza: 9 cm
- kártya szélessége: 6 cm
- pakli magassága: 2 cm
- lapok száma: 52
- pakli térfogata: 108 cm³
<!-- Kerekített, kitalált méretek (egy valódi pakli kb. 8,8 · 6,3 · 1,7 cm). 9 · 6 · 2 = 108 cm³.
     A rajzon 52 egyforma lap; az elcsúsztatás a felső lapot tolja el, a többit egyenletesen arányosan. -->

## 5. Háló és felszín
Vágjuk fel a háromszög alapú hasábot, és terítsük ki! Két háromszög alaplap és három téglalap. Az oldallapok együtt egy téglalapot adnak, a **palástot**: egyik oldala az alap **kerülete**, `K`, a másik a magasság. ==Felszín = két alaplap + palást.==

képlet: A = 2 * T_alap + K * m

### Feliratok
- kiterítés csúszka: kiterítés
- palást: palást
- kerület: kerület
- hajtogasd gomb: Hajtsd össze újra!

### Adatok
- háromszög átfogója: 5 dm
- háromszög kerülete: 12 dm
- palást területe: 60 dm²
- hasáb felszíne: 72 dm²
<!-- Az alap a 3. lépés derékszögű háromszöge (4 és 3 dm befogó, 5 dm átfogó), m = 5 dm.
     K = 4 + 5 + 3 = 12 dm, palást 12 · 5 = 60 dm², A = 2 · 6 + 60 = 72 dm². A lecke kiszámolja és összeveti. -->

## 6. Tévhit: a gúla hegyes hasáb?
Sokan úgy gondolják, a gúlának ugyanannyi éle van, mint a hasábnak. Számoljuk meg! Az `n` oldalú hasábnak `2n` csúcsa, `3n` éle és `n + 2` lapja van. A gúlának `n + 1` csúcsa, `2n` éle és `n + 1` lapja. ==A gúlából hiányzik a felső alaplap: `n` éllel kevesebb.==

> megjegyzés: Húzd az `n` csúszkát!

### Feliratok
- n csúszka: n (az alaplap oldalai)
- hiányzó élek: a gúlából hiányzó # él
- kevesebb él: # éllel kevesebb

### Adatok
- n kezdőértéke: 6

## 7. Hány gúlányi fér a hasábba?
A gúla és a hasáb alaplapja és magassága ugyanakkora. Hányszor kell a gúlát megtölteni, hogy a hasáb megteljen? Tippeljetek, aztán töltsétek át! **Háromszor**: ==a gúla térfogata a hasáb harmada==, a kúpé a hengerének. Ezt most csak mérjük – középiskolában bizonyítjátok.

### Feliratok
- áttöltés gomb: Töltsd át!
- kúp gomb: kúp és henger
- gúla gomb: gúla és hasáb
- újra gomb: Újra
- áttöltések: áttöltések: #
- tele lett: 3 gúlányi = 1 hasábnyi
- kúp: kúp
- henger: henger

### Adatok
- gúla alapéle: 3 dm
- gúla magassága: 4 dm
- kúp sugara: 2 dm
- hasáb űrtartalma: 36 l
- gúla űrtartalma: 12 l
<!-- Hasáb: 3 · 3 · 4 = 36 dm³ = 36 l; gúla: 36 : 3 = 12 l. Henger: π · 2² · 4 ≈ 50,27 l, kúp ≈ 16,76 l.
     A gúla térfogatképlete nem 7–8.-os tananyag: a lecke csak „mérés” bélyeggel mutatja. -->

## 8. Hány liter 1 m³?
Hány liter fér egy 1 m élű kockába? Sokan mondják: 100. Rakjuk ki 1 dm élű kockákból! Egy sorban 10, egy rétegben `10 * 10 = 100` kocka van – de ez ==csak egy réteg==, és tíz réteg van: 1000 dm³. Mivel `1 dm^3 = 1 l`:

képlet: 1 m^3 = 1000 l

### Feliratok
- rétegek csúszka: rétegek száma
- egy sor: egy sor: 10 dm³
- csak egy réteg: 100 l? – ez csak 1 réteg!
- köbméter: 1 m³ = 1000 dm³ = 1000 liter
- deciméter kocka: 1 dm³ = 1000 cm³ = 1 liter
- milliliter: 1 cm³ = 1 ml
- 1 m: 1 m = 10 dm

### Adatok
- köbméter literben: 1000 l
- tévhit liter: 100 l
<!-- (10 dm)³ = 10 · 10 · 10 = 1000 dm³ = 1000 l; 1 dm³ = (10 cm)³ = 1000 cm³; 1 l = 1000 ml, ezért 1 cm³ = 1 ml. -->

## 9. A gömb
A gömb felületének minden pontja ugyanolyan messze van a középponttól: ez a **sugár**. Nincs csúcsa, éle, sík lapja – ==nem végtelen sok éle van, hanem egyetlen görbült felülete==. Minden síkmetszete kör. A Föld szélességi körei a sarkok felé kisebbek.

> megjegyzés: Budapest szélességi körének sugara ≈ {budapesti kör sugara}.

### Feliratok
- szélesség csúszka: földrajzi szélesség
- középpont: középpont
- sugár: sugár
- egyenlítő: Egyenlítő
- szélességi kör: szélességi kör
- hosszúsági kör: hosszúsági kör
- Budapest: Budapest
- kör sugara: a kör sugara
- nincs él: nincs csúcsa, éle, sík lapja
- soklapú: soklapú test: van éle, csúcsa
- gömb név: gömb: egy görbült felület

### Adatok
- Föld sugara: 6371 km
- Budapest szélessége: 47,5°
- budapesti kör sugara: 4304 km
<!-- A Föld közepes sugara 6371 km (IUGG; a Föld valójában kissé lapult, ezt a modell elhanyagolja).
     Budapest földrajzi szélessége ≈ 47,5° É. A szélességi kör sugara 6371 · cos 47,5° ≈ 4304 km (a lecke számolja). -->

## 10. Összefoglalás
- **Hasáb:** `V = T_alap * m`, ahol `m` a merőleges magasság.
- **Felszín:** két alaplap + palást: `A = 2 * T_alap + K * m`.
- `n` oldalú hasáb: `2n` csúcs, `3n` él; a gúla: `n + 1` csúcs, `2n` él.
- ==`1 dm^3 = 1 l`, `1 m^3 = 1000 l`.==
- A gúla a hasáb harmada; a gömbnek nincs éle.

### Feliratok
- össz hasáb: hasáb térfogata
- össz felszín: felszín
- össz számlálás: csúcsok, élek
- össz liter: mértékegységek
- össz gúla: gúla = a hasáb harmada
- össz gömb: gömb

<!-- Matematikai ellenőrzés (2026-12-02, Python 3 + a lecke L.checks() függvénye, a QA minden képnél futtatja):
  - 1. lépés: 10 · 10 · 30 = 3000 cm³ = 3 l < 20 · 20 · 10 = 4000 cm³ = 4 l.
  - 2. lépés: dm-kockákkal 1 · 1 · 3 = 3 és 2 · 2 · 1 = 4; a csúszkás doboz 4 · 3 · 3 = 36 dm³ (a kirajzolt kockák száma = a · b · m).
  - 3. lépés: derékszögű háromszög 4 és 3 dm befogóval: T = 6 dm², V = 30 dm³; a · b · m = 60 dm³ = 2 · 30.
    Szabályos hatszög (a = 2 dm): T = 6√3 ≈ 10,392 dm² (a lecke a rajzolt sokszög területéből, cipőfűző-képlettel számol).
  - 4. lépés: 9 · 6 · 2 = 108 cm³ minden elcsúsztatásnál (a lapok térfogatának összege); ferde él √(2² + s²).
  - 5. lépés: K = 12 dm, palást 60 dm², A = 72 dm²; a hálót a lecke összehajtja, és ellenőrzi, hogy zárt test lesz.
  - 6. lépés: n = 3…10: a rajzolt hasáb csúcsai, élei, lapjai = 2n, 3n, n + 2; a gúláé n + 1, 2n, n + 1 (Euler: c + l − é = 2).
  - 7. lépés: 3 · 3 · 4 = 36 l, gúla 12 l = 36 : 3; henger 16π ≈ 50,27 l, kúp 16π/3 ≈ 16,76 l.
  - 8. lépés: 10³ = 1000 dm³ = 1000 l.
  - 9. lépés: 6371 · cos 47,5° ≈ 4304,2 km.
-->
