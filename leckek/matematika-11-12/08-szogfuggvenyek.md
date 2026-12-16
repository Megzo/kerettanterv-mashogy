# Miért ugyanannyi a sin 30° minden háromszögben? – szögfüggvények hegyes- és tompaszögre
tantárgy: Matematika · évfolyam: 11–12. · témakör: 7. Trigonometria

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/08-szogfuggvenyek.md

  Az 1. és a 7. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a második elmosódva látszik, és csak a
  tipp után válik olvashatóvá.
  A pontok és oldalak betűi (A, B, C, P, O, a, b, c, m), az α, a γ, a tengelyszámok és a vásznon kiírt
  szögfüggvény-értékek kódban rögzítettek vagy a kód számolja őket. Ahol egy feliratban # áll, oda a lecke számot ír.
  A tangens jele a magyar tankönyvi tg; a „tan” csak a számológép gombjának felirata.
  Az 1. és az 5. lépés panelszövegében a példa számai (1 : 4 = 2 : 8; 8/100) a szövegben is szerepelnek: ha az
  adatot átírod, a szöveget is igazítsd.
  Színek: szinusz cinóber, koszinusz kékeszöld, a tükörkép (mellékszög) kékeszöld szaggatott.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: megnézzük
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- mérés bélyeg: mérés
- bizonyítás bélyeg: bizonyítás
- definíció bélyeg: definíció
- vázlatos bélyeg: vázlat
- nincs értelmezve: nincs értelmezve
- sin α felirat: `sin α`
- cos α felirat: `cos α`
- húzd a P-t: húzd a P pontot!
- szög csúszka: az α szög

## 1. Melyik rámpa meredekebb?
Az **A** rámpa {kis rámpa magassága} magas, vízszintesen {kis rámpa hossza} hosszú. A **B** rámpa {nagy rámpa magassága} magas, vízszintesen {nagy rámpa hossza}. Melyik meredekebb? Tippelj!

Egyformák! Told rá az A-t a B-re: a két lejtő egy vonalba esik. Nem a méret dönt, hanem ==a magasság és a vízszintes hossz aránya==: `1 : 4 = 2 : 8`. Ugyanaz az arány – ugyanaz a szög.

### Feliratok
- tipp kérdés: Melyik rámpa meredekebb?
- tipp kérdés 2: A: # magas, # vízszintes · B: # magas, # vízszintes
- tipp A: az A
- tipp B: a B
- tipp egyforma: egyformák
- A rámpa: A rámpa
- B rámpa: B rámpa
- magasság sor: magasság: #
- vízszintes sor: vízszintes: #
- egy vonalban: az A lejtője a B lejtőjén fut
- arány cím: magasság : vízszintes
- ugyanaz a szög: ugyanaz a szög

### Adatok
<!-- forrás (az alábbiakra): kitalált példa (egyszerű, kerek méretek) és saját számolás. A lecke számolja: 1 : 4 = 2 : 8 = 0,25; arctg 0,25 ≈ 14,0362°. -->
- kis rámpa magassága: 1 m
- kis rámpa hossza: 4 m
- nagy rámpa magassága: 2 m
- nagy rámpa hossza: 8 m
- rámpák aránya: 0,25
- rámpák szöge: 14,04°

## 2. Nagyítva: ugyanaz az arány
Nagyítsunk egy derékszögű háromszöget! A szögei maradnak, minden oldala ugyanannyiszoros lesz, ezért ==az oldalak aránya csak az α szögtől függ==. Ezek az arányok nevet kaptak: **szinusz** `sin α = a/c`, **koszinusz** `cos α = b/c`, **tangens** `tg α = a/b`. Így {alapszög}-nál mindig `sin α = {sin 30 értéke}`.

> megjegyzés: A hasonlóságot a matek 9–10. sorozat 13. leckéje mutatja.

