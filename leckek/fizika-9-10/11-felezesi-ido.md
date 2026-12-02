# Mikor bomlik el ez az atom? – felezési idő, sugárzások
tantárgy: Fizika · évfolyam: 9–10. · témakör: 14. Környezetünk épségének megőrzése

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/fizika-9-10/11-felezesi-ido.md

  A modell (a panel is kimondja):
  - minden mag bomlási idejét a lecke előre „kisorsolja” (exponenciális eloszlás, rögzített kezdőérték,
    seed), ezért minden megnyitáskor ugyanaz a kép jön ki; az „Új sorsolás” gomb új sorozatot kér;
  - a bomlást a lecke gyorsítva játssza le (egy felezési idő ≈ 1,25 s);
  - a 7. lépés áthatolás-képe vázlat: a lapok vastagsága és a részecskék sebessége nem méretarányos;
    a gamma ólmon való átjutását a felezőréteg-vastagságból számolja (Co-60 gamma, kb. 1,2 cm ólom).
  - A 3 felezési idő utáni várható értéket (400 · 1/8 = 50), a 2 T utáni negyedet és a Tc-99m egy nap
    utáni maradékát (6,25 %) a lecke maga is kiszámolja, és piros sávval jelez, ha az itt írt érték eltér.
-->

## Közös

### Feliratok
- modell: modell
- vázlat: vázlat
- ép mag: ép mag
- bomlott mag: elbomlott
- tengely N: N (db)
- tengely t felezés: t (felezési idő)
- proton: proton
- neutron: neutron

### Adatok
- magok száma: 400
- felezési idők száma: 3
- várható maradék: 50

## 1. Tippelj: hány mag marad?
Itt {magok száma} egyforma radioaktív atommag van. Mindegyik egyszer elbomlik – de nem tudjuk, mikor.

A **felezési idő** (`T`) alatt a magok fele elbomlik. ==Hány mag marad {felezési idők száma} felezési idő múlva?== Tippelj előbb, utána a lecke lejátssza!

> megjegyzés: Előbb szavaztasd meg az osztályt, csak utána kattints!

### Feliratok
- kérdés: 400 magból hány marad 3 T múlva?
- tipp 0: 0
- tipp 50: kb. 50
- tipp 100: kb. 100
- tipp 200: kb. 200
- a tipped: a tipped
- maradt: maradt
- várható: várható érték
- eltelt idő: eltelt idő

## 2. Mi van az atommagban?
Az atommag **protonokból** és **neutronokból** (nukleonokból) áll. A protonok száma dönti el, melyik elemről van szó: a szénnek 6 van.

A neutronok száma eltérhet – ezek az **izotópok**. A szén-12 stabil, ==a szén-14 radioaktív==: felezési ideje {C-14 felezési ideje}.

> megjegyzés: A nukleonokat az erős magerő tartja össze, a protonok taszítása ellenére.

### Feliratok
- szén-12: szén-12
- szén-14: szén-14
- c12 összetétel: 6 proton + 6 neutron
- c14 összetétel: 6 proton + 8 neutron
- stabil: stabil
- radioaktív: radioaktív
- azonos elem: ugyanaz az elem: 6 proton

### Adatok
- C-14 felezési ideje: 5730 év

## 3. Egyetlen mag: senki sem tudja, mikor
Nézz 12 egyforma magot! Az egyik rögtön elbomlik, a másik 3 felezési időt is kibír. ==A bomlás véletlen.==

A mag nem „öregszik”: amelyik még ép, annak a következő felezési idő alatt mindig {bomlás esélye T alatt} az esélye a bomlásra – akár most keletkezett, akár régóta él.

### Feliratok
- egy mag cím: 12 egyforma mag
- ez a mag: ez a mag
- még ép: még ép
- új sorsolás: Új sorsolás
- esély kártya: A következő T alatt elbomlik
- fiatal mag: most keletkezett mag
- öreg mag: 2 T óta élő mag
- nincs öregedés: nincs öregedés!

