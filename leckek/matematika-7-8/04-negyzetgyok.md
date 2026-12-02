# Kirakható-e négyzetbe 50 csempe? – hatvány, négyzetszám, négyzetgyök
tantárgy: Matematika · évfolyam: 7–8. · témakör: 3. Számelméleti ismeretek, hatvány, négyzetgyök

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/04-negyzetgyok.md
  Feliratban a # jel helyére a lecke számot ír (pl. „# csempe” → „50 csempe”).
  Az eredményeket (legnagyobb négyzet, maradék, gyökök, hatványérték, felbontás) a lecke maga számolja,
  és piros sávval jelez, ha a .md-ben írt érték nem egyezik a számolásával.
  A címben álló 50 a „csempék száma” adat – ha azt átírod, a címet is írd át.
-->

## Közös

### Feliratok
- tippelj: Tippelj előbb!
- tévhit: tévhit
- csempe sablon: # csempe
- négyzetszám jel: négyzetszám!
- nem négyzetszám jel: nem négyzetszám
- véletlenül: itt véletlenül egyezik

### Adatok
- csempék száma: 50

## 1. Kirakható-e négyzetbe?
Van {csempék száma} egyforma, négyzet alakú csempéd. Kirakható-e belőlük egy **teli négyzet** úgy, hogy egy csempe se maradjon ki? ==Tippelj előbb!== Utána a csempék maguk állnak be a lehető legnagyobb négyzetbe.

> megjegyzés: Szavazzatok kézfeltartással, mielőtt bárki megnyomja a gombot!

### Feliratok
- kérdés 1: Kirakható-e négyzetbe # csempe?
- igen gomb: Igen, teli négyzet lesz
- nem gomb: Nem, kimarad csempe
- tipped igen: a te tipped: teli négyzet
- tipped nem: a te tipped: kimarad
- jó tipp: jó tipp!
- rossz tipp: nem talált
- kimarad: kimarad # csempe
- teli négyzet: teli négyzet!

## 2. Négyzetszámok
Az `n * n = n^2` alakú számok a **négyzetszámok**: 1; 4; 9; 16; 25… A {csempék száma} csempéből kirakható legnagyobb négyzet oldala {legnagyobb négyzet oldala} csempe. Ez {a legnagyobb négyzet} csempe, {kimaradó csempék} kimarad. ==Teli négyzet csak négyzetszámnyi csempéből lesz.==

> megjegyzés: Húzd a csúszkát! Mikor nem marad ki semmi?

### Feliratok
- kérdés 2: Mekkora a legnagyobb négyzet?
- csempe csúszka: csempék száma
- hiányzik: a következő négyzethez hiányzik #
- négyzetszámok sor: négyzetszámok:

### Adatok
- legnagyobb négyzet oldala: 7
- a legnagyobb négyzet: 49
- kimaradó csempék: 1
<!-- 7 · 7 = 49 ≤ 50 < 64 = 8 · 8, így a legnagyobb négyzet 7 csempe oldalú; 50 − 49 = 1 kimarad. -->

## 3. Négyzet rétegenként
Építsd a négyzetet rétegenként, mint a hagymát! Minden új réteg egy **L** alak. Az `n`-edik L két szára `n` csempe, a sarok közös: `n + n - 1 = 2n - 1`, páratlan szám. ==Az első `n` páratlan szám összege `n^2`.== A rétegek nőnek, ezért ritkulnak a négyzetszámok.

> megjegyzés: Mennyi 1 + 3 + 5 + … + 19?

### Feliratok
- kérdés 3: Négyzet rétegenként, mint a hagyma
- réteg csúszka: rétegek száma
- réteg sablon: a #. réteg:
- összeg felirat: a rétegek összesen:
- következő réteg: következő réteg: # csempe

## 4. Négyzetgyök: a területből az oldal
Egy négyzet területe {négyzet területe} csempe. Milyen hosszú az oldala? Azt a nemnegatív számot keressük, amelynek a négyzete {négyzet területe}: ez a **négyzetgyöke**. {vizsgált gyök} = {a gyök értéke}. ==A négyzetre emelés és a négyzetgyökvonás egymás fordítottja.==

> megjegyzés: Fejtörő: melyik szám négyzete {nagy négyzetszám}? Segít, hogy `40^2 = 1600`.