### Feliratok
- cím 2: Nagyítva: ugyanaz az arány
- nagyítás csúszka: a nagyítás aránya (λ)
- arányok cím: a piros háromszög oldalai és arányai
- oldal a: szemközti befogó
- oldal b: szomszédos befogó
- oldal c: átfogó
- def sin: `sin α = a/c`
- def cos: `cos α = b/c`
- def tg: `tg α = a/b`
- def sin szó: szemközti befogó : átfogó
- def cos szó: szomszédos befogó : átfogó
- def tg szó: szemközti : szomszédos befogó
- tévhit 2: Nagyobb háromszögben nagyobb a sin 30°?
- cáfolat 2: Nem: az arány nem függ a mérettől

### Adatok
<!-- forrás (az alábbiakra): saját számolás. A 2. lépés háromszögének szöge. sin 30° = 0,5 pontosan (a lecke számolja és ellenőrzi). -->
- alapszög: 30°
- sin 30 értéke: 0,5

## 3. Egységnyi átfogó: az egységkör
Legyen az átfogó **1**! Ekkor `sin α = a/1 = a` és `cos α = b`: ==a szinusz és a koszinusz maga a két befogó==. Tegyük a háromszöget az **egységkörbe** (az origó körüli 1 sugarú körbe): a P pont `P(cos α; sin α)`. A Pitagorasz-tételből `sin^2 α + cos^2 α = 1`. Húzd a P pontot!

### Feliratok
- cím 3: Egységnyi átfogó: az egységkör
- egységkör def: egységkör: az origó körüli 1 sugarú kör
- P koordinátái: `P(cos α; sin α)`
- biz pit cím: Pitagorasz-tétel a háromszögre:
- biz pit: `sin^2 α + cos^2 α = 1^2`
- összeg sor: összeg: #
- tg sor: `tg α = (sin α)/(cos α)`

## 4. Pótszög: 90° − α
A derékszögű háromszög másik hegyesszöge `90° − α`, a **pótszög**. Az ő szemközti befogója ==épp α szomszédos befogója==, ezért `sin(90° − α) = cos α` és `cos(90° − α) = sin α`. Az egységkörben ez tükrözés az `y = x` egyenesre: a P pont két koordinátája helyet cserél.

### Feliratok
- cím 4: Pótszög: 90° − α
- tükörtengely: `y = x`
- pót 1: `sin(90° − α) = cos α`
- pót 2: `cos(90° − α) = sin α`
- pótszög felirat: `90° − α`
- pót sin felirat: `sin(90° − α)`
- pót cos felirat: `cos(90° − α)`
- tükrözés gomb: Tükrözés újra

## 5. Visszafelé: arányból szög
A „Veszélyes emelkedő” tábla száma az emelkedés mértéke. A {emelkedő} azt jelenti: 100 m vízszintes úton 8 m emelkedés, vagyis `tg α = 0,08`. Az arányból a **számológép** adja a szöget (SHIFT, tan): ==α ≈ {emelkedő szöge}==. Tévhit: a 100 % függőleges. Nem: `tg α = 1`, tehát `α = 45°`.

### Feliratok
- cím 5: Visszafelé: arányból szög
- tábla felirat: #
- emelkedő csúszka: emelkedő (%)
- 8 gomb: 8 %
- 100 gomb: 100 %
- vízszintes 100: 100 m
- emelkedés: # m
- számolás cím: a tábla jelentése
- tg sor 5: `tg α = #/100 = #`
- számológép: számológép
- shift gomb: SHIFT
- tan gomb: tan
- egyenlő gomb: =
- szög eredmény: `α #°`
- tévhit 5: A 100 %-os emelkedő függőleges?
- cáfolat 5: Nem: `tg α = 1`, tehát α = 45°

