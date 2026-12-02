# Mekkora sebességgel csapódik be? – szabadesés
tantárgy: Fizika · évfolyam: 9–10. · témakör: 1. Egyszerű mozgások

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/fizika-9-10/01-szabadeses.md

  A modell egyszerűsítései (a panel is kimondja): légellenállás nélkül számolunk, a nehézségi
  gyorsulás állandó (a magasság nem változtatja). A toll levegőben (6. lépés) vázlat: becsült,
  kb. 0,5 m/s-os határsebességgel (tanh-modell) – a 03-ejtoernyo lecke viszi tovább.
-->

## Közös

### Feliratok
- modell: modell: légellenállás nélkül
- vázlat: vázlat
- lassítva: lassítva
- gyorsítva: gyorsítva
- tengely t: t (s)
- tengely s: s (m)
- tengely v: v (m/s)
- tengely h: h (m)
- ejtés gomb: Ejtsd le!

### Adatok
- nehézségi gyorsulás a Földön: 9,81 m/s²
- nehézségi gyorsulás a Holdon: 1,62 m/s²
- nehézségi gyorsulás a Marson: 3,71 m/s²
- felvillanások köze: 0,1 s
- példamagasság: 20 m

## 1. Tippelj előbb!
Egy golyót elengedsz egy {példamagasság} magas ház tetejéről. **Mennyi ideig esik? Milyen gyorsan csapódik be?**

Állítsd be a két csúszkán a tippedet, aztán ==nyomd meg az „Ejtsd le!” gombot!==

> megjegyzés: Írassátok fel a tippeket a táblára! A legtöbben túl hosszú esésidőt és túl kicsi sebességet mondanak.

### Feliratok
- kérdés: Mennyi idő alatt ér le?
- kérdés sebesség: Milyen gyorsan csapódik be?
- tipp idő csúszka: Tipped: esésidő
- tipp sebesség csúszka: Tipped: becsapódás
- a tipped: a tipped
- mérés: a modell szerint
- esésidő: esésidő
- becsapódás: becsapódási sebesség
- ház: 20 m magas ház

### Adatok
- esésidő 20 m-ről: 2,02 s
- becsapódás 20 m-ről: 19,8 m/s
- becsapódás 20 m-ről km/h-ban: 71 km/h

## 2. Villanófény: egyre nagyobb közök
Sötét szobában {felvillanások köze}-onként villan egy lámpa, és a fényképen a golyó minden villanásnál ott marad. A közök ==egyre nagyobbak, arányuk 1 : 3 : 5 : 7 : …== – a páratlan számok. A golyó tehát nem egyenletesen mozog: **gyorsul**.

> megjegyzés: Kétszer annyi idő alatt nem kétszer, hanem **négyszer** annyi utat tesz meg: 1, 4, 9, 16…

### Feliratok
- felvillanás gomb: Felvillanás
- idő oszlop: idő
- út oszlop: összesen
- köz oszlop: köz
- arány oszlop: arány
- közelkép: az első 0,7 s
- négyzetszámok: 1 : 4 : 9 : 16 – négyzetszámok!

## 3. A sebesség egyenletesen nő
Rajzold fel a sebességet az idő függvényében: ==a *v*–*t* grafikon egyenes==. Minden másodpercben ugyanannyival, 9,81 m/s-mal nő a sebesség – ez a **gyorsulás**, a nehézségi gyorsulás, jele *g*.

képlet: `v = g * t`

Itt *v* a sebesség, *t* az esés kezdete óta eltelt idő.

### Feliratok
- meredekség: meredekség = g
- egy másodperc: 1 s

## 4. Az út a grafikon alatti terület
Egyenletes mozgásnál az út `s = v * t`: a *v*–*t* téglalap területe. Itt a grafikon alatt **háromszög** van, ezért ==az út a háromszög területe==:

képlet: `s = g/2 * t^2`

Húzd az idő csúszkát! A terület és a felső *s*–*t* parabola mindig ugyanazt az utat mutatja.

> megjegyzés: Ebből jön az 1 : 3 : 5 : 7: a négyzetszámok különbségei.

### Feliratok
- idő csúszka: Idő
- terület: terület = út
- út most: eddig megtett út

## 5. A becsapódási sebesség
Az esésidő az `s = g/2 * t^2`-ből jön, ebből a sebesség: ==`v = √(2 * g * h)`==. {példamagasság}-ről {becsapódás 20 m-ről} ≈ {becsapódás 20 m-ről km/h-ban}; {második példamagasság}-ről már {becsapódás 30 m-ről km/h-ban}. Négyszer olyan magasról csak kétszer olyan gyors!