### Feliratok
- kérdés 4: Milyen hosszú a négyzet oldala?
- oldal csúszka: a négyzet oldala
- terület sablon: terület: # csempe
- oldal sablon: oldal: # csempe
- oldal kártya: oldal
- terület kártya: terület
- négyzetre emelés: négyzetre emelés
- négyzetgyökvonás: négyzetgyökvonás

### Adatok
- négyzet területe: 144
- vizsgált gyök: √144
- a gyök értéke: 12
- nagy négyzetszám: 1764
<!-- 12 · 12 = 144, tehát √144 = 12. A fejtörő: 42 · 42 = 1764 (40² = 1600 és 50² = 2500 közé esik, és a
     négyzete 4-re végződik, ezért a 42 vagy a 48 jöhet szóba; 48² = 2304 – túl nagy). -->

## 5. Tévhit: a gyök a szám fele?
Sokan úgy gondolják, hogy a négyzetgyök a szám fele. De ha az oldal {felezett oldal} csempe, a négyzetben {a felezett oldal négyzete} csempe van, nem {csempék száma}! ==Ha a szám két szomszédos négyzetszám közé esik, a gyöke a két oldalhossz közé esik.== Számológéppel: kb. {a gyök közelítő értéke}.

> megjegyzés: A fele csak egyetlen számnál jó. Melyiknél?

### Feliratok
- kérdés 5: A négyzetgyök a szám fele?
- becslés csúszka: a vizsgált szám
- fele négyzete: ha az oldal a fele: # csempe
- a valódi: # csempe valójában
- nem a fele: a négyzetgyök nem a fele!
- két egész közé: két szomszédos egész közé esik
- négyzetszámok skála: négyzetszám
- gyökök skála: oldal

### Adatok
- felezett oldal: 25
- a felezett oldal négyzete: 625
- a gyök közelítő értéke: 7,07
<!-- 50 : 2 = 25, 25 · 25 = 625 ≠ 50. 7² = 49 < 50 < 64 = 8², ezért 7 < √50 < 8; √50 = 7,0710… ≈ 7,07.
     A fele csak a 4-nél jó: √4 = 2 = 4 : 2. -->

## 6. Hatvány: ismételt szorzás
A hatvány ismételt szorzás: a **kitevő** megmondja, hány **alapot** szorzunk össze. Minden újabb 2-es tényező megduplázza a csempéket. ==A {vizsgált hatvány} = {a hatvány értéke}, nem az alap és a kitevő szorzata!== Páros kitevőnél a rajz négyzet.

> megjegyzés: Melyik nagyobb: `3^2` vagy `2^3`? Rakd ki csempékből!

### Feliratok
- kérdés 6: Hatvány: ismételt szorzás
- kitevő csúszka: a kitevő
- tényező sablon: # tényező
- nem ugyanaz: nem ugyanaz!
- páros kitevő: páros kitevő: négyzet!
- alap szor kitevő: alap · kitevő

### Adatok
- vizsgált hatvány: 2^5
- a hatvány értéke: 32
<!-- 2^5 = 2 · 2 · 2 · 2 · 2 = 32, míg 2 · 5 = 10. A lecke a 2 hatványait rajzolja (az alap a kódban 2);
     a kitevő 1 és 10 között írható. 2^10 = 1024 = 32 · 32. -->

## 7. Mikor négyzetszám egy szám?
Bontsd prímtényezőkre: {vizsgált szám} = {vizsgált szám felbontása}. Minden kitevő páros, ezért a tényezők két egyforma csoportba oszthatók: ez a négyzet két oldala. ==Egy szám akkor négyzetszám, ha a felbontásában minden kitevő páros.== Az oldal: {a vizsgált szám gyöke}.

> megjegyzés: Keress a csúszkával olyan számot, amelyben csak egy tényező marad pár nélkül!

### Feliratok
- kérdés 7: Mikor négyzetszám egy szám?
- szám csúszka: a vizsgált szám
- páros kitevő jel: páros kitevő
- páratlan kitevő jel: páratlan kitevő
- pár nélkül: pár nélkül
- nincs egész oldal: nincs egész oldal
- oldal felirat: oldal

### Adatok
- vizsgált szám: 3600
- vizsgált szám felbontása: 2^4 · 3^2 · 5^2
- a vizsgált szám gyöke: 60
<!-- 3600 = 16 · 9 · 25 = 2⁴ · 3² · 5²; egy oldalra a tényezők fele jut: 2² · 3 · 5 = 60, és 60 · 60 = 3600. -->