### Adatok
- bomlás esélye T alatt: 50 %

## 4. Sok mag: a felezési idő
Egy mag kiszámíthatatlan, ==sok mag viszont szabályosan fogy==: minden felezési idő alatt a felére.

képlet: N = N_0 * (1/2)^(t/T)

`N_0` a kezdeti, `N` a megmaradt magszám, `t` az eltelt idő. Kevés magnál nagyobb az eltérés!

### Feliratok
- Tc-99m: Tc-99m
- I-131: I-131
- Rn-222: Rn-222
- Cs-137: Cs-137
- C-14: C-14
- U-238: U-238
- indít: Indít
- megállít: Megállít
- előről: Előről
- magszám csúszka: Magok száma
- tengely t óra: t (óra)
- tengely t nap: t (nap)
- tengely t év: t (év)
- tengely t milliárd év: t (milliárd év)
- képlet szerint: képlet szerint
- szimuláció: szimuláció

### Adatok
- Tc-99m felezési ideje: 6,0 óra
- I-131 felezési ideje: 8,0 nap
- Rn-222 felezési ideje: 3,8 nap
- Cs-137 felezési ideje: 30 év
- U-238 felezési ideje: 4,5 milliárd év
<!-- forrás (az alábbiakra): felezési idők kerekítve – Tc-99m 6,01 óra, I-131 8,02 nap, Rn-222 3,82 nap,
     Cs-137 30,1 év, C-14 5730 ± 40 év, U-238 4,47 milliárd év (IAEA LiveChart of Nuclides / NNDC NuDat,
     lekérdezve: 2026-12-02) -->

## 5. Tévhit: két felezési idő után semmi?
„Ha `T` alatt a fele elbomlik, újabb `T` alatt a másik fele is.” ==Nem így van!== A második felezési idő a *megmaradt* magok felét viszi el.

2 `T` után tehát negyed marad, 3 `T` után nyolcad. A görbe sosem éri el a nullát, csak egyre lassabban fogy.

### Feliratok
- tévhit: tévhit
- tévhit vonal: „2 T alatt mind elbomlik”
- valóság: valóság
- idő csúszka: Eltelt idő
- tévhit szerint: tévhit szerint
- valóban: valóban (modell)

### Adatok
- 2 T után maradó hányad: 1/4

## 6. Aktivitás: bomlás másodpercenként
Az **aktivitás** (`A`) megmutatja, hány bomlás történik másodpercenként. Egysége a **becquerel**: 1 Bq = 1 bomlás/s.

Kevesebb ép mag ritkábban „kattan”: ==az aktivitás is felezési időnként feleződik.==

> megjegyzés: Sugárzás körülöttünk is van: a tested aktivitása kb. {testünk aktivitása} (K-40, C-14), a pincékbe a talajból radon szivárog.

### Feliratok
- bomlások tengely: bomlás (db)
- bomlások felezésenként: bomlások felezési időnként
- villanás: egy bomlás = egy villanás

### Adatok
- testünk aktivitása: 8000 Bq
<!-- forrás: felnőtt (70 kg) testében kb. 4400 Bq K-40 és kb. 3700 Bq C-14 (pl. Health Physics Society,
     „Radioactivity in the human body”; lekérdezve: 2026-12-02) – kerekítve, tájékoztató érték -->

## 7. Alfa, béta, gamma: mi állítja meg?
Az **alfa** héliummag (2 proton + 2 neutron), a **béta** elektron, a **gamma** nagy energiájú elektromágneses sugárzás.

Az alfát egy papírlap, a bétát néhány mm alumínium megállítja. ==A gammát csak vastag ólom gyengíti erősen.== Kapcsold be a lapokat!

> megjegyzés: Sugárvédelem: távolság, rövid idő, árnyékolás.