### Adatok
<!-- forrás (az alábbiakra): KRESZ – 1/1975. (II. 5.) KPM–BM együttes rendelet, 16. § (1) c): „a táblán levő szám a veszélyes
     útszakasz legnagyobb lejtésének, illetőleg emelkedésének a százalékos mértékét jelzi”.
     https://njt.jog.gov.hu/jogszabaly/1975-1-20-24 (megnyitva 2026-12-16). A rendelet NEM mondja ki, hogy a 100 m
     vízszintes vagy útmenti távolság; a lecke a matematikában és az útépítésben szokásos értelmezést használja
     (emelkedés : vízszintes távolság = tg α). Útmenti 100 m-rel sin α = 0,08, α ≈ 4,5886° – alig más.
     arctg 0,08 ≈ 4,5739° (a lecke számolja és ellenőrzi). -->
- emelkedő: 8 %
- emelkedő szöge: 4,57°

## 6. Tompaszög: tükrözzük a mellékszöget
Tompaszögnek nincs derékszögű háromszöge, mégis van szinusza! **Megállapodás** (definíció): `sin α = sin(180° − α)`, `cos α = −cos(180° − α)`. Az egységkörben ez ==a P pont két koordinátája==: a tükörkép magassága ugyanaz, a vetülete negatív. Így `cos 120° = {cos 120 értéke}`.

### Feliratok
- cím 6: Tompaszög: tükrözzük a mellékszöget
- szög csúszka 6: az α szög (0°–180°)
- mellékszög felirat: `180° − α`
- def 6 sin: `sin α = sin(180° − α)`
- def 6 cos: `cos α = −cos(180° − α)`
- def 6 tg: `tg α = (sin α)/(cos α)`
- hegyes: hegyesszög: `cos α > 0`
- tompa: tompaszög: `cos α < 0`
- derék: derékszög: `cos α = 0`
- tévhit 6: Tompaszögnek nincs szinusza?
- cáfolat 6: Van: a P pont magassága

### Adatok
<!-- forrás (az alábbiakra): saját számolás. cos 120° = −cos 60° = −0,5; tg 150° = −tg 30° ≈ −0,5774 (a lecke számolja és ellenőrzi). -->
- cos 120 értéke: −0,5
- tg 150 értéke: −0,5774

## 7. Háromszög területe két oldalból és a szögből
Két oldal: {a oldal} és {b oldal}, a közbezárt γ szöget te állítod. Melyik szögnél a legnagyobb a terület? Tippelj!

A magasság `m = b · sin γ`, tompaszögnél is, ezért ==`T = (a · b · sin γ)/2`==. A 30° és a 150° területe egyenlő: ==a tükörkép magassága ugyanaz==.

### Feliratok
- tipp kérdés 7: Melyik szögnél a legnagyobb a terület?
- tipp 7 a: kb. 60°-nál
- tipp 7 b: 90°-nál
- tipp 7 c: közel 180°-nál
- gamma csúszka: a közbezárt szög (γ)
- tükör gomb: tükrözd: 180° − γ
- oldal a 7: `a = #`
- oldal b 7: `b = #`
- magasság 7: `m = b · sin γ`
- tükörkép 7: tükörkép: ugyanaz a magasság
- képlet 7: `T = (a · b · sin γ)/2`
- terület most: `T #`
- táblázat cím: a terület (cm²) néhány szögnél
- biz 7 1: hegyesszögnél: `m = b · sin γ`
- biz 7 2: tompaszögnél: `m = b · sin(180° − γ)`
- biz 7 2b: `= b · sin γ`
- biz 7 3: `T = (a · m)/2`
- biz 7 3b: `= (a · b · sin γ)/2`

### Adatok
<!-- forrás (az alábbiakra): kitalált példa, saját számolás. T = 5 · 4 · sin γ / 2 = 10 · sin γ: 30° → 5, 60° → ≈ 8,66, 90° → 10, 120° → ≈ 8,66,
     150° → 5 (a lecke számolja és ellenőrzi). -->
- a oldal: 5 cm
- b oldal: 4 cm
- legnagyobb terület: 10 cm²
- terület 30 fokban: 5 cm²