Próbáld ki a Holdon és a Marson is!

### Feliratok
- magasság csúszka: Magasság
- Föld gomb: Föld
- Hold gomb: Hold
- Mars gomb: Mars
- példák: példák a Földön

### Adatok
- második példamagasság: 30 m
- esésidő 30 m-ről: 2,47 s
- becsapódás 30 m-ről: 24,3 m/s
- becsapódás 30 m-ről km/h-ban: 87 km/h
- harmadik példamagasság: 45 m
- esésidő 45 m-ről: 3,03 s
- becsapódás 45 m-ről: 29,7 m/s
- becsapódás 45 m-ről km/h-ban: 107 km/h

## 6. Tévhit: a nehezebb gyorsabban esik?
A levegőben a toll tényleg lemarad – de csak a **légellenállás** miatt. Légüres csőben és a Holdon ==a kalapács és a toll együtt ér le==: a *v*–*t* egyenesük ugyanaz, mert a gyorsulásuk ugyanaz, *g*. A tömegtől nem függ.

> megjegyzés: Galilei a hagyomány szerint a pisai ferde toronyból ejtett golyókat. Az Apollo–15 űrhajósa 1971-ben a Holdon próbálta ki.

### Feliratok
- levegőben: Föld, levegőben
- légüres cső: Föld, légüres cső
- a Holdon: Hold (Apollo–15)
- kalapács: kalapács
- toll: toll
- együtt: együtt érnek le!
- lemarad: a toll lemarad

### Adatok
- ejtési magasság a Holdon: 1,6 m
- kalapács tömege: 1,32 kg
- toll tömege: 0,03 g
- toll határsebessége levegőben: 0,5 m/s

## 7. Feldobás: mi van a csúcson?
Feldobod a labdát. Felfelé **lassul**, a csúcson egy pillanatra megáll, aztán gyorsulva esik. A csúcson ==a sebesség nulla, de a gyorsulás nem: végig *g*, lefelé==. A *v*–*t* egyenes ezért nem törik meg, simán átmegy a nullán.

Húzd a csúszkát, és dobd fel!

### Feliratok
- dobás gomb: Dobd fel!
- feldobás csúszka: Kezdősebesség
- csúcs: v = 0, de a = g
- sebesség nyíl: sebesség
- gyorsulás nyíl: gyorsulás
- felfelé lassul: felfelé lassul
- lefelé gyorsul: lefelé gyorsul

### Adatok
- feldobás sebessége: 15 m/s
- emelkedési idő: 1,53 s
- emelkedés magassága: 11,5 m

## 8. Összefoglalás
A szabadon eső test ==egyenletesen gyorsul, *g* gyorsulással== – tömegtől függetlenül.

- sebessége: `v = g * t`
- útja: `s = g/2 * t^2` (közök: 1 : 3 : 5 : 7)
- becsapódási sebesség: `v = √(2 * g * h)`

A modell a légellenállást elhanyagolja: kis magasságból jó közelítés, ejtőernyősre már nem – erről szól a következő lecke.

### Feliratok
- össz cím: Szabadesés – egyenletesen gyorsuló mozgás
- össz 1: a sebesség egyenletesen nő
- össz 2: az út az idő négyzetével nő
- össz 3: a becsapódási sebesség
- össz 4: a tömeg nem számít

<!-- Fizikai ellenőrzés: t = √(2h/g), v = √(2gh), v = g·t, s = g/2·t², emelkedési idő v₀/g, csúcsmagasság
  v₀²/(2g). Számpéldák Pythonnal (g = 9,81 m/s²): 20 m → 2,019 s, 19,81 m/s (71,3 km/h); 30 m → 2,473 s,
  24,26 m/s (87,3 km/h); 45 m → 3,029 s, 29,71 m/s (107,0 km/h); 15 m/s → 1,529 s, 11,47 m. A villanási közök
  0,1 s-onként: 4,9; 14,7; 24,5; 34,3 cm → 1 : 3 : 5 : 7. A lecke a kiírt értékeket futás közben is újraszámolja
  (MatText.check + L.checks). Konstansok: g (Föld, szabványos) 9,81 m/s²; Hold 1,62 m/s²; Mars 3,71 m/s²
  (NASA Planetary Fact Sheet). Apollo–15 kalapács–toll kísérlet: 1971. augusztus 2., kalapács 1,32 kg,
  sólyomtoll 0,03 g; az ejtési magasság kb. 1,6 m (vállmagasság, becslés) – NASA Apollo 15 Lunar Surface
  Journal. A toll levegőbeli határsebessége (0,5 m/s) becsült érték, vázlatként. Ellenőrizve: 2026-12-02. -->