## 8. Hatvány a mértékegységben és a helyi értékben
Az 1 m oldalú négyzet minden oldala 100 cm, ezért 1 m² = 100 · 100 cm² = {egy négyzetméter} = `10^4 cm^2`. A helyi értékek is a 10 hatványai: a százas `10^2`, egy 10 · 10-es négyzet. ==Átváltáskor a hatvány megmutatja, hány nulla jön.==

> megjegyzés: Hány cm³ az 1 m³? Írd fel hatvánnyal!

### Feliratok
- kérdés 8: Hatvány a mértékegységben és a helyi értékben
- méter oldal: 1 m = 100 cm
- dm nagyító: 1 dm² = 100 cm²
- százasok: százasok
- tízesek: tízesek
- egyesek: egyesek
- helyiérték csúszka: a szám

### Adatok
- egy négyzetméter: 10 000 cm²
- helyiérték-példa: 347
<!-- 1 m = 100 cm, 1 m² = 100 cm · 100 cm = 10 000 cm² = 10⁴ cm²; 1 m³ = 10⁶ cm³.
     347 = 3 · 10² + 4 · 10 + 7. -->

## 9. Összefoglalás
- **Négyzetszám:** `n^2 = n * n`; teli négyzetbe rakható.
- **Rétegek:** `1 + 3 + 5 + … + (2n - 1) = n^2`.
- **Négyzetgyök:** `√(a^2) = a`, ha `a >= 0`.
- **Becslés:** szomszédos négyzetszámok közé szorítjuk.
- **Hatvány:** `a^n` – az `a` szorzata önmagával, `n` tényező.

==Négyzetszám, ha minden prímkitevő páros.==

### Feliratok
- kérdés 9: Négyzet, gyök, hatvány
- kártya négyzetszám: négyzetszám
- kártya gyök: négyzetgyök
- kártya becslés: becslés
- kártya hatvány: hatvány

<!-- kitalált példa: az 50 csempe, a 144, a 3600 és a 347 didaktikai példák. -->

<!-- Tanári megjegyzések:
  - A kerettanterv szavai: hatvány, hatványalap, hatványkitevő, négyzetszám, négyzetgyök. A lecke csak
    pozitív egész alapot és pozitív egész kitevőt használ; a 0 és a negatív kitevő a 9–10. évfolyam anyaga.
  - A négyzetgyök definíciója: az a nemnegatív szám, amelynek a négyzete a gyökjel alatti szám.
  - Nem négyzetszám gyökéről a lecke csak annyit mond, hogy két szomszédos egész közé esik; a tizedes
    közelítés (≈ 7,07) számológépes érték. Hogy a √50 irracionális, az a 9–10. évfolyam anyaga.
  - Tévhitek, amelyekre a lecke ellenpéldát mutat: 2⁵ = 10 (6. lépés: 32 csempe vs. 10 csempe);
    √50 = 25 (5. lépés: a 25 oldalú négyzet 625 csempe); „a gyök a fele vagy a harmada” (csak a 4-nél,
    ill. a 9-nél igaz); „minden szám gyöke egész” (2. és 5. lépés); 3² = 2³ (6. lépés megjegyzése: 9 ≠ 8).
  - Az 5–6. évfolyam sorozatleckéje (matematika-5-6/12) pöttyökkel már kimondta, hogy a páratlan számok
    összege négyzetszám; itt a 7–8. szint indoklása kerül elő (az L két szára n, a sarok közös: 2n − 1),
    és az, hogy emiatt ritkulnak a négyzetszámok.
-->

<!-- Matematikai ellenőrzés: 7² = 49, 50 − 49 = 1, 8² − 50 = 14; 1 + 3 + … + 13 = 49; 12² = 144, √144 = 12;
     42² = 1764; 25² = 625; √50 = 7,0710678… ≈ 7,07; 2⁵ = 32, 2¹⁰ = 1024 = 32²; 3600 = 2⁴ · 3² · 5²,
     √3600 = 2² · 3 · 5 = 60; 100 · 100 = 10 000 = 10⁴; 347 = 3 · 100 + 4 · 10 + 7. Pythonnal (math.isqrt,
     sympy nélkül, saját prímtényező-bontással) és a lecke L.checks() önellenőrzésével, 2026-12-02. -->