## 8. Tévhit: kétszeres szög, kétszeres szinusz?
Sokan gondolják: a szinusz arányos a szöggel, `sin 60° = 2 · sin 30° = 1`. Pedig `sin 60° ≈ {sin 60 értéke}`. Ha arányos volna, `sin 180°` hatszor ekkora, 3 lenne – de a szinusz az egységkör egy pontjának magassága, ==legfeljebb 1==. Állítsd az α-t: a kétszeres szög szinusza mindig kisebb.

### Feliratok
- cím 8: Kétszeres szög – kétszeres szinusz?
- tévhit 8: `sin 60° = 2 · sin 30°`?
- cáfolat 8: Nem: `sin 60° ≈ 0,8660 ≠ 1`
- szög csúszka 8: az α szög
- kétszer sin: `2 · sin α`
- sin kétszer: `sin 2α`
- legfeljebb 1: a szinusz legfeljebb 1
- tg 90: `tg 90°`: nincs értelmezve, mert `cos 90° = 0`

### Adatok
<!-- forrás (az alábbiakra): saját számolás. sin 60° = √3/2 ≈ 0,8660 (a lecke számolja és ellenőrzi). -->
- sin 60 értéke: 0,8660

## 9. Összefoglalás
- Hasonló derékszögű háromszögekben az arányok csak a szögtől függnek: `sin α`, `cos α`, `tg α`.
- Egységkörben `P(cos α; sin α)`, és `sin^2 α + cos^2 α = 1`.
- Pótszög: `sin(90° − α) = cos α`. Mellékszög: `sin(180° − α) = sin α`, `cos(180° − α) = −cos α`.
- Arányból szög: számológép. Terület: ==`T = (a · b · sin γ)/2`==.

> megjegyzés: A 180°-on túli szögekkel emelt szinten vagy a hatosztályos gimnáziumban foglalkoztok.

### Feliratok
- össz egységkör: egységkör, 0°–180°
- össz def cím: derékszögű háromszögben
- össz pót cím: pótszög
- össz mellék cím: mellékszög (tompaszög)
- össz pit cím: Pitagorasz
- össz terület cím: terület két oldalból és a közbezárt szögből
- össz vissza: `tg α = 0,08 ⇒ α ≈ 4,57°`

<!-- Matematikai ellenőrzés (2026-12-16): minden kiírt érték a lecke kódjának számolása, L.checks() és
     MatText.check veti össze (QA: tools/qa_lesson.py). Ellenőrzött értékek (python3, math modul):
     arctg 0,25 = 14,0362°; sin 30° = 0,5; cos 30° ≈ 0,8660; tg 30° ≈ 0,5774; arctg 0,08 = 4,5739°;
     arcsin 0,08 = 4,5886°; cos 120° = −0,5; tg 150° ≈ −0,5774; sin 60° ≈ 0,8660;
     T = 10 · sin γ: 5; 8,6603; 10; 8,6603; 5 (γ = 30°, 60°, 90°, 120°, 150°).
     A 6. lépés definíció (megállapodás), nem tétel; a 3. lépés sin² + cos² = 1 bizonyítása a Pitagorasz-tételből
     hegyesszögre; tompaszögre a definícióból következik (a tükörkép koordinátái). A 8. lépés „mindig kisebb”
     állítása 0° < α ≤ 90° esetén igaz (sin 2α = 2 sin α cos α – ezt a lecke nem mondja ki, a csúszka mutatja). -->
<!-- kitalált példa: a rámpák (1.) és a háromszög oldalai (7.) kitalált, kerek számok. -->
<!-- Tanári megjegyzések: A tangens jele tg (a számológépen tan). A 2. lépés a hasonlóságra hivatkozik, nem
     bizonyít újra (matek 9–10/13). Az emelkedő értelmezése (vízszintes 100 m) a szokásos megállapodás; a KRESZ
     szövege csak „százalékos mértéket” mond (lásd az 5. lépés forrás-megjegyzését). A tábla rajza vázlat, nem a
     KRESZ 69. ábrájának pontos másolata. A szinuszgörbét és a radiánt a lecke szándékosan nem mutatja (4
     évfolyamos kerettanterv). -->