### Feliratok
- alfa: alfa
- béta: béta
- gamma: gamma
- forrás: sugárforrás
- detektor: detektor
- papír: papír
- alumínium: alumínium
- ólom: ólom
- papír gomb: Papír
- alumínium gomb: Alumínium
- ólom gomb: Ólom
- átjut: átjut
- elnyelődik: elnyelődik
- gyengül: gyengül, átjut

### Adatok
- alumínium vastagsága: 5 mm
- ólom vastagsága: 2 cm
- ólom felezőrétege gammára: 1,2 cm
<!-- forrás: Co-60 gamma (1,17 és 1,33 MeV) ólomra vonatkozó felezőréteg-vastagsága kb. 1,2 cm
     (sugárvédelmi táblázatok, pl. NIST XCOM tömeggyengítési együtthatóiból számolva, ρ_Pb = 11,35 g/cm³;
     lekérdezve: 2026-12-02). A béta hatótávolsága alumíniumban energiától függ: néhány MeV-es bétánál
     néhány mm. -->

## 8. Orvosi nyomjelzés
A **Tc-99m** gammasugárzó izotóp. Egy hordozó molekulához kötve juttatják a vérbe, és pl. a csontokban dúsul; a gammakamera kívülről „lefényképezi”.

Felezési ideje csak {Tc-99m felezési ideje}: ==egy nap múlva már csak {Tc-99m maradéka egy nap után} marad belőle.==

> megjegyzés: A gammasugárzás nem teszi radioaktívvá, amin áthalad. Kivétel a neutronsugárzás: az aktiválhat.

### Feliratok
- gammakamera: gammakamera
- beteg: vizsgálat
- óra csúszka: Eltelt idő
- maradék cím: Mennyi maradt az izotópból?

### Adatok
- vizsgálat utáni idő: 24 óra
- Tc-99m maradéka egy nap után: 6,25 %

## 9. Összefoglaló
- Az atommag protonokból és neutronokból áll; az izotópok neutronszáma eltér.
- Egy mag bomlása véletlen, nincs „öregedés”.
- ==Felezési időnként a magok száma és az aktivitás is feleződik.==
- Alfát papír, bétát alumínium, gammát ólom állít meg.

> megjegyzés: A maghasadásnál a nehéz mag kettéválik, a fúziónál könnyű magok egyesülnek – mindkettő energiát szabadít fel.

### Feliratok
- össz mag: proton + neutron
- össz véletlen: véletlen, nincs öregedés
- össz felezés: felezési időnként fele
- össz árnyékolás: papír · alumínium · ólom

<!-- Fizikai ellenőrzés (Pythonnal és a lecke L.checks()-ével, 2026-12-02):
  - N = N_0 · (1/2)^(t/T): 400 → 200 → 100 → 50 (1, 2, 3 T); a lecke seedjével (1061157) a szimulált 400
    magból 202 → 100 → 51 marad – a „kb. 50” a várható érték, a szórás ≈ √(400 · 1/8 · 7/8) ≈ 6,6.
  - Bomlási idő: τ = −ln(1 − u) / ln 2 (felezési időben), u egyenletes [0; 1) – exponenciális eloszlás,
    emlékezet nélküli: P(a következő T alatt bomlik | eddig ép) = 1/2, az eddigi kortól függetlenül.
  - Aktivitás: A = ln 2 / T · N; a felezési időnkénti bomlásszám N_0 / 2, N_0 / 4, … (200, 100, 50, 25 várható).
  - Tc-99m: 24 óra / 6 óra = 4 felezés → 1/16 = 6,25 %; I-131: (1/2)^(24/192) ≈ 91,7 %; Cs-137: ≈ 100 %.
  - Gamma ólmon: (1/2)^(2 / 1,2) ≈ 31 % jut át (Co-60, keskeny nyaláb, modell).
-->

<!-- Szakmai ellenőrzés: sugárvédelmi szakember (lektor), dátum: –, ajánlás verziója: – (még nincs lektorálva) -->
