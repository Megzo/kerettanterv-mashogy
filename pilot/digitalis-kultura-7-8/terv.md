# Pilot: Digitális kultúra 7–8. (általános iskola) – a leckesor terve

tantárgy: Digitális kultúra · évfolyam: 7–8.

Forrás: [`kerettanterv/digitalis-kultura/7-8.md`](../../kerettanterv/digitalis-kultura/7-8.md) és
[`_bevezeto-5-8.md`](../../kerettanterv/digitalis-kultura/_bevezeto-5-8.md) (NAT 2020, általános iskola, Oktatási
Hivatal, letöltve 2026-11-12; 9 témakör, 68 óra). Az idézőjeles kerettanterv-sorok szó szerint onnan valók, a forrás
elírásaival együtt (7.2). A zárójeles szám (pl. „(8.)”) jelzi, ha az idézet nem a lecke fő témaköréből jön. A
lecke-formátum: [`leckek/SZERZODES.md`](../../leckek/SZERZODES.md) – az 1–10., a 16., a **19.** (Digitális kultúra
5–6.) és a **28.** (Digitális kultúra 7–8.) fejezet.

> A felhasználó a terv írásakor nem volt elérhető. A döntéseket indoklással rögzítjük (**Döntés:** jelölés), hogy
> átnézéskor egyenként felülbírálhatók legyenek. A tényadatok státusza: *(ellenőrizve)* – elsődleges vagy hivatalos
> forrásban megnézve **2026-12-08**-án; *(részben)* – másodlagos forrás vagy keresési összefoglaló, gyártáskor nyisd
> meg az elsődlegeset; *(ellenőrizendő)* – nincs megerősítve: a lecke csak forrással írhatja ki, különben kihagyja;
> *(modell)* – a lecke didaktikus modellje; *(kitalált példa)* – szemléltető adat, a `.md`-ben is így jelölve;
> *(számolt)* – a terv Pythonnal kiszámolta (a számolás a briefben). **A brief nem megbízható forrás**
> (`pilot/EJSZAKAI-GYARTAS.md`, 7. tanulság; a magyar 7–8-ban három kitalált név csúszott be): a leckeügynök minden
> tényt és nevet maga ellenőriz, és az eltérést a jelentésében jelzi.

> **Kapcsolat a meglévő sorozatokkal.** A **Digitális kultúra 5–6.** (17 lecke, `leckek/digitalis-kultura-5-6/`) ennek
> az előzménye, és ugyanazokat a `Dig…` modulokat használja. A kész témákat a 7–8. **nem ismétli**, hanem a 7–8. szinten
> folytatja, és egy `> megjegyzés:`-ben hivatkozik rájuk („dk 5–6/NN”):
>
> | dk 5–6 | ott | itt (7–8.) |
> |---|---|---|
> | 01 algoritmus, 02 ciklus, 03 elágazás | szekvencia, számlálós ciklus, ha–különben | felezés és lépésszám (01), összetett feltétel és végtelen ciklus (01), típusalgoritmusok listán (02) |
> | 04 változó | változó, szám/szöveg, esemény | lista mint összetett adat (02), eljárás paraméterrel, függvény (03), objektum saját változóval, üzenet (04) |
> | 07 szenzor, 08 vonalkövető, 09 labirintus | egy szenzor, küszöb, cikázás, arányos kormányzás, tesztelés | állapotgép több szenzorral (06), mérési napló, kalibrálás, átlagolás (07) |
> | 05 csomagok | csomag, cím, felhő, jogosultság | titkosítás, kulcscsere, ki látja a tartalmat (05) |
> | 06 jelszó | próbálgatás, hossz, kétlépcsős azonosítás | a titkosítás kulcsa nem jelszó (05: egy mondat) |
> | 10 formázás, 11 dokumentum, 12 bemutató | rétegek, stílus, kép, elválasztás, olvashatóság, „animáció mértékkel” | szerkezet és jelölőnyelv, újratördelés, formátum, kódolás (08); kulcskocka, időzítés, interaktív bemutató (09) |
> | 13 pixel | raszter, vektor, RGB, felbontás | görbe, csomópont, csomópontművelet (10) |
> | 14 hang-videó (7. lépés: „csak a változást”) | mintavétel, fájlméret | veszteségmentes és veszteséges tömörítés, újratömörítés (17) |
> | 15 lábnyom (4. lépés: egyszerű ajánló; 7. lépés: „ha online bántanak”) | profil, kedvelés, bántalmazás négy lépése | együttes szűrés, buborék, figyelem (14); kép jogai, továbbküldési lánc, szemlélő (16) |
> | 16 álhír | keresés, ellenőrzés | gépi szöveg hitelessége (15) |
> | 17 számítógép | bit, bájt, betűkód | UTF-8 és kódolási hiba (08), tömörített bájtok (17) |
>
> Más sorozatok: a **matematika 5–6/17** (átlag, módusz, medián), **matematika 7–8/13** (diagramtípusok, „együtt nő ≠
> okozza”) és **matematika 9–10/14** (levágott tengely, középértékek) már tanítja a grafikonolvasást és a statisztikát –
> a táblázatkezelés-leckék (11–13) ezért **a táblázatkezelő saját mechanizmusára** épülnek (cellahivatkozás, másolás,
> függvény mint gép, rendezés, szűrés, szimuláció soronként, diagram a kijelölt tartományból), és a matekleckékre csak
> hivatkoznak. A **matematika 7–8/06** („Honnan tudja a bűvész…”) algebrai trükk – a 01 bináris keresése más. A
> **termeszettudomány 5–6/07** 7. lépése (GPS) és a **földrajz 7–8/01** (műholdkép) a térinformatikát érinti (7.1).
> A **fizika 9–10/09** (rádióhullám, wifi) a vezeték nélküli átvitelt fedi.

## 0. Döntések (átnézendő)

1. **Döntés: 17 lecke** (a 14–17 felső határa), óraszám-arányosan: 68 óra / 17 = 4 óra leckénként.

   | Témakör (óra) | Leckék | Óra/lecke |
   |---|---|---|
   | 1. Algoritmizálás és blokkprogramozás (15) | 01, 02, 03, 04 | 3,75 |
   | 2. Online kommunikáció (4) | 05 | 4 |
   | 3. Robotika (8) | 06, 07 | 4 |
   | 4. Szövegszerkesztés (8) | 08 (+16: forrás, hivatkozás) | 8 |
   | 5. Bemutatókészítés (6) | 09 | 6 |
   | 6. Multimédiás elemek készítése (6) | 10 (+17: veszteséges tömörítés) | 6 |
   | 7. Táblázatkezelés (12) | 11, 12, 13 (+07: mérési napló) | 4 |
   | 8. Az információs társadalom, e-Világ (5) | 14, 15, 16 | 1,7 |
   | 9. A digitális eszközök használata (4) | 17 (+08: kódolás) | 4 |

   A 8. témakör **felülsúlyozott** (3 lecke 5 órára): itt a legnagyobb a belátás és a korosztály biztonsága szempontjából
   a legfontosabb (ajánló és függőség, gépi szöveg, kép és zaklatás). A 4–5. alulsúlyozott: óráik nagy része gyakorlás a
   valódi programban (a „Javasolt tevékenységek” szinte mind dokumentumkészítés); a mögöttes mechanizmus egy-egy leckében
   elfér.
2. **Döntés: 13–14 évesek, `"maxWords": 50`** (5–6.-ban 45). Egy lépés egy gondolat; a kerettanterv „Fogalmak” szava
   első előfordulásakor **félkövér**, egy mondattal. Angol szakszó vagy formátumnév (HTML, PDF, ZIP, UTF-8) a panelen is
   állhat, egyszer, zárójelben vagy magyarázva – ez az egyetlen nyelvi enyhítés az 5–6.-hoz képest.
3. **Döntés: egy új modul, három bővítés** (4. fejezet), mindegyiknek pontosan egy gazdája:
   - **`DigSheet`** (új) – táblázatrács cellahivatkozással, képletkiértékelővel, másolással, rendezéssel, szűréssel;
     gazda: **11**; felhasználó: 07, 12, 13.
   - **`DigBlock` v1.2** – lista, számlálós ciklus változóval, egészrész, függvény (visszaadott érték), szöveges
     kódnézet, és a dk 5–6 nyitott igényei; gazda: **02**; felhasználó: 01, 03, 06, 07.
   - **`DigRobot` v1.2** – teremfény a fényszenzorban, mérési napló, rajzréteg a padló és a robot közt, méretezés, a
     `fromProg` javítása; gazda: **07**; felhasználó: 03, 06.
   - **`DigBlock` v1.3** – párhuzamos szálak, klón, üzenet, objektumonkénti változó; gazda: **04**, amely a sorozat
     **utolsó** DigBlock-leckéje, így a v1.2 és a v1.3 nem keveredik a többi leckében.

   **A dk 5–6 leckéi nem frissülnek** (bennük a v1.1 marad); a bővítés visszafelé kompatibilis, a régi hívások ugyanazt
   a képet adják.
4. **Döntés: fogalom, nem kezelés** (a 19. fejezet elve). Nincs menüút, gyorsbillentyű, valódi program képernyőképe.
   A táblázatkezelő **semleges** rács (betűs oszlopfej, számozott sor, szerkesztőléc), márkajel és programnév nélkül.
   A függvények a magyar nyelvű táblázatkezelők közös nevével jelennek meg (`SZUM`, `ÁTLAG`, `MIN`, `MAX`, `DARAB`,
   `DARABTELI`, `HA`), pontosvesszős paraméterlistával és tizedesvesszővel; a panel egyszer kimondja: „A te programodban
   a nevek és a jelek kicsit eltérhetnek.” (4.2, DigSheet; 5. fejezet 6.)
5. **Döntés: „eltérő platform” = szöveges kódnézet.** A sávbevezető szerint a tanulók „megismerkednek az 5–6.
   osztályban tanulttól eltérő platformmal is”. A lecke nem utánoz valódi környezetet; a `DigBlock.text(P, {style:
   'kód'})` ugyanazt a programot szöveges, behúzásos, magyar kulcsszavas alakban mutatja (03, 8. lépés; 01-ben
   választható). Valódi programozási nyelv neve a vásznon nincs, a tanári megjegyzésben semlegesen lehet.
6. **Döntés: a mesterséges intelligencia egy leckét kap (15), és csak szóstatisztikát mutat.** A kerettanterv 7–8.
   nem nevezi meg az MI-t; az „információs társadalom … várható jövőjét” és az e-Világ etikai kérdéseit viszi tovább. A
   telefon szójóslása egy saját, kis szövegből számolt kétszavas statisztikával teljesen becsületesen megmutatható; a
   nagy nyelvi modellekről egy óvatos mondat szól (5. fejezet 4.). Osztályozó tanítása (`../iskola/informatika-mnist.html`
   ötlete): tartalék (7.3).
7. **Döntés: a tömörítés egy leckében** (17): veszteségmentes és veszteséges, a „miért nem tömörítem újra?” kérdés
   köré. A 9. témakör fő mechanizmusa, és a 6. témakör „digitális kép, videó” felét is viszi.
8. **Döntés: szerzői jog, képmás és online zaklatás egy leckében** (16), egyetlen kitalált történet (egy osztálytárs
   fotójából mém lesz) köré. A kép „három jogát” (az alkotóé, a rajta szereplőé, és a diáké, hogy nemet mondjon) és a
   továbbküldési láncot egyszerre mutatja. Jogi tanácsot nem ad; a jogszabályhely csak a tanári megjegyzésben áll,
   gyártáskor a hatályos szöveggel ellenőrizve.
9. **Döntés: lektor.** Kötelező (`"review": ["online biztonság"]`): **14** (ajánló, függőség) és **16** (kép, zaklatás,
   segítségkérés; ajánlott mellé jogász is). Ajánlott: **05** (titkosítás – informatikus/biztonsági szakember) és **15**
   (MI – informatikus). A 16 a 4. körben készül, hogy a hangnem korán visszajelzést kapjon.
10. **Döntés: kimarad** (7.1): a 3D megjelenítés és a térinformatika (tartalék 7.3/1 – a földrajz 7–8/01 és a
    termtud 5–6/07 részben fedi), az információs társadalom múltja mint önálló lecke (projektmódszeres tevékenység),
    a mobil operációs rendszerek és a hibajelzések értelmezése (gyakorlat).
11. **Döntés: slugok** a repóban egyediek (a 292 meglévővel összevetve 2026-12-08-án; QA-mappa `build/qa/<slug>/`).

---

## 1. Bevezető

A sorozat **17 leckéje** a 13–14 éveseknek szól. A mérce a kerettantervé. A sávbevezető: „A 7–8. évfolyam tananyaga
szervesen kapcsolódik az 5–6. évfolyam tananyagához, annak spirális-teraszos logikát követő mélyítése, bővítése.” Új
elem: „az adatok táblázatos elrendezése, vektorgrafikus ábrák beillesztése, valamint kitekintés a webes dokumentumok
világába”; „új témakörként jelenik meg a táblázatkezelés, amely alapszinten ugyan, de kerek egészet alkot”; „A 8.
osztály végére a blokkprogramozás mint algoritmizálási, kódolási eszköz lezárásra kerül.” A `_bevezeto-5-8.md`
szerint pedig „nem a technikai újdonságokra kell helyezni a hangsúlyt, hanem az „okos eszközök” „okos használatára””.

A ritmus a dk 5–6-é: **Tippelj! → kipróbálom → magyarázat**. A 7–8. többlete: a diák **mér és számol** (hány kérdés,
hány bájt, hány nap), és **szándékosan elront** valamit (végtelen ciklus, rossz kezdőérték, elcsúszó hivatkozás,
egy oszlop rendezése), hogy a hiba mechanizmusa látsszon.

Formátum: 1920×1080-as színpad, 8–9 lépés, világos papírháttér, panel lépésenként **legfeljebb 50 szó**, az utolsó
lépés összefoglaló **képben** (a kulcsvizuál kicsiben vagy `TortCards`).

### Hol ad egy animáció *valódi* belátást ebben a tárgyban (7–8.)?

1. **A hatékonyság látszik.** A felezés 10 kérdéssel talál meg egy számot 1000 közül; a csúszkán N nő, a kérdések
   száma alig (01). Egy saját blokk egyetlen javítása minden házat megjavít (03).
2. **A gép egyszerre egy dolgot lát.** A lista elemein végigfutó „reflektor” és a „bajnok” változó (02); a robot egy
   mérési számot (06, 07); a táblázat cellája a hivatkozott cellát (11).
3. **Másolás = szabály, nem szám.** A lemásolt képlet nyilai együtt csúsznak, a `$` horgonyt vet (11); egy sor képlete
   lemásolva egy egész járványgörbét rajzol (13).
4. **A hiba mechanizmusa.** Egy oszlop rendezése szétkeveri a sorokat (12); a 0 kezdőérték elrontja a maximumot
   fagyban (02); a fix küszöb a világosabb teremben elveszíti a vonalat (07); a rossz kódtábla „Ã¡”-t ír (08).
5. **Becsületes modell, kimondott határ.** A szójóslás egy kis szövegből számolt táblázat, nem „gondolkodás” (15); az
   ajánló egy hasonlósági szám, nem „ismer téged” (14); a véletlen bájtokat semmi sem tömöríti (17).
6. **Egy kép útja.** A továbbküldési fa két lépésben nő, minden „nem küldöm tovább” egy egész ágat levág (16).

### Mit hagyunk ki?

- **Szoftverkezelést** (menük, valódi programok felülete) – a tanár a saját programjában tanítja.
- **Valódi eszközt, valódi szolgáltatást**: nincs valódi robot, közösségi oldal, videómegosztó, üzenetküldő, kereső,
  nyelvi modell neve vagy képe; minden kitalált, semleges felület (DigUI).
- **Projekt- és csoportmunkát** mint tevékenységet (a közös munka eszközeit a 16 és a 08 egy-egy mondatban említi).
- **3D és térinformatika**, **az információs társadalom múltja** önálló leckében (7.1, 7.3).

### Célcsoport

13–14 évesek. Panel ≤ 50 szó, rövid mondatok, tegező, kérdező hang. Gépre nem mondunk emberi igét: a program
**végrehajt, összehasonlít, számol**; az ajánló **sorba rendez**; a nyelvi modell **a valószínű folytatást választja** –
nem „tud”, „gondol”, „akar”, „hazudik”.

---

## 2. A leckék

| # | slug | fő kérdés – téma („wow”) | témakör | modulok | nehézség |
|---|---|---|---|---|---|
| 01 | `01-binaris-kereses` | Hány kérdésből találod ki a gondolt számot? – felezés, lépésszám, végtelen ciklus | 1 | DigBlock v1.2, TtTipp, MatChart | 2 |
| 02 | `02-tipusalgoritmusok` | Hogyan találja meg a gép a legnagyobbat, ha egyszerre csak egy számot lát? – lista, összegzés, megszámlálás, maximumkiválasztás, eldöntés | 1 | **DigBlock v1.2 gazda**, TtTipp, TortCards | 3 |
| 03 | `03-eljaras` | Hány blokkból rajzolsz meg egy egész utcát? – eljárás, paraméter, függvény, lépésenkénti finomítás | 1 | DigBlock v1.2, DigRobot v1.2, MatGraf, TtTipp | 2 |
| 04 | `04-klonok` | Hogyan esik egyszerre ötven hópehely egyetlen programból? – objektum, klón, esemény, üzenet, animáció | 1 (+3) | **DigBlock v1.3 gazda**, TtTipp | 3 |
| 05 | `05-titkositas` | Hogyan beszél titokban két ember, aki még sosem találkozott? – titkosítás, kulcs, kulcscsere, lakat a böngészőben | 2 (+8) | DigUI, DigBit, TtTipp | 3 |
| 06 | `06-allapotgep` | Miért akad el a robot a sarokban? – több szenzor, állapot, eseményvezérlés | 3 (+1) | DigRobot v1.2, DigBlock v1.2, MatGraf, TtTipp | 2 |
| 07 | `07-kalibralas` | Miért téved a robot a másik teremben? – mérési napló, kalibrálás, küszöb az adatokból | 3 (+7) | **DigRobot v1.2 gazda**, DigBlock v1.2, DigSheet, BioPlot, TtTipp | 3 |
| 08 | `08-weblap` | Ki tördeli a weblapot a telefonodon? – dokumentumszerkezet, jelölőnyelv, stílus, formátum, kódolás | 4 (+9) | DigDoc, DigUI, DigBit, TtTipp | 3 |
| 09 | `09-animacio` | Hány dia kell egy hárommásodperces mozgáshoz? – kulcskocka, időzítés, automatikus és interaktív bemutató | 5 | DigDoc, MatGraf, BioPlot, TtTipp | 2 |
| 10 | `10-bezier` | Hogyan rajzol a gép tökéletes ívet négy pontból? – vektorgrafika, görbe, csomópont, csomópontműveletek | 6 | DigPixel, TtTipp | 2 |
| 11 | `11-cellahivatkozas` | Miért romlik el a képlet, ha lemásolom? – cella, képlet, relatív és abszolút hivatkozás | 7 | **DigSheet gazda**, TtTipp | 3 |
| 12 | `12-rendezes-fuggveny` | Miért keveredtek össze a nevek és a pontszámok? – rendezés, szűrés, függvény, adattípus | 7 | DigSheet, MatChart, TtTipp, TortCards | 2 |
| 13 | `13-szimulacio` | Hány nap alatt tudja meg az egész iskola? – szimuláció és diagram táblázatban | 7 | DigSheet, MatChart, TtTipp | 2 |
| 14 | `14-ajanlo` | Miért pont ezt ajánlja következőnek? – ajánlórendszer, buborék, figyelem, függőség | 8 | DigUI, MatChart, TtTipp | 3 |
| 15 | `15-szojoslas` | Honnan tudja a telefon, mi lesz a következő szavad? – szóstatisztika, nyelvi modell, hitelesség | 8 (+4) | DigUI, MatChart, TtTipp, TortCards | 2 |
| 16 | `16-mem` | Szabad-e mémet csinálni az osztálytársad fotójából? – szerzői jog, képmás, Creative Commons, online zaklatás | 8 (+4, +5, +2) | DigUI, MatGraf, TtTipp, TortCards | 3 |
| 17 | `17-tomorites` | Ha a tömörítő kisebbé teszi a fájlt, miért nem tömörítem újra és újra? – veszteségmentes és veszteséges tömörítés | 9 (+6) | DigPixel, DigBit, TtTipp | 3 |

Nehézség = gyártási nehézség: 1 = egy fő vizuál; 2 = kész modulokra épülő szimuláció vagy új interakció; 3 = új modul
vagy bővítés, összetett szimuláció, kényes tartalom. Vastagon: ott épül a modul (4.4: a gazda megy előre).

Témakörönként (elsődleges → lecke): 1 (15) → 01, 02, 03, 04 · 2 (4) → 05 · 3 (8) → 06, 07 · 4 (8) → 08 · 5 (6) → 09 ·
6 (6) → 10 · 7 (12) → 11, 12, 13 · 8 (5) → 14, 15, 16 · 9 (4) → 17.

**Lektort kér** (`"review"` a specben):

| Lecke | Lektor | Mi miatt |
|---|---|---|
| **14** (kötelező) | online gyermekvédelmi / médiaértési szakember | függőség, figyelemgazdaság, a hangnem (nem ijesztget, nem moralizál), beállítási tanácsok |
| **16** (kötelező) | online gyermekvédelmi szakember; ajánlott: jogász | zaklatás ábrázolása, szemlélő, segítségkérés; képmás és szerzői jog leegyszerűsítése |
| 05 (ajánlott) | informatikus / adatbiztonsági szakember | a kulcscsere-analógia határai, a „lakat” és a végpontok közötti titkosítás állításai |
| 15 (ajánlott) | informatikus (nyelvtechnológia) | a „nagy nyelvi modell ugyanígy, csak…” mondat pontossága |

---

## 3. Briefek

Minden brief tartalma: **Fejléc** (metaadat, spec) · **Tanulási cél** (kerettanterv, szó szerint) · **Tévhitek** ·
**Kulcsvizuál** · **Lépésvázlat** (8–9 lépés, az utolsó összefoglaló) · **Tippelj előbb!** · **Interaktív** ·
**Adatok** (a `### Adatok` rétegbe, forrással, státusszal) · **Modulok** · **Ne ismételd** · **Buktatók** · **Lektor**.

Közös minden briefben:

- **Fejléc:** `tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: N. <a kerettanterv témakörének címe>` – a címek
  szó szerint (`kerettanterv/temakorok.json`): 1. Algoritmizálás és blokkprogramozás · 2. Online kommunikáció · 3.
  Robotika · 4. Szövegszerkesztés · 5. Bemutatókészítés · 6. Multimédiás elemek készítése · 7. Táblázatkezelés · 8. Az
  információs társadalom, e-Világ · 9. A digitális eszközök használata. Spec: `"maxWords": 50`; valódi adatnál
  `"sources": true`; `Lesson.create({resetCtx: true, pillB: true, …})`.
- **Tippelj!** – a `TtTipp`-pel, a tipp rögzül, utána jön a válasz; QA-állapot `tipp-jó`, `tipp-rossz`. **Lépésenként
  egy tipp** (a TtTipp korlátja, magyar 7–8 METRIKAK).
- **Tévhit-lépés** – a vászon *cáfolja* (lefuttatva, ellenpéldával), nem csak kimondja.
- **Interaktív** – a modellt mozgatja; az állapot a lépésindexből, `L.st`-ből és a csúszkából számolható (visszafelé
  is); az `enter()` visszaállítja. Programleckében QA: `fut-közben`, `fut-vége` (+ `korlát`, `hibás-program`, ahol van).
- **Bélyegek:** „modell”, „kitalált”, „lassítva”, „egyszerűsítve”, „sematikus”; a valódi programokra utaló ábrán „a te
  programodban másképp néz ki”.
- **Biztonsági mondat** (05, 14, 15, 16): „Szólj egy felnőttnek, akiben megbízol.” A 16-ban a Kék Vonal is (5. fejezet).

Hivatkozások: „dk 5–6/NN”, „matek 7–8/NN”, „matek 9–10/NN”, „fiz 7–8/NN”, „föld 7–8/NN”, „termtud 5–6/NN” – a
`leckek/<tárgy>-<sáv>/NN-…` leckék.

### 01 · `01-binaris-kereses` – Hány kérdésből találod ki a gondolt számot?

- **Fejléc:** `témakör: 1. Algoritmizálás és blokkprogramozás`. Spec: `"maxWords": 50`.
- **Tanulási cél:**
  - „egyszerű algoritmusokat elemez és készít”;
  - „a probléma megoldásához vezérlési szerkezetet (szekvencia, elágazás és ciklus) alkalmaz a tanult
    blokkprogramozási nyelven”;
  - „Elágazások, feltételek kezelése, többirányú elágazás, ciklusok”;
  - „Tesztelés, elemzés”; Fogalmak: „típusfeladatok, tesztelés, elemzés, hibajavítás”.
- **Tévhitek:**
  - „Ezer szám közül átlagosan 500 kérdés kell.” (Sorban kérdezve igen; felezve legfeljebb 10.)
  - „Kétszer annyi szám – kétszer annyi kérdés.” (Csak eggyel több.)
  - „A végtelen ciklus a gép hibája.” (A program feltétele sosem lesz hamis – a mi hibánk, és tesztelve megtalálható.)
  - „A felezés mindig működik.” (Csak rendezett adaton.)
- **Kulcsvizuál:** vízszintes számegyenes 1–1000 (rács ritkítva). Az „alsó” és a „felső” határ két kékeszöld
  zászló; a „tipp” cinóber nyíl középen. Minden válasz („nagyobb / kisebb”) után a kizárt rész elhalványul (α ≈ 0,2), a
  zászló átugrik. Balra a DigBlock-program fut; alatta a kérdésszámláló. Jobbra lent egy kis lépcső-diagram: N (10,
  100, 1000, 1 000 000) → kérdések száma.
- **Lépésvázlat:**
  1. *Tippelj!* „Gondoltam egy számot 1 és 1000 között. Legrosszabb esetben hány kérdésből találod ki, ha csak annyit
     mondok: nagyobb / kisebb / talált?” (500 körül / kb. 100 / kb. 10).
  2. Sorban kérdezve (**lineáris keresés**): 1? 2? 3? … – a program fut, a számláló pörög; a 737-hez 737 kérdés.
  3. **Felezés:** mindig a megmaradt rész közepét kérdezzük; a kizárt fél elhalványul. 737-hez 10 kérdés.
  4. A program: `alsó`, `felső`, `tipp` változó; `amíg alsó ≤ felső`; `tipp = egészrész((alsó + felső) : 2)`;
     háromirányú elágazás (talált / nagyobb / kisebb) – a **többirányú elágazás** egymásba ágyazott „ha–különben”.
  5. Hány kérdés? Csúszka: N = 10 … 1 000 000; a lépcső-diagram: minden duplázás csak +1 kérdés (2¹⁰ = 1024 ≥ 1000).
  6. *Tévhit-lépés:* „Egy apró javítás” – `alsó = tipp` (a `+ 1` nélkül). Futtatva a program a 999-nél beragad: a
     feltétel sosem hamis → **végtelen ciklus**, a lépéskorlát „végtelen ciklus?” jelzést ad. Lépésenként visszakövetve
     látszik, hogy az intervallum nem szűkül.
  7. Tesztelés szélső esetekkel: 1, 1000, 500, 501 – egy **teszttábla** (bemenet, várt, kapott, kérdések). A hibás
     változat az egyik szélen bukik, a jó mindegyiken átmegy.
  8. Csak rendezett adaton: névsor, szótár – egy rendezetlen listán a felezés téved (egy rossz zászló kizárja a
     keresettet).
  9. Összefoglaló képben: a két keresés kérdésszáma egymás mellett, és a négy szabály (rendezett, közép, kizár, szűkül).
- **Tippelj előbb!** 1. lépés (lásd fent); helyes: kb. 10.
- **Interaktív:** a diák a „nagyobb / kisebb / talált” gombokkal maga felel (a gép kérdez), vagy a gép játszik a lecke
  saját seedelt számával; az N-csúszka (5. lépés); a 6. lépésben a `+ 1` kapszula ki-be kapcsolható (`E.setArg`).
- **Adatok:** nincs mért adat. *(számolt)* N = 100 → 7, 1000 → 10, 1 000 000 → 20 kérdés legrosszabb esetben
  (⌈log₂(N + 1)⌉; Pythonnal szimulálva 1–100 közt max. 7, átlag 5,8; 1–1000 közt max. 10). A lecke számolja – a `.md`
  csak N-eket ad (`list`).
- **Modulok:** DigBlock v1.2 (`egészrész` blokk, `ha-különben` egymásba ágyazva, lépéskorlát), TtTipp, MatChart
  (lépcső: `ch.bars` vagy `ch.line`).
- **Ne ismételd:** dk 5–6/03 (feltétel, ha–különben alapjai), dk 5–6/09 (hibakeresés a labirintusban) – itt a
  lépésszám és a hatékonyság az új; matek 9–10/04 (duplázás, hatvány) – egy mondatnyi hivatkozás.
- **Buktatók:** a 6. lépés hibája **pontosan** reprodukálódjon (ellenőrizd, melyik célszámnál ragad be az `alsó =
  tipp` változat: egészrésszel csak a felső szélen; ha a választott hiba máshol is beragad, írd a teszttáblába). A
  „többirányú elágazás” ne igényeljen új blokkot. A „logaritmus” szó ne kerüljön a panelre (matek 9–10-es fogalom) –
  „ahányszor felezhető”.
- **Lektor:** nem kell.

### 02 · `02-tipusalgoritmusok` – Hogyan találja meg a gép a legnagyobbat, ha egyszerre csak egy számot lát?

- **Fejléc:** `témakör: 1. Algoritmizálás és blokkprogramozás`. **DigBlock v1.2 gazda** (4.2).
- **Tanulási cél:**
  - „adatokat kezel a programozás eszközeivel”; „megkülönbözteti, kezeli és használja az elemi adatokat”;
  - „Példák típusalgoritmus használatára”; „Az elemi adatok megkülönböztetése, kezelése és használata”;
  - tevékenység: „Típusalgoritmusok – összegzés, másolás, eldöntés, maximumkiválasztás – használatát igénylő
    programozási feladatok megoldása”;
  - „értelmezi az algoritmus végrehajtásához szükséges adatok és az eredmények kapcsolatát”.
- **Tévhitek:**
  - „A gép egyszerre átlátja az egész listát.” (Egy elemet olvas, összehasonlít, megjegyez.)
  - „A legnagyobb keresésekor a »bajnok« kezdhet 0-ról.” (Fagyban, csupa negatív hőmérsékletnél 0 lesz a „maximum”.)
  - „Az eldöntéshez végig kell nézni mindent.” (Az első találatnál megállhat.)
  - „Lista = sok változó.” (Egy név, sorszámozott elemekkel, hossza változhat.)
- **Kulcsvizuál:** a lista vízszintes dobozsor (index fölötte, érték benne); egy **reflektor** (fénykúp felülről)
  egyszerre egy elemet világít meg – a többi halvány. Mellette a „gyűjtő” változó dobozai (`összeg`, `darab`, `bajnok`)
  a `DigBlock.watch`-csal. A program balra fut. Adat: egy kitalált távolugró-verseny eredményei (8 név, 8 cm-érték), a
  7. lépésben egy kitalált januári hét reggeli hőmérsékletei (negatívak).
- **Lépésvázlat:**
  1. *Tippelj!* „A gép egyszerre csak egy számot lát. Hogyan dönti el, ki ugrott a legnagyobbat?” (mindet egyszerre
     összehasonlítja / sorban megy, és megjegyzi az eddigi legjobbat / rendezi őket, aztán az utolsó).
  2. A **lista**: egy név, sorszámozott elemek, hossz. **Elemi adat** (szám, szöveg, logikai) és összetett adat
     (lista) – egy mondat.
  3. **Összegzés:** `összeg = 0`, minden elemre `összeg = összeg + elem` – a doboz nő, a reflektor halad.
  4. **Megszámlálás:** „Hányan ugrottak 4 m fölött?” – `ha elem > 400 → darab + 1`.
  5. **Maximumkiválasztás:** a `bajnok` az **első elem**; ha a reflektor nagyobbat talál, csere (a régi kiugrik).
  6. *Tévhit-lépés:* ugyanaz a program `bajnok = 0`-val a januári hőmérsékleteken (−3, −7, −1…): az eredmény 0 °C,
     ami nincs is a listában. Javítás: az első elemmel kezdünk.
  7. **Eldöntés:** „Volt-e 5 m feletti ugrás?” – `amíg` ciklus, amely az első találatnál megáll; a lépésszámláló
     összeveti a végigolvasással.
  8. **Másolás:** új lista a régiből, elemenként átalakítva (cm → m, tizedesvesszővel) – a reflektor alatt a régi
     elem, a másik sorban az új.
  9. Összefoglaló képben: négy kártya (összegzés, megszámlálás, maximum, eldöntés + másolás) – mindegyiken a
     gyűjtőváltozó kezdőértéke és a ciklus magja.
- **Tippelj előbb!** 1. lépés; helyes: „sorban megy, megjegyzi az eddigi legjobbat”. (A 6. lépés tipp nélkül is
  meglepetés; ha ott is kell, **új lépésben**, mert lépésenként egy tipp.)
- **Interaktív:** a lista elemei kattintásra léptethetők (± 10 cm, a 6. lépésben ± 1 °C), a programok futnak,
  „egy lépés” gombbal; a 6. lépésben a kezdőérték kapszulája váltható (`0` ↔ `elem 1`).
- **Adatok:** *(kitalált példa)* 8 eredmény cm-ben (`list`, `"len": 8`, `"int": true`), 7 reggeli hőmérséklet °C-ban
  (`list`, mind negatív); a nevek kitalált keresztnevek (feliratok). A számolt eredményt (összeg, darab, maximum) a
  lecke írja ki – kézi eredmény nincs.
- **Modulok:** **DigBlock v1.2 (gazda)**, TtTipp, TortCards.
- **Ne ismételd:** dk 5–6/04 (változó, szavazógép) – itt a lista és a gyűjtő-minta új; matek 5–6/17 (átlag) – az
  átlag itt nem téma (csak egy megjegyzés: összeg : darab).
- **Buktatók:**
  - A lista 1-től indexelt (blokknyelvekben szokásos; 4.2) – a panel egyszer kimondja.
  - A reflektor és a `watch` ugyanabból a frame-ből dolgozzon (a v1.2 `assignAt` opciója, 4.2 – a dk 5–6/04 hibája:
    a változódoboz előre vált).
  - A gazda a jelentésében **futási próbát** ad a 01, 03, 06, 07 mintaprogramjára (a terv briefjeiből, a saját
    munkamappájában – a leckébe nem kerül rejtett tesztállapot).
- **Lektor:** nem kell.

### 03 · `03-eljaras` – Hány blokkból rajzolsz meg egy egész utcát?

- **Fejléc:** `témakör: 1. Algoritmizálás és blokkprogramozás`.
- **Tanulási cél:**
  - „Változók, értékadás. Eljárások, függvények alkalmazása”;
  - „Szekvencia, elágazások és ciklusok. Egyszerű algoritmusok tervezése az alulról felfelé építkezés és a
    lépésenkénti finomítás elvei alapján”;
  - „ismeri a kódolás eszközeit”; „Animáció, grafika programozása”;
  - tevékenység: „Projektmunkában egyszerű részekre bontott feladat elkészítése a részfeladatok megoldásával és
    összeállításával”; Fogalmak: „eljárás, függvény, kódolás, … grafika programozása”.
- **Tévhitek:**
  - „A hosszabb program a gondosabb.” (Az ismétlődő rész egy név alá kerül.)
  - „Egy saját blokk csak egyféle házat rajzol.” (A **paraméter** méretet, színt ad át.)
  - „Eljárás és függvény ugyanaz.” (Az eljárás csinál valamit, a függvény **értéket ad vissza**.)
  - „Ha a ház hibás, minden házat külön kell javítani.” (Egy helyen javítasz.)
- **Kulcsvizuál:** a dk 5–6/02 tollas robotja (DigRobot asztal, felülnézet) egy utcát rajzol: öt ház, különböző
  méretben. Bal oldalt két program egymás mellett: a „hosszú” (minden ház kiírva – a blokkszámláló több mint 100) és
  a „rövid” (`ház (méret)` saját blokk + ciklus). Lent a lépésenkénti finomítás fája (MatGraf): utca → ház → fal,
  tető, ablak.
- **Lépésvázlat:**
  1. *Tippelj!* „Hány blokk kell öt házhoz, ha minden lépést kiírunk?” (kb. 20 / kb. 50 / több mint 100) – a
     blokkszámláló a végén.
  2. Az ismétlődő rész felismerése: egy ház kiemelése keretben → **eljárás** (saját blokk): definíció és hívás.
  3. **Paraméter:** `ház (méret)` – ugyanaz az eljárás 40 és 80 egységgel; a paraméter a hívás idejére változó.
  4. Két paraméter: `ház (méret, tetőszín)`; a ciklusváltozó adja a méretet (növekvő házsor).
  5. **Felülről lefelé és alulról felfelé:** a fa kétféle bejárása – finomítás (utca → ház → ablak) és építkezés
     (ablak → ház → utca). Ez a projektmunka részekre bontása.
  6. *Tévhit-lépés:* az ablak eljárása hibás (fordítva fordul). Egy javítás – mind az öt ház helyes lesz; a hosszú
     programban öt helyen kellene.
  7. **Függvény:** `tetőmagasság (méret)` értéket ad vissza (`add vissza méret : 2`); a ház ezt használja. Az eljárás
     rajzol, a függvény számol.
  8. Ugyanez **szövegesen** (`DigBlock.text(P, {style: 'kód'})`): behúzás, név, zárójeles paraméter – „egy másik
     programozási környezetben így néz ki”.
  9. Összefoglaló képben: a rövid program, a fa és a kész utca.
- **Tippelj előbb!** 1. lépés; helyes: több mint 100 (a lecke számolja: `DigBlock.count`).
- **Interaktív:** a paraméter-kapszulák léptethetők; a 6. lépésben a hibás ablak-blokk javítása egy kattintás
  (`E.setParam`); a 4. lépésben csúszka: házak száma 1–8.
- **Adatok:** nincs mért adat; minden *(kitalált példa)*. A blokkszám a kódból.
- **Modulok:** DigBlock v1.2 (`def` eljárás paraméterrel, `ret` függvény, `text` kódstílus), DigRobot v1.2 (asztal,
  toll), MatGraf (`layout` + `tree`), TtTipp.
- **Ne ismételd:** dk 5–6/01 (lépésenkénti finomítás receptfán) – itt a paraméter és a visszaadott érték új; dk 5–6/02
  (sokszög ciklussal) – a ház sokszögei csak eszközök.
- **Buktatók:** a robotméret eltakarja a kis alakzatot (dk 5–6 nyitott igénye) – a DigRobot v1.2 `robot.r`-skálázása
  (4.3) után kicsi a robot. A blokkszámláló ugyanazt számolja, amit a tipp kérdez (az eseményblokk nélkül –
  `DigBlock.count`). A kódnézet ne hasonlítson egy valódi nyelvre szintaxisban (magyar kulcsszavak).
- **Lektor:** nem kell.

### 04 · `04-klonok` – Hogyan esik egyszerre ötven hópehely egyetlen programból?

- **Fejléc:** `témakör: 1. Algoritmizálás és blokkprogramozás`. **DigBlock v1.3 gazda** (4.2); a sorozat utolsó
  DigBlock-leckéje (4.4, 9. kör).
- **Tanulási cél:**
  - „Az objektumorientált gondolkozás megalapozása”; tevékenység: „Új objektum létrehozását igénylő feladatok
    megoldása blokkprogramozási környezetben”;
  - „tapasztalatokkal rendelkezik az eseményvezérlésről”;
  - „Animáció, grafika programozása”; „Mozgások vezérlése”;
  - „Mások által készített alkalmazások paramétereinek a program működésére gyakorolt hatásának vizsgálata”;
  - (3.) „Vezérlési feladatok megoldása objektumokkal, eseményvezérelten”.
- **Tévhitek:**
  - „Ötven pehelyhez ötven program kell.” (Egy program, ötven **példány**.)
  - „A klónok egy közös változót használnak.” (Mindegyiknek saját helye, sebessége van.)
  - „A gép tényleg egyszerre futtatja őket.” (Az ütemező felváltva léptet – elég gyorsan ahhoz, hogy egyszerre
    lássuk.)
  - „Az animáció folyamatos mozgás.” (Sok kis ugrás képkockánként.)
- **Kulcsvizuál:** téli színpad (papír égbolt, dombvonal). Egy minta-pehely (szereplő) és a programja; „indításkor:
  50-szer klónozd magad”; „klónként indulva: legyen x = véletlen, esés”. A pelyhek esnek, a földet érve olvadnak
  (esemény). Gombnyomásra a Nap „kisüt” **üzenetet** küld – minden pehely egyszerre olvad. Lassított nézetben a
  futó blokkok mellett szálszámláló, és látszik, hogy az ütemező sorban lépteti a klónokat.
- **Lépésvázlat:**
  1. *Tippelj!* „Ötven pehely – hány program kell?” (50 / 1 / 2).
  2. **Objektum:** a szereplőnek **tulajdonságai** (x, y, méret, sebesség) és **viselkedése** (program) van – a
     tulajdonságok táblázatkártyán.
  3. **Klón:** egy program, sok példány; mindegyik saját változókkal (a kártyák szaporodnak, értékeik eltérnek).
  4. **Esemény:** „indításkor”, „klónként indulva”, „ha földet ér” – ki indít el egy programrészt?
  5. **Üzenet:** a Nap üzenetet küld, minden pehely „üzenetre” blokkja lefut. Küldő és fogadó nem ismeri egymást.
  6. **Animáció:** képkocka-ütem; a mozgás kis lépésekből áll (`y = y + sebesség`). Lassítva látszik az ugrás.
  7. *Tévhit-lépés:* „egyszerre futnak?” – lassított ütemezés: a klónok felváltva lépnek egy-egy blokkot.
  8. Paraméterek hatása: szél, sűrűség, sebesség csúszkán – „mások által készített program” paramétereinek vizsgálata;
     egy szélsőség (túl sok klón) lassítja a gépet (a lecke klónkorláttal jelzi, nem fagy le).
  9. Összefoglaló képben: egy osztály (minta-pehely) → sok objektum (klón) → események és üzenetek.
- **Tippelj előbb!** 1. lépés; helyes: 1 (vagy 2, ha a Nap külön szereplő – a lecke ezt elfogadja „szinte jó”-ként:
  a TtTipp egy helyes kulcsot ismer, ezért a 2-es válasz szövege legyen „1 a pelyheknek + 1 a Napnak” – helyes).
- **Interaktív:** csúszkák (szél, darabszám 1–80, sebesség), „kisüt” gomb, lassítás-kapcsoló; a 3. lépésben egy
  klón kijelölhető (kattintás), a kártyáján a saját változói.
- **Adatok:** nincs mért adat; minden *(modell)*. Klónkorlát a `.md`-ben (pl. 300) – a lecke kimondja, hogy a
  valódi környezeteknek is van korlátjuk *(ellenőrizendő, ha szám kerül a panelre – inkább ne)*.
- **Modulok:** **DigBlock v1.3 (gazda)**, TtTipp. A színpad (szereplők, jelmez, ütközés a talajjal) a lecke saját
  világ-adaptere – nem modul.
- **Ne ismételd:** dk 5–6/04 („gombra” esemény, szavazógép) – itt az üzenet és a klón új; dk 5–6/14 (képkocka) – az
  animáció itt programozott.
- **Buktatók:** a futás **determinisztikus** (seedelt `U.rngh`, a klón sorszámával); 50 klón × lépések nyomvonala
  legyen gyors (`enter()` < 300 ms – a QA jelzi): ha kell, a frame-eket ritkítva tárolja (a v1.3 API-ja, 4.2). Egy
  képen legfeljebb 3 kiemelt futó blokk, a többi szálszámláló.
- **Lektor:** nem kell.

### 05 · `05-titkositas` – Hogyan beszél titokban két ember, aki még sosem találkozott?

- **Fejléc:** `témakör: 2. Online kommunikáció`. Spec: `"sources": true`.
- **Tanulási cél:**
  - „tisztában van a hálózatokat és a személyes információkat érintő fenyegetésekkel, alkalmazza az adatok védelmét
    biztosító lehetőségeket”;
  - „Online identitás védelmében teendő lépések, használható eszközök”;
  - tevékenység: „Az adatok védelmét biztosító lehetőségek használata az online kommunikációs alkalmazásokban”;
  - (8.) „Az adatbiztonság és adatvédelem tudatos felhasználói magatartásának szabályai”.
- **Tévhitek:**
  - „Ha titkosított, senki semmit nem lát.” (A tartalom rejtett, de az látszik, ki kinek, mikor írt.)
  - „A titkosításhoz előbb találkozni kell, hogy megbeszéljük a kulcsot.” (A kulcscsere nyilvános csatornán is megy.)
  - „A lakat a böngészőben azt jelenti, hogy az oldal megbízható.” (Csak azt, hogy a kapcsolat titkosított – egy
    csaló oldal is lehet titkosított.)
  - „Az eltolásos titkosítás biztonságos, ha senki nem tudja a kulcsot.” (Betűgyakoriságból feltörhető.)
- **Kulcsvizuál:** két kitalált szereplő (monogramos kör: pl. „Anna” és „Bence”) két oldalon, köztük egy átlátszó
  „cső” (a hálózat), rajta egy harmadik, kíváncsi szereplő („Kíváncsi”, monogram nélküli szürke kör – nem „hacker”,
  nem sötét alak) mindent lát, ami átmegy. 1. rész: betűkorong (két koncentrikus kör, eltolással). 2. rész: festékes
  tégelyek – közös nyilvános szín + két titkos szín → két keverék megy át a csövön → mindkét oldalon ugyanaz a végső
  szín, Kíváncsi csak a keverékeket látja.
- **Lépésvázlat:**
  1. *Tippelj!* „Anna és Bence még sosem találkozott, mindent lát Kíváncsi. Meg tudnak-e állapodni egy titkos kulcsban?”
     (nem, csak személyesen / igen / csak, ha jelszót küldenek).
  2. **Titkosítás:** üzenet + **kulcs** → olvashatatlan szöveg; vissza csak a kulccsal. Betűkorong, eltolás csúszkán.
  3. Feltörés betűgyakorisággal: a titkos szöveg betűinek oszlopdiagramja a magyar minta-szövegéhez csúszik – a
     leggyakoribb betű elárulja az eltolást. *Tévhit-lépés* (eltolás = biztonságos).
  4. A **kulcs problémája:** hogyan jut el a kulcs Bencéhez úgy, hogy Kíváncsi ne lássa?
  5. **Színkeverés:** közös szín nyilvánosan; mindenki hozzákeveri a sajátját; a keverékek átmennek; mindenki a
     másikéhoz keveri a sajátját → ugyanaz a szín. Szétválasztani nehéz (egyirányú).
  6. Ugyanez számokkal, „órán” (kis számokkal, 23-as óra): a lecke kiszámolja, a közös titok mindkét oldalon 2. Valódi
     rendszerekben több száz jegyű számok.
  7. **Lakat a böngészőben és a végpontok közötti titkosítás:** ki látja a tartalmat? Három sáv: senki (csak a két
     végpont), a szolgáltató is, mindenki. *Tévhit:* a lakat ≠ megbízható oldal (csak `.example` címekkel).
  8. Mi látszik mégis? Ki, kinek, mikor, mekkora üzenetet küldött (**metaadat**). Online identitás: kétlépcsős
     azonosítás (hivatkozás dk 5–6/06), frissítés, ismeretlen linkre nem kattintunk.
  9. Összefoglaló képben: a festékes kulcscsere kicsiben, három szabály.
- **Tippelj előbb!** 1. lépés; helyes: „igen”.
- **Interaktív:** eltolás-csúszka (0–25) és betűkorong; „feltöröm” gomb (a gyakorisági diagram csúszik); a színek
  kiválasztása három-három tégelyből (a végső szín a kódból kevert, mindkét oldalon ugyanabból a függvényből).
- **Adatok:**
  - *(ellenőrizve)* A nyilvános kulcscsere ötletét Whitfield Diffie és Martin Hellman közölte: „New Directions in
    Cryptography”, *IEEE Transactions on Information Theory*, IT-22. évf. 6. sz., **1976** november (a cikk PDF-je a
    Stanford oldalán, 2026-12-08). **A színkeverés későbbi tanítási analógia, nem a cikkből** – a lecke így mondja.
  - *(számolt)* Kis példa: g = 5, p = 23 („23-as óra”), Anna titka 6, Bencéé 15 → Anna küldi 8-at, Bence 19-et; közös
    titok: 19⁶ mod 23 = 8¹⁵ mod 23 = **2** (Python `pow`). A lecke számolja; a `.md` csak g, p és a két titok.
  - *(részben)* Az eltolásos titkosítást Julius Caesar használta 3-as eltolással (Suetonius) – csak megjegyzésben,
    forrással, vagy kimarad.
  - A betűgyakoriság a lecke saját, `.md`-ben álló mintaszövegéből számolódik (nem külső statisztika); 26 betűs,
    ékezet nélküli ábécé – a panel kimondja („az egyszerűség kedvéért ékezet nélkül”).
- **Modulok:** DigUI (`browser` lakattal, `chat`, `avatar`), DigBit (`bytes` – a titkos szöveg bájtjai), TtTipp.
  A betűkorong, a festékkeverés és a gyakorisági diagram a lecke saját rajza (a diagram MatChart is lehet).
- **Ne ismételd:** dk 5–6/05 (csomagok útja, felhő-jogosultság), dk 5–6/06 (jelszó, próbálgatás) – csak hivatkozás.
- **Buktatók:** a festékkeverés „egyirányúsága” csak analógia – a panel mondja ki („a valóságban számokkal”). Ne
  állítsd, hogy egy adott üzenetküldő végpontok között titkosít – nincs termék. A lakat-állítás pontos legyen: a
  titkosított kapcsolat nem jelent ellenőrzött tartalmat. Kíváncsi nem bűnöző-figura (19. fejezet hangneme).
- **Lektor:** ajánlott: informatikus / adatbiztonsági szakember.

### 06 · `06-allapotgep` – Miért akad el a robot a sarokban?

- **Fejléc:** `témakör: 3. Robotika`.
- **Tanulási cél:**
  - „mozgásokat vezérel szimulált vagy valós környezetben”;
  - „Szenzorok, robotok vezérlésének kódolása blokkprogramozással”;
  - „Vezérlési feladatok megoldása objektumokkal, eseményvezérelten”;
  - tevékenység: „A környezeti tárgyakra, akadályokra reagáló robot programozása”; „Akadálypályát teljesíteni képes
    robot programozása”;
  - (1.) „tapasztalatokkal rendelkezik az eseményvezérlésről”.
- **Tévhitek:**
  - „Több szenzor = okosabb robot.” (A program dönt; ugyanaz a szabály két szenzorral is beragadhat.)
  - „Ha minden helyzetre van szabály, a robot mindig kijut.” (Emlékezet nélkül oda-vissza ingázik.)
  - „A robot »rájön«, hogy beragadt.” (Csak ha a programja számolja, pl. egy változóban.)
- **Kulcsvizuál:** felülnézeti terem (DigRobot asztal), benne egy U alakú zug. A robot két, ferdén előre néző
  távolságszenzorral és egy ütközővel. Jobbra az **állapotdiagram** (MatGraf `graph`): körök – „keres”, „kitér
  balra”, „kitér jobbra”, „hátrál” – nyilak a feltételekkel; az aktuális állapot cinóber.
- **Lépésvázlat:**
  1. *Tippelj!* „A robot szabálya: ha bal oldalt akadály, fordulj jobbra; ha jobb oldalt, balra. Kijut a zugból?”
     (igen / beragad oda-vissza / megáll).
  2. A szabály futtatva: a zugban a két szenzor felváltva „lát” → ingázás; a nyomvonal cikcakk.
  3. **Állapot:** a robot egy változóban tartja, mit csinál épp („kitér balra”) – amíg nem végzett, nem vált.
  4. Az **állapotdiagram:** körök és nyilak; minden nyíl egy feltétel (esemény).
  5. Az emlékezet segít: „ha 3-szor kitértél, hátrálj és fordulj 135°-ot” – számláló változó.
  6. **Eseményvezérlés:** az ütköző lenyomása esemény – minden állapotból a „hátrál”-ba visz.
  7. Akadálypálya: három pálya, a régi és az új program egymás mellett; teszt: kijut-e, mennyi idő alatt.
  8. *Tévhit-lépés:* a harmadik pálya (nagyon szűk folyosó) az új programot is megfogja – tesztelni minden pályán kell
     (hivatkozás dk 5–6/09).
  9. Összefoglaló képben: az állapotdiagram és a három pálya eredménytáblája.
- **Tippelj előbb!** 1. lépés; helyes: „beragad oda-vissza”.
- **Interaktív:** pályaválasztó, a hátrálási fordulat szöge és a kitérési számláló küszöbe csúszkán; futtatás,
  „egy lépés”; az állapotdiagram köre kattintásra kiemeli a hozzá tartozó blokkokat.
- **Adatok:** *(modell)* robotsebesség, szenzorkúp, tartomány (a dk 5–6/07 értékeivel azonosak, onnan átvéve,
  forrással). Az eredménytábla számai a futásból.
- **Modulok:** DigRobot v1.2 (két ultrahang `ang: ±30`, ütköző, `motor` vagy `fromProg`), DigBlock v1.2, MatGraf
  (`graph`, `dir`), TtTipp.
- **Ne ismételd:** dk 5–6/07 (egy szenzor, küszöb, akadálykerülő), dk 5–6/09 (falkövetés, teszttábla) – az állapot és a
  diagram az új.
- **Buktatók:** az ingázás **valóban** jöjjön létre a modellben (a zug mérete és a szenzorszög a `.md` adata; ha a
  zaj kiszabadítja a robotot, a lecke zaj nélkül futtassa ezt a lépést, és mondja ki). Az állapotdiagram és a program
  **ugyanabból** az állapotlistából rajzolódjon (egy forrás).
- **Lektor:** nem kell.

### 07 · `07-kalibralas` – Miért téved a robot a másik teremben?

- **Fejléc:** `témakör: 3. Robotika`. Spec: `"sources": true`. **DigRobot v1.2 gazda** (4.3).
- **Tanulási cél:**
  - „adatokat gyűjt szenzorok segítségével”;
  - „Szenzorok funkciói, paraméterei, használata”;
  - tevékenység: „A robot szenzorokkal gyűjtött adatainak rögzítése, feldolgozása egy akadálypályán; a viselkedés
    módosítása a gyűjtött adatoknak megfelelően”;
  - (1.) „vizsgálni tudja a szabályozó eszközök hatásait a tantárgyi alkalmazásokban”;
  - (7.) „Mérési eredmények, nyomtatott és online adathalmazok, táblázatok elemzése”.
- **Tévhitek:**
  - „A szenzor a színt méri.” (A visszavert fény mennyiségét – és ebbe a terem fénye is belejátszik.)
  - „Ami egyszer működött, mindig működik.” (Más fény, más mérés.)
  - „A küszöb egy »helyes« szám.” (A mért fehér és fekete közé kell tenni – mérésből.)
  - „Több mérés átlaga mindig jobb.” (Simább, de késik.)
- **Kulcsvizuál:** a dk 5–6/08 vonalkövetője két teremben (két asztalkép egymás mellett, a jobb oldali világosabb –
  halvány sárga fényfolt a lámpa alatt). A robot alatt a fényszenzor értéke mérőskálán; a futás alatt **mérési
  napló** gyűlik egy táblázatba (DigSheet: idő, mért érték), mellette élő görbe (BioPlot) a küszöbvonallal.
- **Lépésvázlat:**
  1. *Tippelj!* „A robot az A teremben hibátlanul követi a vonalat, 50-es küszöbbel. A világosabb B teremben?”
     (ugyanúgy / elveszíti a vonalat / lassabban megy).
  2. Mit mér a **fényszenzor**: a visszavert fény (0–100). A-ban: fehér kb. 85, fekete kb. 20; B-ben: fehér kb. 95,
     fekete kb. 60 *(modell)* → a fekete is „világos” → a robot letér.
  3. A **szenzor paraméterei:** mérési tartomány, felbontás, mintavételi idő (hány mérés másodpercenként) – egy-egy
     csúszkával, hatásuk a görbén.
  4. **Mérési napló:** a robot lassan áthalad a vonalon, és rögzít – a sorok beíródnak a táblázatba.
  5. Feldolgozás a táblázatban: `=MIN(B2:B41)`, `=MAX(B2:B41)` – és a **küszöb** `=(MIN + MAX) : 2` (a cellák
     képlettel, hivatkozás a 11-re).
  6. **Kalibrálás:** a mért küszöb kerül a programba (`legyen küszöb = …`) – B-ben is működik. A viselkedés a
     gyűjtött adatokhoz igazodik.
  7. Zaj és **átlagolás:** az utolsó 3 mérés átlaga simább, de késik – nagy sebességnél a robot későn fordul.
     *Tévhit-lépés.*
  8. Hol van még kalibrálás: mérleg nullázása, telefon iránytűje, képernyő fényereje – egy-egy kép.
  9. Összefoglaló képben: mér → rögzít → feldolgoz → beállít.
- **Tippelj előbb!** 1. lépés; helyes: „elveszíti a vonalat”.
- **Interaktív:** teremválasztó (A, B, és egy C csúszkával: teremfény 0–100 %); „mérés indítása”; az átlagolt minták
  száma (1–8) és a sebesség csúszkán.
- **Adatok:** *(modell)* a fényszenzor 0–100 skálája, fehér/fekete értékek termenként, zaj amplitúdója; a
  vonalkövetés értékei a dk 5–6/08-cal azonosak, ahol ugyanaz a fogalom (onnan, forrással). A naplóban a minta-adatok
  a modellből jönnek (seedelt zaj), a táblázat számai a lecke számításai.
- **Modulok:** **DigRobot v1.2 (gazda: teremfény, napló, rajzréteg, méretezés, `fromProg` javítás)**, DigBlock v1.2,
  DigSheet (csak nézet és képlet, nem szerkesztés), BioPlot (élő görbe – a görbét a rajzterületre vágva, dk 5–6
  EGYSEGESITES 3.), TtTipp.
- **Ne ismételd:** dk 5–6/08 (egy szenzor, cikázás, két szenzor, arányos kormányzás) – az arányos kormányzás itt nem
  téma; a 7. lépés átlagolása más.
- **Buktatók:** a 0–100-as érték **modell** („a te robotod más skálát használhat”). A fényszenzor foltjának lépcsős
  profilja (dk 5–6/08 metrika: 21 minta) zavarja a naplót – a v1.2 sima folt-integrálja javítja (4.3). A DigSheet itt
  2. felhasználó: a gazda (11) **commitja után** másold (4.4).
- **Lektor:** nem kell.

### 08 · `08-weblap` – Ki tördeli a weblapot a telefonodon?

- **Fejléc:** `témakör: 4. Szövegszerkesztés`. Spec: `"sources": true`.
- **Tanulási cél:**
  - „a tartalomnak megfelelően alakítja ki a szöveges vagy a multimédiás dokumentum szerkezetét, illeszti be,
    helyezi el és formázza meg a szükséges objektumokat”;
  - „Szövegszerkesztési alapelvek. A szöveg tipográfiája, tipográfiai ismeretek. Szöveges dokumentumok szerkezete,
    objektumok. Élőfej és élőláb”; „Mentés különböző formátumokba”;
  - „a szöveges dokumentumokat többféle elrendezésben jeleníti meg papíron, tisztában van a nyomtatás környezetre
    gyakorolt hatásaival”;
  - Fogalmak: „dokumentumok szerkezete, … dokumentumformátumok, … webes dokumentumkészítés”;
  - (9.) „tapasztalatokkal rendelkezik a digitális jelek minőségével, kódolásával, tömörítésével, továbbításával
    kapcsolatos problémák kezeléséről”; Fogalmak: „kódolás, kódolási problémák”.
- **Tévhitek:**
  - „A weblap egy kép, amit valaki megrajzolt.” (Szöveg + szerkezeti jelölés + stílus; a böngésző rajzolja ki.)
  - „Ugyanaz az oldal mindenhol ugyanúgy néz ki.” (A böngésző a képernyő szélességéhez tördel.)
  - „A PDF és a szerkeszthető dokumentum ugyanaz más kiterjesztéssel.” (A PDF rögzíti az oldalt; a szerkeszthető
    újratördel.)
  - „Az »Ã¡« a gép hibája.” (A bájtokat rossz kódtábla szerint olvasta.)
- **Kulcsvizuál:** bal oldalon a dokumentum **szerkezete** egymásba ágyazott, címkés dobozokként (címsor, bekezdés,
  lista, kép, táblázat, hivatkozás – a jelölő a doboz bal felső sarkában, pl. `<h1>`); jobb oldalon a böngészőablak
  (DigUI `browser`, `.example` cím), amelynek szélessége csúszkán változik telefontól asztali gépig – a sorok élőben
  újratördelődnek (DigDoc `layout`).
- **Lépésvázlat:**
  1. *Tippelj!* „Mi utazik a weblapból a telefonodra?” (egy kép az oldalról / a szöveg és a jelölések / egy PDF).
  2. **Szerkezet:** címsor, bekezdés, lista, kép, táblázat, hivatkozás – a doboz-fa és a jelölők (**jelölőnyelv**,
     HTML – a panel egyszer kimondja).
  3. A böngésző **tördel:** a szélesség csúszkán; ugyanaz a szöveg 1, 2 vagy 3 hasábban, a kép a szélességhez méreteződik.
  4. **Stílus külön:** egy szabály („minden címsor: kékeszöld, 32 pont”) – egy javítás mindenhol (hivatkozás dk 5–6/10).
  5. Objektumok a szövegben: kép és **táblázat** – szűk képernyőn a táblázat görgethető vagy összecsukódik; a kép
     alternatív szövege (amit felolvasó program mond).
  6. Papírra: **oldalak**, **élőfej és élőláb** – egy mező, amely minden oldalon ismétlődik, az oldalszám magától nő;
     kétoldalas, laponként 2 oldal: a lapok száma negyedére csökken (a lecke számolja; egy lap kb. 5 g).
  7. **Mentés formátumba:** szerkeszthető ↔ PDF – a PDF a telefonon is A4-es oldal marad (nagyítani kell), a weblap
     újratördel. Mikor melyik?
  8. *Tévhit-lépés:* **kódolás** – „árvíztűrő” bájtjai (UTF-8) rossz kódtáblával olvasva „Ã¡rvÃ­ztÅ±rÅ‘” lesz;
     a bájtok ugyanazok, csak a tábla más (DigBit `utf8`, `hex`). Megoldás: a dokumentum megmondja a kódolását.
  9. Összefoglaló képben: szerkezet + stílus + kódolás → a böngésző rajzol.
- **Tippelj előbb!** 1. lépés; helyes: „a szöveg és a jelölések”.
- **Interaktív:** szélesség-csúszka (360–1280 képpont, *modell*), a stílusszabály színe/mérete gombbal, a
  kódtábla-kapcsoló (UTF-8 / régi nyugat-európai), a nyomtatási elrendezés (1 vagy 2 oldal/lap, egy- vagy kétoldalas).
- **Adatok:**
  - *(számolt)* „á” = C3 A1, „ő” = C5 91, „ű” = C5 B1 (UTF-8); latin-1/cp1252 szerint olvasva „Ã¡”, „Å‘”, „Å±” (Python
    `encode`/`decode`). A lecke a DigBit `utf8`-cal számolja; a `.md` csak a szót adja.
  - *(részben)* Egy irodai A4-es lap 80 g/m² → 0,21 · 0,297 · 80 ≈ 5,0 g *(számolt)*; a 80 g/m² szokásos érték,
    forrással (pl. papírszabvány vagy gyártói adatlap) – ha nincs, „modell”.
  - Az oldalszám, a lapok száma: a lecke számolja.
- **Modulok:** DigDoc (`layout` szélességgel, `para`, `styles`, `image`), DigUI (`browser`, `phone`), DigBit (`utf8`,
  `hex`, `bytes`), TtTipp.
- **Ne ismételd:** dk 5–6/10 (karakter, bekezdés, oldal rétegei, stílus), dk 5–6/11 (kép a szövegben, elválasztás),
  dk 5–6/17 (betűkód, bájt) – itt a jelölőnyelv, az újratördelés, a formátum és a kódolási hiba az új.
- **Buktatók:**
  - **Glifek:** a cp1252-es változat jelei (Ã, ¡, Å, ‘, ±) a fontokban megvannak (U+00C3, U+00A1, U+00C5, U+2018,
    U+00B1 – a `lesson.css` latin és általános írásjel tartománya). A cp1250-es változat ˇ (U+02C7) jele **nincs**
    a fontok tartományában – ne azt használd. Az „í” (C3 AD) cp1252-ben **feltételes elválasztójel** (U+00AD,
    láthatatlan): rajzold ki látható jellel (pl. halvány „␣”-szerű saját rajz) vagy válassz olyan szót, amelyben nincs
    „í”. A QA glifpróbája figyelmeztet.
  - A jelölők (`<h1>`, `<p>`) a vásznon kódban rögzített jelek (mint a tengelyszám), a feliratuk (mit jelent) a `.md`-ből.
  - Ne mutass valódi weboldalt, böngészőt, keresőt.
- **Lektor:** nem kell.

### 09 · `09-animacio` – Hány dia kell egy hárommásodperces mozgáshoz?

- **Fejléc:** `témakör: 5. Bemutatókészítés`.
- **Tanulási cél:**
  - „ismeri a prezentációkészítés alapszabályait, és azokat alkalmazza”;
  - „Szöveget, táblázatot, ábrát, képet, hangot, animációt, videót tartalmazó prezentáció létrehozása, formázása,
    paramétereinek beállítása”;
  - „Automatikusan és az interaktívan vezérelt lejátszás beállítása a bemutatóban”;
  - tevékenység: „Tájékoztató vagy reklámcélú, automatikusan ismétlődő, animált bemutató készítése”; „Rövid rajzfilm
    készítése prezentációkészítő alkalmazással”;
  - Fogalmak: „prezentáció, multimédiás objektum, … dokumentum belső szerkezete”.
- **Tévhitek:**
  - „Sima mozgáshoz minden képkockát meg kell rajzolni.” (Két **kulcskocka** – a gép kiszámolja a köztes képeket.)
  - „Az egyenletes mozgás a természetes.” (A valódi tárgy gyorsul és lassul.)
  - „A bemutató mindig az 1. diától az utolsóig megy.” (Hivatkozással elágazhat, visszaugorhat.)
- **Kulcsvizuál:** egy diakocka (DigDoc `slide`) egy pattogó labdával; alatta **idősáv**: két kulcskocka (rombusz) és
  köztük a gép által számolt köztes kockák (halvány szellemképek). Mellette a hely–idő grafikon (BioPlot): egyenes
  (egyenletes) vagy S-görbe (gyorsul–lassul).
- **Lépésvázlat:**
  1. *Tippelj!* „Másodpercenként 24 kép; hány képet kell megrajzolni egy 3 másodperces mozgáshoz?” (72 / 24 / 2).
  2. **Kulcskocka:** a kezdő- és a véghelyzet; a köztes kockákat a program számolja (**interpoláció**) – csúszkán a
     köztes idő.
  3. *Tévhit-lépés:* egyenletes vagy gyorsuló–lassuló? A grafikonon a két görbe, a labdán a különbség – melyik
     „élőbb”?
  4. **Mozgásvonal:** a labda görbe pályán (hivatkozás a 10-re: csomópontok).
  5. **Időzítés:** kattintásra / az előzővel együtt / utána, késleltetéssel – az idősáv sávjai.
  6. **Automatikus lejátszás és ismétlés:** a „reklám” bemutató körbefut (a diák a diák időtartamát állítja; a lecke
     kiszámolja a kör hosszát).
  7. **Interaktív bemutató:** gombok és hivatkozások – a diák gráffá rendeződnek (MatGraf `graph`): egy kvíz-bemutató
     „jó válasz” / „próbáld újra” ágakkal.
  8. Mértékkel: egy mondat és egy kép (hivatkozás dk 5–6/12 6. lépésére) – a lényegkiemelés szolgálja-e?
  9. Összefoglaló képben: idősáv + diagráf.
- **Tippelj előbb!** 1. lépés; helyes: 2 (a 72 a rajzfilm-kockák száma – a lecke kiszámolja).
- **Interaktív:** idő-csúszka, az easing kapcsolója, a kulcskockák húzhatók, a diák időtartama csúszkán, a diagráf
  csúcsára kattintva odaugrik a kis bemutató.
- **Adatok:** *(részben)* 24 kép/s a mozifilm szokásos képfrekvenciája – forrással (a dk 5–6/14 a videó képfrekvenciáját
  már használja, ugyanaz legyen); a kockaszámot a lecke számolja.
- **Modulok:** DigDoc (`slide`), MatGraf (`graph`), BioPlot (hely–idő), TtTipp.
- **Ne ismételd:** dk 5–6/12 (olvashatóság, kontraszt, „animáció mértékkel”), dk 5–6/14 6. lépés (mozgókép = sok
  állókép) – itt a kulcskocka, az interpoláció, az időzítés és a nem lineáris bemutató az új.
- **Buktatók:** az easing-függvény és a rajz **ugyanabból** a függvényből dolgozzon (a grafikon és a labda). A
  „gyorsul–lassul” ne nevezzen meg valódi program-beállítást („a te programodban más néven szerepelhet”).
- **Lektor:** nem kell.

### 10 · `10-bezier` – Hogyan rajzol a gép tökéletes ívet négy pontból?

- **Fejléc:** `témakör: 6. Multimédiás elemek készítése`.
- **Tanulási cél:**
  - „Feladatleírás, illetve minta alapján vektorgrafikus ábra készítése. Görbék, csomópontok felhasználása rajzok
    készítésében. Csomópontműveletek”;
  - „Raszter- és vektorgrafikai ábra összehasonlítása, szerkesztése és illesztése különböző típusú dokumentumokba”;
  - „bemutatókészítő vagy szövegszerkesztő programban rajzeszközökkel ábrát készít”;
  - tevékenység: „Ábrakészítés során egyszerű transzformációs műveletek, igazítások, csoportműveletek használata”;
    „Olyan grafikai feladatok megoldása, amelyek algoritmikus módszereket igényelnek: másolás, klónozás, tükrözés,
    geometriai transzformációk”;
  - Fogalmak: „vektorgrafika, görbék, csomópontok, csomópontműveletek”.
- **Tévhitek:**
  - „A görbét sok apró pontból tárolja a gép.” (Néhány csomópontból és fogantyúból számolja ki.)
  - „Új csomópont beszúrása elrontja a formát.” (A helyes beszúrás a formát nem változtatja.)
  - „A vektoros kép nagyítva is kockás lesz.” (Nem – újra kiszámolja; hivatkozás dk 5–6/13.)
- **Kulcsvizuál:** nagy vásznon egy S alakú görbe két **csomóponttal** és két **fogantyúval** (négy pont). A
  szerkesztés **lépésenként**: a fogantyúk közti szakaszokon egy t-csúszkával mozgó pontok (felezve-osztva: három, két,
  egy pont) – a végső pont rajzolja a görbét. Mellette ugyanaz a görbe raszterként, nagyítva.
- **Lépésvázlat:**
  1. *Tippelj!* „Hány számot tárol a gép ehhez a sima S-hez?” (néhányat / ezret / milliót) – a lecke kiszámolja: 4 pont
     = 8 szám; ugyanez 1000 × 1000-es rasztern 3 millió bájt (DigPixel `size`).
  2. **Csomópont és fogantyú:** a görbe a csomópontokon megy át; a fogantyú irányt és „lendületet” ad.
  3. A görbe **kiszámolása:** a t-csúszka; az osztópontok szerkesztése (lassítva) – ami a gép belsejében történik.
  4. **Sima és sarok csomópont:** egy egyenesbe eső fogantyúk → sima; megtörve → sarok.
  5. **Csomópontműveletek:** beszúrás (a forma marad – *tévhit-lépés*), törlés (a forma változik), típusváltás.
  6. Rajz görbékből: egy saját levél- vagy betűforma körvonala, csomópontokkal (sematikus, saját).
  7. **Transzformációk:** tükrözés, forgatás, nagyítás, klónozás – a gép a csomópontokat számolja át; a nagyítás
     éles marad, a raszter kockás.
  8. Mikor melyik: logó, betű, térkép → vektor; fénykép → raszter; illesztés dokumentumba (hivatkozás a 08-ra).
  9. Összefoglaló képben: négy pont → görbe → transzformált másolatok.
- **Tippelj előbb!** 1. lépés; helyes: „néhányat”.
- **Interaktív:** a csomópontok és fogantyúk húzhatók; t-csúszka; „beszúrás t-nél” / „törlés” / „típusváltás”
  gombok; a 7. lépésben tükrözés/forgatás/nagyítás gombok és nagyítás-csúszka.
- **Adatok:** *(számolt)* 1000 · 1000 · 3 bájt = 3 000 000 bájt (DigPixel `size`). *(ellenőrizendő)* A görbe
  történeti neve (Pierre Bézier, Paul de Casteljau, 1960-as évek, autógyári tervezés) – csak a tanári megjegyzésben,
  forrással; a panel nem kell, hogy nevet mondjon („a gépi rajzolás egyik alapja”).
- **Modulok:** DigPixel (`vector` – csak összevetésre, `fromDraw`, `zoom`, `size`), TtTipp. A harmadfokú görbe és a
  felezős szerkesztés a lecke saját kódja (egy lecke – nem modul).
- **Ne ismételd:** dk 5–6/13 (raszter–vektor összevetés, felbontás) – itt a görbe belseje, a csomópontművelet és a
  transzformáció az új.
- **Buktatók:** a beszúrás a görbe **pontos** felosztása legyen (a két új darab együtt ugyanaz a görbe – `L.checks()`
  mintavételezve összeveti). A fogantyúk húzásánál a szöveg ne takarja a pontokat. A betűforma saját rajz, nem egy
  font körvonala.
- **Lektor:** nem kell.

### 11 · `11-cellahivatkozas` – Miért romlik el a képlet, ha lemásolom?

- **Fejléc:** `témakör: 7. Táblázatkezelés`. **DigSheet gazda** (4.2).
- **Tanulási cél:**
  - „cellahivatkozásokat, matematikai tudásának megfelelő képleteket, egyszerű statisztikai függvényeket használ
    táblázatkezelő programban”;
  - „Táblázatkezelési alapfogalmak: cella, oszlop, sor, munkalap, munkafüzet, cellahivatkozás, adattípus. Adatok
    táblázatos formába rendezése, feldolgozása. Adatbevitel, javítás, másolás, mozgatás elsajátítása”;
  - „Feladatok a cellahivatkozások használatára. Relatív és abszolút cellahivatkozás. Saját képletek szerkesztése.
    Függvények használata, paraméterezés”;
  - „az adatokat táblázatos formába rendezi és formázza”.
- **Tévhitek:**
  - „A cellában a szám van.” (Lehet benne **képlet** is – a szám abból számolódik, és frissül.)
  - „Másoláskor a képlet ugyanaz marad.” (A **relatív** hivatkozás „irányt” jegyez, és elcsúszik.)
  - „A `$` a pénz jele.” (Itt horgony: a hivatkozás nem csúszik.)
  - „A hibaérték a program hibája.” (Üzenet: pl. nullával osztottunk.)
- **Kulcsvizuál:** semleges táblázatrács (betűs oszlopfej, számozott sor, szerkesztőléc). Egy kitalált osztály
  zsebpénz-kiadásai kategóriánként (élelem, mozi, könyv, telefon, egyéb) – oszlop: összeg, arány. A kijelölt cella
  képletében a hivatkozások színesek, és **színes keret + nyíl** mutat a hivatkozott cellákra. Másoláskor a képlet
  lefelé „csúszik”, a nyilak vele.
- **Lépésvázlat:**
  1. *Tippelj!* „Az arány képletét (`=B2/B7`) lemásolom lefelé. Mi lesz a C3-ban?” (helyes arány / hibaérték / ugyanaz
     a szám).
  2. **Cella, oszlop, sor, cellahivatkozás:** a táblázat mint koordinátarendszer (B2); munkalap és munkafüzet egy
     mondatban.
  3. **Képlet:** `=B2+B3` – a szám a képletből jön; B2 átírva minden függő cella villan (újraszámolás).
  4. **Másolás – relatív hivatkozás:** a képlet „két sorral feljebb, egy oszloppal balra”-t jegyez; a nyilak együtt
     csúsznak.
  5. *Tévhit-lépés:* az arány lemásolva: `=B3/B8` – a B8 üres → `#ZÉRÓOSZTÓ!`; lejjebb rossz számok.
  6. **Abszolút hivatkozás:** `=B2/$B$7` – a `$` horgony; másolva helyes. Kattintásra a hivatkozás négy alakja
     körbe vált (`B7` → `$B$7` → `B$7` → `$B7`).
  7. **Vegyes hivatkozás:** egy képlet (`=$A2*B$1`) kitölt egy 10 × 10-es szorzótáblát – a sor- és oszlophorgony.
  8. Próbáld ki: a diák egy új oszlopba (pl. „ha 20 %-kal drágul”) maga rakja a `$`-t, másol, ellenőriz; hibás
     változatnál a lecke megmutatja, melyik nyíl csúszott el.
  9. Összefoglaló képben: a négy hivatkozás-alak egy-egy kis rácson, a nyilak irányával.
- **Tippelj előbb!** 1. lépés; helyes: „hibaérték” (a lecke számolja, és kiírja, melyik).
- **Interaktív:** cella kijelölése (a képlet és a nyilak megjelennek), értékek léptetése, kitöltőfogó húzása (a
  másolás animálva), a hivatkozás-alak váltása kattintásra.
- **Adatok:** *(kitalált példa)* öt kategória összege Ft-ban (`number`, `"unit": "Ft"` vagy `list`). A képletek
  feliratok (`- C2 képlet: =B2/$B$7`) – a DigSheet értelmezi, az `L.checks()` validál (6. fejezet, B2). Hibaérték- és
  függvénynevek: *(ellenőrizve)* `#ZÉRÓOSZTÓ!`, `#ÉRTÉK!`, `#NÉV?` a magyar nyelvű súgóban (support.microsoft.com/hu-hu,
  2026-12-08); `#HIV!` *(ellenőrizendő)*.
- **Modulok:** **DigSheet (gazda)**, TtTipp.
- **Ne ismételd:** matek 7–8/05 (százalék, kamat) – a százalék itt csak eszköz; matek 5–6/17 – nincs diagram.
- **Buktatók:**
  - Panelen a képlet **álló** betűs legyen: `` `"=B2/$B$7"` `` alakban (a sima `` `=B2/$B$7` `` dőlt B-t ad – 6.
    fejezet, B1; próbán ellenőrizve 2026-12-08).
  - A hivatkozás-színek a sorozat palettájából, a cella kerete szöveghez igazodik (`L.measure`).
  - A pontosvesszős elválasztás, a tizedesvessző és a függvénynevek a panelen egyszer: „A te programodban a nevek és a
    jelek kicsit eltérhetnek.”
  - A gazda a jelentésében **futási próbát** ad a 07, 12, 13 mintaképleteire.
- **Lektor:** nem kell.

### 12 · `12-rendezes-fuggveny` – Miért keveredtek össze a nevek és a pontszámok?

- **Fejléc:** `témakör: 7. Táblázatkezelés`.
- **Tanulási cél:**
  - „cellahivatkozásokat, matematikai tudásának megfelelő képleteket, egyszerű statisztikai függvényeket használ
    táblázatkezelő programban”;
  - „Statisztikai adatelemzés, statisztikai számítások. Statisztikai függvények használata táblázatkezelőkben”;
  - „Az adatok csoportosítási, esztétikus megjelenítési lehetőségei”;
  - tevékenység: „Az osztály, évfolyam vagy az iskola adatainak statisztikai elemzése”; „A problémának megfelelő
    adattípusok, adatformátumok, képletek, függvények alkalmazása egy táblázatkezelő programban”.
- **Tévhitek:**
  - „Rendezni egy oszlopot lehet.” (A **sor** összetartozik – egy oszlop rendezése szétszakítja.)
  - „A szűrés törli a sorokat.” (Elrejti; a függvények egy része a rejtetteket is számolja – *ellenőrizendő*, lásd
    buktatók.)
  - „Ami számnak látszik, az szám.” (A szövegként tárolt „12” nem adódik össze – balra igazodik.)
  - „A függvény varázslat.” (Egy gép: tartományt kap, egy számot ad.)
- **Kulcsvizuál:** egy kitalált osztály (24 tanuló) futóverseny-táblázata: név, osztály, idő (mp), pont. A rendezés
  **animálva**: a sorok kártyaként csúsznak a helyükre. Hibás változatnál csak a pontoszlop csúszik – a nevek a helyükön
  maradnak, és piros összekötő vonalak mutatják, kinek a pontja hová került.
- **Lépésvázlat:**
  1. *Tippelj!* „Csak a pontszám oszlopát rendezem csökkenőbe. Ki lesz az első?” (a legjobb tanuló / aki eddig első
     volt / senki, a táblázat elromlik).
  2. A **sor** egy tanuló adatai (rekord); a rendezés a teljes tartományon, kulcsoszloppal (növekvő/csökkenő; egyenlőnél
     második kulcs).
  3. **Függvény mint gép:** `=SZUM(D2:D25)` – tartomány be, szám ki; `ÁTLAG`, `MIN`, `MAX` ugyanígy (a tartomány
     kerete villog).
  4. **Feltétel a függvényben:** `=DARABTELI(D2:D25;">=50")` – hányan értek el legalább 50 pontot.
  5. `=HA(D2>=50;"bejutott";"nem jutott be")` – szöveges eredmény, lemásolva (hivatkozás a 11-re).
  6. **Szűrés:** csak a 7.b – a többi sor elbújik, nem törlődik; a sorszámok ugrása elárulja.
  7. *Tévhit-lépés:* **adattípus** – egy szövegként beírt „12 ” (szóközzel) balra igazodik, a `SZUM` kihagyja, az
     összeg kevesebb; javítva helyreáll.
  8. Csoportosítás és formázás: feltételes kiemelés (50 fölött kékeszöld), és egy oszlopdiagram osztályonként (MatChart) –
     mi könnyíti az olvasást?
  9. Összefoglaló képben: rendezés (soronként), függvény (tartomány → szám), szűrés (elrejt).
- **Tippelj előbb!** 1. lépés; helyes: „a táblázat elromlik” (a nevekhez rossz pont kerül).
- **Interaktív:** a rendezés kulcsa és iránya gombbal, „csak ezt az oszlopot” kapcsoló; szűrő-gombok osztályonként;
  a 7. lépésben a hibás cella javítása kattintásra.
- **Adatok:** *(kitalált példa)* 24 tanuló, kitalált keresztnevek (feliratok), idők és pontok (`list` oszloponként vagy
  soronkénti felirat – 6. fejezet, B3). Függvénynevek *(ellenőrizve: SZUM, ÁTLAG, DARAB, DARABTELI, HA – Microsoft
  magyar súgó 2026-12-08; SZUM a LibreOffice magyar súgójában is; MIN, MAX, a többi programban ellenőrizendő)*.
- **Modulok:** DigSheet (`sort`, `filter`, függvények), MatChart (`bars`), TtTipp, TortCards.
- **Ne ismételd:** matek 5–6/17 és matek 9–10/14 (átlag, medián, középértékek értelmezése) – itt a függvény
  mechanizmusa és a rendezés; a diagram csak egy pillantás (a 13-ban részletes).
- **Buktatók:** **ellenőrizendő**, hogy a magyar nyelvű táblázatkezelőkben a `SZUM` a szűréssel elrejtett sorokat
  is összeadja-e (és a `RÉSZÖSSZEG` nem) – ha a gyártás nem tudja forrással igazolni, ez az állítás kimarad, és a 6.
  lépés csak az elrejtést mutatja. A neveket a TortCards ne fedje (a dk 5–6 METRIKAK: a `draw` szorozza az alfát –
  előtte `al(1)`).
- **Lektor:** nem kell.

### 13 · `13-szimulacio` – Hány nap alatt tudja meg az egész iskola?

- **Fejléc:** `témakör: 7. Táblázatkezelés`.
- **Tanulási cél:**
  - „tapasztalatokkal rendelkezik hétköznapi jelenségek számítógépes szimulációjáról”;
  - „az adatok szemléltetéséhez diagramot készít”;
  - „Az adatok grafikus ábrázolási lehetőségei. Diagram létrehozása, szerkesztése. Diagramtípusok”;
  - tevékenység: „Egy-egy adatsorból többféle diagram készítése, az adatok megtévesztő ábrázolásának felismerése”;
    „Más tantárgyakhoz kapcsolódó projektben az adatok feldolgozása táblázatkezelő program segítségével”.
- **Tévhitek:**
  - „Ha mindenki naponta 2 embernek mondja el, 600 diákhoz 300 nap kell.” (A továbbadók száma nő – kb. egy hét.)
  - „A szimuláció megjósolja a jövőt.” (Egy szabály következményét mutatja; a valóság több mindentől függ.)
  - „A kördiagram mindenre jó.” (Időbeli változásra nem.)
  - „Egy adatsor = egy diagram.” (Ugyanaz az adat napi újként és összesítve más történetet mesél.)
- **Kulcsvizuál:** bal oldalon a táblázat (nap, tudja, új); fent két paramétercella (`B1`: iskola létszáma, `B2`:
  naponta hány embernek mondja); jobb oldalon a vonaldiagram, amely **soronként rajzolódik**, ahogy a képlet lefelé
  másolódik. A paramétercellák csúszkával állíthatók – a teljes oszlop és a görbe azonnal újraszámolódik.
- **Lépésvázlat:**
  1. *Tippelj!* „600 diák, mindenki, aki tudja, naponta 2 embernek mondja el. Hány nap alatt tudja meg mindenki?”
     (kb. 300 nap / kb. egy hónap / kb. egy hét).
  2. A **modell szabálya** szóban: aki tudja, továbbadja; akinek már mondták, annak nem újdonság (egyszerűsítés,
     kimondva).
  3. **Egy sor = egy nap:** `=MIN($B$1;C2+$B$2*C2*($B$1-C2)/$B$1)` – az előző sorra relatív, a paraméterekre
     abszolút hivatkozás (hivatkozás a 11-re).
  4. Lemásolva lefelé 20 napra – a görbe soronként nő.
  5. **Diagram a táblázatból:** a kijelölt tartomány → adatsor; a csúszka a paramétert állítja, a diagram vele
     változik (élő kapcsolat).
  6. **Diagramtípus:** ugyanaz az adat oszlop-, vonal- és kördiagramon – melyik illik időbeli változáshoz?
     *Tévhit-lépés* (kör).
  7. Napi új vagy összes? Két diagram ugyanabból – „púp” és „S”; melyik mit mond? Megtévesztő ábrázolás: a levágott
     tengelyre hivatkozás (matek 9–10/14).
  8. A modell határa: nem mindenki találkozik mindenkivel; a szimuláció kérdést ad, nem jóslatot.
  9. Összefoglaló képben: szabály → képlet → másolás → diagram.
- **Tippelj előbb!** 1. lépés; helyes: „kb. egy hét”.
- **Interaktív:** két csúszka (létszám 100–1000, naponta 0,5–2 ember), diagramtípus-gombok, „napi új / összes”
  kapcsoló, a képlet kijelölése a cellában.
- **Adatok:** *(modell)* a szabály. *(számolt)* 600 fő, 2 ember/nap, 1 kezdővel a `MIN`-nel korlátozott képlettel:
  1; 3; 9; 26,6; 77,5; 212,4; 486,9; 600 – a 7. napon mindenki tudja. 1 ember/nappal: a 13. napra kb. 600. **A `MIN`
  nélküli képlet 2 ember/nap fölött túllő** (Pythonnal: 670 a 7. napon, utána ingadozik) – a leckében a korlátozott
  képlet áll, és a csúszka teteje 2. A számokat a DigSheet számolja (a `.md` csak a paramétereket adja).
- **Modulok:** DigSheet, MatChart (`line`, `bars`, `pie`, `morph`), TtTipp.
- **Ne ismételd:** matek 7–8/13 (melyik diagram melyik táblázat; „együtt nő ≠ okozza”), matek 9–10/14 (levágott
  tengely) – csak hivatkozás; biológia 9–10 vagy más járványmodell: ha van, hivatkozz rá (a terv nem talált ilyet).
- **Buktatók:** a képlet a panelen hosszú – a `képlet:` sor helyett a vásznon a szerkesztőlécen jelenjen meg, a panel
  csak elmondja. Tört embereket a táblázat egészre kerekítve mutasson (`KEREKÍTÉS` – a képlet része vagy cellaformátum;
  a panel kimondja). A témaválasztás ártalmatlan: hír/hír­esemény (pl. „jön a hó­szünet”) kitalált, nem betegség.
- **Lektor:** nem kell.

### 14 · `14-ajanlo` – Miért pont ezt ajánlja következőnek?

- **Fejléc:** `témakör: 8. Az információs társadalom, e-Világ`. Spec: `"review": ["online biztonság"]`.
- **Tanulási cél:**
  - „ismeri a digitális környezet, az e-Világ etikai problémáit”;
  - „A digitális eszközök egészségre és személyiségre gyakorolt hatásai”;
  - tevékenység: „Megfigyelések végzése és értelmezése a közösségi portálokon, keresőmotorok használata közben
    rögzített szokásokról, érdeklődési körökről, személyes profilokról”;
  - Fogalmak: „virtuális személyiség, … digitális eszközöktől való függőség”;
  - „ismeri az információs technológia fejlődésének gazdasági, környezeti, kulturális hatásait”.
- **Tévhitek:**
  - „Az ajánló ismer engem.” (Számokat hasonlít össze: kik kedvelték ugyanazt.)
  - „Azt látom, amit választok.” (Választani abból tudsz, amit eléd tesz.)
  - „Csak a nekem tetsző dolgokat mutatja, ez jó.” (Szűkülhet: **buborék**.)
  - „Az ingyenes szolgáltatás ingyen van.” (A figyelmeddel fizetsz – hivatkozás dk 5–6/15.)
- **Kulcsvizuál:** kitalált videómegosztó (DigUI, semleges) – egy táblázat: sorok = kitalált nézők (monogram), oszlopok
  = videótémák, cellában kedvelés. „Akik ezt kedvelték, azt is…” – a hasonló sorok összekötve; a „te” sorod üres
  helyére a hasonlók kedvelései javaslatként úsznak. Jobbra egy „hét” idővonala: minden nap a legjobb javaslatot nézed –
  a témák színes csíkja egyre egyszínűbb.
- **Lépésvázlat:**
  1. *Tippelj!* „Két focis videót kedveltél. Mit ajánl a gép harmadiknak?” (még egy focist / valami teljesen mást /
     amit a hozzád hasonlók néztek).
  2. **Profil:** kedvelés, megnézés, megállás egy képnél – mind szám a profilban (a **virtuális személyiség** része).
  3. **Együttes szűrés:** a hasonló nézők (egyező kedvelések száma) – a „szomszédok” kedvelései rangsorolva.
  4. A **visszacsatolás:** amit megnézel, bekerül a profilba → hasonlót ajánl → megint megnézed. A témacsík szűkül:
     **buborék**. *Tévhit-lépés.*
  5. Felfedezés-csúszka: ha a javaslatok 20 %-a véletlen téma, a csík színes marad.
  6. Mi a cél? Hogy minél tovább maradj – automatikus lejátszás, végtelen görgetés (a „következő” mindig ott van).
     **Függőség**: amikor nehéz abbahagyni, és más elmarad (alvás, barátok).
  7. Mit tehetsz: előzmények szüneteltetése, „nem érdekel” jelölés, időkorlát, értesítések kikapcsolása – semleges
     kapcsolók (DigUI `toggle`); és hogy szólhatsz, ha nem megy egyedül.
  8. A háttér: minden ajánlás és videó egy adatközpontban fut; az adatközpontok 2024-ben a világ áramának kb. 1,5 %-át
     használták (IEA) – a **környezeti hatás** egy mondatban.
  9. Összefoglaló képben: profil → hasonlók → javaslat → visszacsatolás; és a te két kapcsolód (felfedezés, idő).
- **Tippelj előbb!** 1. lépés; helyes: „amit a hozzád hasonlók néztek”.
- **Interaktív:** kedvelés-cellák kattintásra; „egy hét” lejátszás; felfedezés-csúszka (0–50 %); kapcsolók a 7.
  lépésben (a javaslatsáv változik).
- **Adatok:**
  - *(kitalált példa)* a néző–téma táblázat (seedelt), a témák iskolai/hobbi témák (foci, rajz, kutya, főzés, zene,
    tudomány…), egyik sem valódi csatorna vagy személy.
  - *(részben)* IEA *Energy and AI* (2025. április): az adatközpontok áramfogyasztása 2024-ben kb. 415 TWh, a világ
    áramának kb. 1,5 %-a; előrejelzés 2030-ra kb. 945 TWh. Az IEA későbbi frissítése (*Key questions on energy and
    AI*): 2025-ben kb. 485 TWh, 2030-ra kb. 950 TWh. Keresési összefoglalóból, 2026-12-08 – **gyártáskor az IEA
    oldalát nyisd meg**, és a `.md`-be `(2024, frissítendő)` jelzővel írd.
  - Képernyőidőről, alvásról, függőségről **szám nem kerül** a leckébe, csak ha a lektor forrást ad.
- **Modulok:** DigUI (`phone`, `post`, `toggle`, `avatar`), MatChart (a témacsík `bars` vagy saját), TtTipp.
- **Ne ismételd:** dk 5–6/15 4. lépés (kedvelés → ajánlott sáv) – itt a hasonló felhasználók, a visszacsatolás és a
  felfedezés az új; dk 5–6/16 (álhír) – nem téma.
- **Buktatók:** valódi platform neve, logója, színvilága sehol (a tanári megjegyzésben sem kell). Nem moralizál, nem
  ijeszt („a gép gonosz”); a mechanizmus és a választás a téma. A függőséget nem diagnosztizálja („ha úgy érzed, nem
  tudod abbahagyni, beszélj róla egy felnőttel”). Az IEA-szám nem az ajánlók fogyasztása – a mondat így fogalmazzon.
- **Lektor:** **kötelező** – online gyermekvédelmi / médiaértési szakember.

### 15 · `15-szojoslas` – Honnan tudja a telefon, mi lesz a következő szavad?

- **Fejléc:** `témakör: 8. Az információs társadalom, e-Világ`. Spec: `"review"` nélkül (ajánlott lektor, 2. fejezet).
- **Tanulási cél:**
  - „ismeri az információs társadalom múltját, jelenét és várható jövőjét”;
  - „Az információ szerepe a modern társadalomban”;
  - „ismeri a digitális környezet, az e-Világ etikai problémáit”;
  - (4.) „ismeri és kritikusan használja a nyelvi eszközöket (például helyesírás-ellenőrzés, elválasztás)”;
  - (4.) „etikus módon használja fel az információforrásokat, tisztában van a hivatkozás szabályaival”.
- **Tévhitek:**
  - „A telefon érti, mit akarok mondani.” (Megszámolta, mi szokott következni.)
  - „Ami folyékonyan hangzik, az igaz.” (A valószínű folytatás nem ellenőrzött tény.)
  - „A gép semleges.” (Azt ismétli, ami a szövegeiben gyakori.)
  - „Az MI-t nem kell ellenőrizni, mert gép.” (Forrást kell keresni – hivatkozás dk 5–6/16.)
- **Kulcsvizuál:** telefon (DigUI `phone`) billentyűzettel, felette három javaslatgomb. Mellette egy kis **szöveg**
  (12–20 saját, kitalált iskolai mondat), és belőle számolt **szópár-táblázat**: „a(z) X után hányszor jött Y”. A
  javaslatgombok a táblázat három legnagyobb értéke. A gép „mondatot ír”: mindig a legvalószínűbbet választja, vagy
  csúszkával véletlenebbül.
- **Lépésvázlat:**
  1. *Tippelj!* „»Holnap lesz a…« – honnan tudja a telefon, hogy »dolgozat« jön?” (ismeri a naptáradat / megszámolta,
     mi szokott jönni / véletlenül találta el).
  2. **Számolás:** a mintaszövegben minden szópár egy jel; a táblázat cellái nőnek.
  3. **Jóslás:** a következő szó = a legnagyobb szám a sorban; három javaslat. A diák új mondatot ad a szöveghez
     (csempékből), a táblázat frissül.
  4. **Írás gépi módra:** szóról szóra a legvalószínűbb – folyékony, de ismétlődik; a „véletlen” csúszkával
     változatosabb, de zavarosabb.
  5. *Tévhit-lépés:* a gép magabiztosan „állít” valamit, ami a mintaszövegben sincs úgy (két mondat összevarrása: „a
     matekdolgozat elmarad” – sosem volt ilyen mondat). A valószínű ≠ igaz.
  6. **Torzítás:** ha a szövegben egy szó sokszor áll együtt egy másikkal, a gép mindig azt párosítja – a minta
     megváltoztatása megváltoztatja a gépet.
  7. **A nagy nyelvi modellek** ugyanígy a következő szóelemet választják, de nem táblázatból, hanem rengeteg szövegből
     tanult számokból, és sok előző szót figyelnek – ettől sokkal jobbak, de ugyanúgy tévedhetnek. Egy mondat, óvatosan.
  8. Etika: gépi szöveg az iskolában – jelöld, ha használtad, ellenőrizd forrásból, ne adj meg személyes adatot.
  9. Összefoglaló képben: szöveg → számolás → valószínű folytatás → ellenőrzés (te).
- **Tippelj előbb!** 1. lépés; helyes: „megszámolta, mi szokott jönni”.
- **Interaktív:** billentyű-csempék (a diák mondatot rak össze, a javaslatgombok élnek); „új mondat a szöveghez”;
  véletlen-csúszka (seedelt); „írj egy mondatot” gomb.
- **Adatok:** *(kitalált példa)* a mintaszöveg a `.md` feliratai (saját mondatok, nem idézet, nem valódi személy);
  a táblázat a kódból számolódik. A nagy nyelvi modellek tanítószövegének méretére **nincs szám** a leckében
  *(ellenőrizendő – ha a lektor forrást ad, a tanári megjegyzésbe)*.
- **Modulok:** DigUI (`phone`, `notif`), MatChart (a sor értékei oszlopként), TtTipp, TortCards.
- **Ne ismételd:** dk 5–6/11 (helyesírás-ellenőrző szótárral) – itt a valószínűség az új; dk 5–6/16 (álhír, keresés)
  – hivatkozás.
- **Buktatók:** a „gép tud / gondol / hazudik” szó sehol (19. fejezet, 5. fejezet 4.). Nincs termék- vagy
  szolgáltatásnév. A mintaszöveg ártalmatlan, iskolai (étkezés, órarend, sport), nem sért senkit; a 6. lépés torzítás-
  példája ne sztereotípia legyen (pl. „a hétfő után mindig »fárasztó« jön”). A szópár-táblázat 22 px-es feliratokkal
  csak kb. 8 × 8 cellát bír – a teljes táblából a kiemelt sor látszik.
- **Lektor:** ajánlott – informatikus (nyelvtechnológia) a 7. lépés mondatára.

### 16 · `16-mem` – Szabad-e mémet csinálni az osztálytársad fotójából?

- **Fejléc:** `témakör: 8. Az információs társadalom, e-Világ`. Spec: `"review": ["online biztonság"]`,
  `"sources": true`.
- **Tanulási cél:**
  - „védekezik az internetes zaklatás különböző formái ellen, szükség esetén segítséget kér”;
  - „ismeri a digitális környezet, az e-Világ etikai problémáit”;
  - „online gyakorolja az állampolgári jogokat és kötelességeket”;
  - (4.) „etikus módon használja fel az információforrásokat, tisztában van a hivatkozás szabályaival”; „Az
    információforrások etikus felhasználásának kérdései”;
  - (5.) Fogalmak: „információforrások etikus felhasználása”;
  - (2.) „ismeri és betartja az elektronikus kommunikációs szabályokat”.
- **Tévhitek:**
  - „Ami fent van a neten, azt szabad felhasználni.” (A kép alkotójáé; felhasználni engedéllyel vagy a licence
    szerint lehet.)
  - „Ha én fotóztam, azt csinálok vele, amit akarok.” (A rajta szereplőnek is van joga a saját képmásához.)
  - „Csak vicc volt.” (Ha bánt, és terjed, zaklatás lehet – a hatás számít, nem a szándék.)
  - „Nem én küldtem el először, nem az én dolgom.” (A szemlélő megállíthatja a láncot.)
- **Kulcsvizuál:** egy kitalált, saját rajzú jelenet: „Bence” lefotózza „Dórit” (monogramos körök, nincs arc), amint
  elesik az udvaron; a fotó egy mém-kártyára kerül (a felirata elmosott – DigUI `blurMsg`; bántó szöveg nem látszik).
  Mellette a kép „**három jogának**” címkéje: az alkotóé (fotós), a szereplőé (képmás), és a mém sablonjáé (ha más
  képét használja). Lent a **továbbküldési fa** (MatGraf `layout`/`tree`): 1 → 3 → 9 → 27; minden csúcsnál
  „továbbküldöm / nem küldöm” – a „nem” egy egész ágat szürkít.
- **Lépésvázlat:**
  1. *Tippelj!* „Bence a saját telefonjával fotózott. Kié a döntés, hogy a kép felkerülhet-e a csoportba?” (csak
     Bencéé / Dórié is / bárkié a csoportban).
  2. **Szerzői jog:** a fotó alkotójáé – a mém sablonja másé lehet (a „Bármi a neten” nem szabad préda).
  3. **Képmás:** a rajta szereplő hozzájárulása kell – különösen, ha a kép kínos. (Jogi részletek nélkül, „általában”.)
  4. **Creative Commons:** ha szabadon felhasználható képet keresel – a licenc építőkockái (név feltüntetése, azonos
     feltételekkel, nem kereskedelmi, ne változtasd) saját, szöveges csempékként; a diák összerak egy licencet, a lecke
     kiírja, mit szabad vele. Forrásmegjelölés: szerző, cím, licenc (hivatkozás dk 5–6/11 7. lépésére).
  5. **A terjedés:** a továbbküldési fa két lépésben háromszorozódik; a képernyőképpel törölt kép is megmarad
     (hivatkozás dk 5–6/15 5. lépésére).
  6. *Tévhit-lépés:* „csak vicc” – Dóri oldala: ugyanaz a kép az ő telefonján, újra és újra. Mikor **zaklatás**: ha
     bánt, ismétlődik, és sokan látják. Formái egy-egy kártyán: kiközösítés, csúfolás, kép továbbküldése, álprofil
     (szöveg nélkül, rajzolt ikonnal).
  7. A **szemlélő:** a fa ágai – minden „nem küldöm tovább” és „szólok” levág egy ágat. A diák kattint, a fa összeszűkül.
  8. **Segítségkérés:** mentsd el (képernyőkép), tiltsd le, jelentsd a felületen, szólj egy felnőttnek, akiben
     megbízol; **Kék Vonal: 116-111** (ingyenes, névtelen, 0–24). Ha valakit bántanak: ne válaszolj bántóan, állj mellé.
  9. Összefoglaló képben: a kép három joga + a lánc, amit te állítasz meg.
- **Tippelj előbb!** 1. lépés; helyes: „Dórié is”.
- **Interaktív:** a licenc-csempék kombinálása (a kimenet: „szabad: …/ nem szabad: …”), a továbbküldési fa csúcsainak
  kattintása (ág levágása), a segítség-lépések kártyái sorrendbe rakhatók (TortCards).
- **Adatok:**
  - *(ellenőrizve)* Kék Vonal Gyermekkrízis Alapítvány: **116-111**, „Anonim, ingyenes, 0-24”; chat 13:00–21:00
    (kek-vonal.hu, 2026-12-08). Használat előtt újra ellenőrizendő.
  - *(részben)* NMHH Internet Hotline: online bejelentés, a kategóriák között az online zaklatás (nmhh.hu/internethotline;
    az NMHH angol oldala és keresési összefoglaló alapján, 2026-12-08) – a tanári megjegyzésbe; a hotline nem hatóság,
    eljárást nem folytat.
  - *(ellenőrizve)* Creative Commons 4.0: 2013 novemberében jelent meg, hat licenc (BY, BY-SA, BY-NC, BY-ND, BY-NC-SA,
    BY-NC-ND); a CC0 külön eszköz (creativecommons.org, 2026-12-08). A **hivatalos CC-ikonok nem kerülnek** a leckébe
    (saját szöveges csempék).
  - *(részben)* Ptk. 2:48. § (1): a képmás elkészítéséhez és felhasználásához az érintett hozzájárulása szükséges;
    (2) kivételek (tömegfelvétel, nyilvános közéleti szereplés) – **gyártáskor a njt.hu hatályos szövegével
    ellenőrizendő**, csak a tanári megjegyzésben, jogszabályhellyel.
  - *(ellenőrizve a magyar 7–8 tervben)* Szjt. 31. §: a szerzői jog a szerző halálát követő 70 évig tart – itt csak
    egy megjegyzés-mondat, ha kell.
- **Modulok:** DigUI (`chat`, `post`, `blurMsg`, `avatar`, `notif`), MatGraf (`layout`, `tree`, `collapse`), TtTipp,
  TortCards.
- **Ne ismételd:** dk 5–6/15 7. lépés (a bántalmazás négy lépése), 5. lépés (a másolat megmarad) – itt a kép jogai, a
  terjedés mértéke és a szemlélő az új; dk 5–6/11 (forrásjelölés) – hivatkozás.
- **Buktatók:**
  - Hangnem (19. fejezet): tájékoztat, nem ijeszt; nincs áldozathibáztatás („miért hagyta magát lefotózni”); nincs
    bántó szöveg a vásznon; Bencét nem minősítjük („rossz gyerek”), a tettet igen.
  - Jog: „általában”, „a törvény szerint” – konkrét jogi következményt (büntetés, kártérítés) a lecke **nem** ír;
    a „lehet bűncselekmény is” mondat csak forrással (ellenőrizendő: Btk. zaklatás-tényállás), különben kimarad.
  - Az álprofil, a kiközösítés ikonja ne legyen ijesztő; a „Kíváncsi”/„hacker” figura tilos.
  - Telefonszám csak a 116-111 (és a 112, ha élet veszélyben – 19. fejezet).
- **Lektor:** **kötelező** – online gyermekvédelmi szakember; ajánlott: jogász (képmás, szerzői jog).

### 17 · `17-tomorites` – Ha a tömörítő kisebbé teszi a fájlt, miért nem tömörítem újra és újra?

- **Fejléc:** `témakör: 9. A digitális eszközök használata`. Spec: `"sources": true`.
- **Tanulási cél:**
  - „tapasztalatokkal rendelkezik a digitális jelek minőségével, kódolásával, tömörítésével, továbbításával
    kapcsolatos problémák kezeléséről”;
  - „Az operációs rendszer segédprogramjai. Az állományok és könyvtárak tömörítése”;
  - tevékenység: „Adatok tömörített tárolása, továbbítása a hálózaton keresztül az együttműködés érdekében”;
  - Fogalmak: „digitalizálás minősége, kódolás, … állományok és könyvtárak tömörítése”;
  - (6.) „digitális eszközökkel önállóan rögzít és tárol képet, hangot és videót”; „digitális képeken képkorrekciót
    hajt végre”.
- **Tévhitek:**
  - „A tömörítés kidobja a fölösleget, ezért valami mindig elvész.” (A veszteségmentesnél bitre ugyanaz jön vissza.)
  - „Ha egyszer kisebb lett, újratömörítve még kisebb lesz.” (A tömörített adat már nem ismétlődik – nő is lehet.)
  - „Minden fájl tömöríthető.” (A véletlen adat nem; mindenre jó tömörítő nem létezhet.)
  - „A JPEG minőségromlása láthatatlan.” (Erős tömörítésnél 8 × 8-as kockák látszanak.)
- **Kulcsvizuál:** három „fájl” egymás alatt bájtszalagként (DigBit `bytes`): egy pixelrajz sora, egy ismétlődő
  mondat, véletlen bájtok. Tömörítéskor a szalag összehúzódik (az ismétlődő részek helyén rövid jel: „10 × fehér”,
  „vissza 15, hossz 14”), a véletlen nem. Második rész: egy saját rajzolt „fotó” (DigPixel `fromDraw`) 8 × 8-as
  blokkokra bontva, minőség-csúszkával.
- **Lépésvázlat:**
  1. *Tippelj!* „A tömörítő 600 bájtból 30-at csinált. Újra tömörítem. Mi lesz?” (még kisebb / ugyanakkora / kicsit
     nagyobb).
  2. **Futamhossz:** egy pixelsor „10 fehér, 4 fekete, 6 fehér” – 20 helyett 6 szám. Hol jó, hol rossz (zajos sor).
  3. **Szótár:** ismétlődő szövegrész helyett hivatkozás („vissza 15, hossz 14”) – ezt teszik a tömörített mappák is
     (**állományok és könyvtárak tömörítése**: sok fájl egy csomagban).
  4. **Veszteségmentes:** kicsomagolva bájtra ugyanaz (a két szalag összevetve, mind zöld).
  5. *Tévhit-lépés:* újratömörítve 30 → 39 bájt; véletlen 600 → 611. Miért? A tömörített adatban nincs ismétlés; és
     mindent nem lehet rövidebbre írni: 256 különböző 8 bites fájl van, de csak 255 rövidebb (**skatulya-elv**, a
     lecke megszámolja).
  6. **Veszteséges** (kép): 8 × 8-as blokkok, a finom részletek elhagyása – a minőség-csúszkán a méret és a
     kockásság együtt mozog (*egyszerűsített modell*).
  7. Újramentés, átméretezés, újra: a sokszor továbbküldött kép egyre kockásabb (**digitalizálás minősége**).
     Képkorrekció (fényerő, kontraszt) után mentéskor újra veszít.
  8. Mikor melyik: szöveg, program, táblázat → veszteségmentes; fotó, videó, hang → veszteséges (hivatkozás dk 5–6/14
     7. lépésére: „csak a változást”). Kisebb fájl: gyorsabb küldés, kevesebb tárhely.
  9. Összefoglaló képben: két ág – „ugyanaz jön vissza” / „hasonló jön vissza”.
- **Tippelj előbb!** 1. lépés; helyes: „kicsit nagyobb”.
- **Interaktív:** a pixelsor celláinak átfestése (a futamhossz-kód élőben); a mondat szerkesztése csempékkel; a
  „tömörítsd újra” gomb; minőség-csúszka; „mentsd újra 10-szer” gomb.
- **Adatok:**
  - *(számolt, Python `zlib`, 9-es szint, 2026-12-08)* „Az alma piros. ” × 40 = 600 bájt → 30 bájt → újra 39 bájt;
    600 véletlen bájt → 611 → 622. A lecke **saját, egyszerűsített** tömörítőt futtat (futamhossz + szótár), ezért a
    saját számai mások lesznek: a panel a lecke számait mondja, a `zlib`-számok csak a tanári megjegyzésben, „egy
    valódi tömörítő” néven. A „modell” bélyeg kötelező.
  - *(számolt)* 2⁸ = 256 fájl 8 biten; 1 + 2 + … + 2⁷ = 255 rövidebb bitsor.
  - *(ellenőrizve)* JPEG: ITU-T T.81 (1992. szeptember; azonos: ISO/IEC 10918-1) – a kép 8 × 8-as blokkokban,
    koszinusz-transzformáció és kvantálás (itu.int, 2026-12-08). A lecke modellje ezt **egyszerűsíti** (blokkátlag +
    kevés minta), és kimondja.
- **Modulok:** DigPixel (`fromDraw`, `grid`, `zoom`, `ops.bright`), DigBit (`bytes`, `size`), TtTipp. A futamhossz-
  és szótáras tömörítő, a blokkmodell a lecke saját kódja.
- **Ne ismételd:** dk 5–6/14 (fájlméret, „csak a változás”), dk 5–6/13 (pixel, fájlméret) – hivatkozás.
- **Buktatók:** a „sokszor újramentett” romlás valódi JPEG-nél **ugyanazzal a minőséggel, változtatás nélkül** mentve
  kicsi lehet; főleg átméretezés, vágás, eltérő minőség és szerkesztés után nő – a lecke a modellt így állítsa be, és a
  megjegyzés mondja ki. Formátum- és programnév (ZIP, JPEG) egyszer, zárójelben, magyarázva.
- **Lektor:** nem kell.

---

## 4. Építőkockák és gyártási sorrend

A modulszabály a 16. fejezeté: blokk `/* ── MODUL: Név (Ns) · forrás: … ── */`-tól `/* ── MODUL VÉGE: Név ── */`-ig;
**bájtra azonos** másolás, md5-tel ellenőrizve (a fejlécsor elejétől a `MODUL VÉGE` sor végéig, **az utolsó újsor
nélkül**, UTF-8); függőségi sorrend a fájlban. Új blokkhatár: `/* ── MODUL: <név> (<Névtér>) · forrás:
digitalis-kultura-7-8/NN-slug, <dátum> · v<…> ── */`.

### 4.1 Átvett modulok (változtatás nélkül)

Az md5-öket 2026-12-08-án számoltuk az összes commitolt leckén (`leckek/*/*.html`): mindegyik modulnak csak ez az egy
változata fordul elő a felsorolt helyeken (TortCards: a `tortenelem-5-6/18` eltér – **ne onnan**).

| Modul | md5 | Másold innen (sorok) | Leckék itt | Függés |
|---|---|---|---|---|
| `TtTipp` | `fa839199626ca8aa31f3693a24150d81` | `digitalis-kultura-5-6/02-ciklus` (190–336) | mind | – |
| `DigUI` | `f1db216d3966fdf16e9d4abe0dbf3f0b` | `digitalis-kultura-5-6/15-labnyom` (518–1119) | 05, 08, 14, 15, 16 | – |
| `DigDoc` v1.1 | `2d8e4b654f53b79f0206112dc4732fda` | `digitalis-kultura-5-6/10-formazas` (425–1168) | 08, 09 | – |
| `DigPixel` | `f273cb2f14ad9eef768f93c12e60f619` | `digitalis-kultura-5-6/13-pixel` (629–1093) | 10, 17 | – |
| `DigBit` v1.1 | `d0c04117765277012eddb23ad3dcec6b` | `digitalis-kultura-5-6/17-szamitogep` (840–1090) | 05, 08, 17 | – |
| `MatGraf` | `1aed606e543be455b8f7d9e1ba2269f7` | `digitalis-kultura-5-6/17-szamitogep` (410–690) | 03, 06, 09, 16 | – |
| `TortCards` | `2c411077c00d1ba0d984102651b64c44` | `digitalis-kultura-5-6/17-szamitogep` (270–408) | 02, 12, 15, 16 | – |
| `BioPlot` v1.1 | `8cfac9990fa2cfcb862d69c69617ef76` | `digitalis-kultura-5-6/07-szenzor` (2282–2543) | 07, 09 | – (a dk 5–6 tervének `c38b534d`-je elavult: karbantartás 1, C) |
| `MatChart` v1.1 | `02e3710065229ffbf2fd7f1ac155933a` | `matematika-7-8/13-diagramok` (538–1056) | 01, 12, 13, 14, 15 | ha van `shared/matek/mtext.js` (`MatQ`), pontos átlagot számol – nem kötelező |

A **bővülő** modulok kiinduló változata (4.2, 4.3): `DigBlock` v1.1 `03e7c84ab27881f49343cc51cd15d2fe`
(`digitalis-kultura-5-6/02-ciklus`, 337–1415), `DigRobot` v1.1 `35c90f04d2a446cbb1c60dd20c545908`
(`digitalis-kultura-5-6/07-szenzor`, 1540–2281). A gazdán kívül **senki** nem a v1.1-et másolja, hanem a gazda
commitolt v1.2-jét (az md5-öt a gazda jelentése és a gazda commitja adja; a felhasználó lecke azzal veti össze).

**Nem veszel át:** `TortMap`, `TortTimeline`, `TortSource`, `FoldChart`, `MagHang`, `MagText`, `Kem…`, `Bio…`
(a BioPlot kivételével), `Mat…` (a MatChart, MatGraf kivételével).

### 4.2 Új és bővített modulok

Közös szabály (dk 5–6 terv 4.2): `Dig…` névtér; API-leírás a blokk elején; csak a Lesson motorra épül; minden felirat
`{s, k}` és **csak** `L.tx` / `L.pill` írja ki; alfa: a modul a globalAlpha-t `ga() · a`-ra **állítja** (nem szoroz),
a vonalstílust visszaállítja; minimális betűméret 22 px (blokkfelirat, cellaszöveg 24 px); ikonok rajzolt útvonalak;
**zárt képletű, determinisztikus** állapot (nincs `Math.random`, csak `U.rngh`); a változásnapló a blokk fejében.
Bővítésnél a régi hívások ugyanazt a képet adják (a gazda egy dk 5–6-leckét ideiglenes másolaton az új blokkal
lefuttat, és a QA-képeket összeveti – a jelentésben).

#### `DigSheet` – táblázatrács, képlet, hivatkozás (új · gazda: `11-cellahivatkozas`; felhasználó: 07, 12, 13)

```text
/* ── MODUL: Táblázat (DigSheet) · forrás: digitalis-kultura-7-8/11-cellahivatkozas, <dátum> ── */
Függ: Lesson. (A diagramhoz a lecke a MatChart-ot hívja a DigSheet.series kimenetével.)

── Modell (adat, nem rajz) ──
const S = DigSheet.create({cols: 6, rows: 30, cells: {A1: 'Név', B2: 12, C2: '=B2/$B$7'}, fmt: {C: {d: 1, pct: true}}})
   Cellatartalom: szám | szöveg | képlet ('=' kezdetű sztring). Szöveg „számnak látszó” is lehet ('12 ' – a 12. lecke
   adattípus-tévhite): S.type(ref) → 'szám' | 'szöveg' | 'képlet' | 'üres'.
S.get(ref) → {raw, v (érték: szám | szöveg | logikai | {err: 'zéróosztó'|'hiv'|'név'|'érték'|'kör'}), deps: [ref…]}
S.set(ref, raw) · S.setMany({ref: raw}) → újraszámolás függőségi sorrendben; körhivatkozás → {err: 'kör'} (nem fagy)
S.changed → [ref…] (az utolsó set óta újraszámolt cellák – a villanáshoz)
DigSheet.parse(f) → {ast, refs: [{ref, abs: [oszlop$, sor$], range?}], fns: [név…]} | {err, at}
   Nyelv: + − * / ^ & (összefűz), = <> < > <= >=, zárójel, szám tizedesvesszővel, "szöveg", hivatkozás A1 $A$1 A$1 $A1,
   tartomány A1:B5, függvény NÉV(arg; arg) – PONTOSVESSZŐ elválasztó. Függvények (zárt lista, magyar nevek):
   SZUM ÁTLAG MIN MAX DARAB DARABTELI HA KEREKÍTÉS (a lecke bővítheti: DigSheet.fn(név, impl) – a katalógus a 11-ben
   teljes). DARABTELI feltétele: ">=50", "7.b" (egyenlő), szám.
DigSheet.shift(f, dr, dc) → a képlet szövege dr sorral, dc oszloppal arrébb másolva (a relatív részek csúsznak, a $-os
   nem; lapon kívülre csúszó hivatkozás → '#HIV!' alak, err: 'hiv')
S.copy(src, dst) · S.fill(src, 'le' | 'jobbra', n) → a célcellák képlete shift-tel
DigSheet.cycle(ref) → a következő alak: B7 → $B$7 → B$7 → $B7 → B7 (a kattintásos váltáshoz)
S.sort(range, {key: oszlop, dir: 'növekvő'|'csökkenő', key2, rows: true (soronként) | false (csak a kulcsoszlop –
   a 12 tévhit-demója)}) → perm (régi sorindex → új; az animációhoz) · S.filter(range, oszlop, pred) → látható sorok
   (rejtett ≠ törölt; S.hidden(row)) · S.series(range) → [szám…] (szöveg/üres → null)
DigSheet.fmt(v, {d, pct, unit}) → magyar alak (tizedesvessző, ezres szóköz, valódi mínusz, „%”); hibaérték → a
   '<err> hiba' .md-kulcs szövege (pl. 'zéróosztó hiba: #ZÉRÓOSZTÓ!')

── Nézet ──
const V = DigSheet.view(L, S, {x, y, cw: [px…] | px, rh: 40, rows: [r0, r1], cols: [c0, c1], hdr: true, show: 'érték' |
   'képlet', sel: ref, hi: {ref: szín}, flash: t (a S.changed cellák .4 mp villanása), dim: [ref…], align: 'auto'
   (szám jobbra, szöveg balra – a 12 tévhitéhez), a, s: 1})
   Oszlopfej (A, B, …) és sorszám: kódban rögzített jel (mint a tengelyszám); minden cellaszöveg L.tx-szel, a cella
   md-kulcsával (ha van). Cellaszélesség: a tartalomhoz mérve (L.measure), fix doboz nincs; túl hosszú szöveg „…”.
V.cell(ref) → {x, y, w, h} · V.hit(px, py) → ref | null · V.range(r) → {x, y, w, h}
DigSheet.bar(L, S, ref, {x, y, w, a}) → szerkesztőléc: „C2 | =B2/$B$7”, a hivatkozások a dep-színekkel
DigSheet.deps(L, V, S, ref, {u (0..1 kirajzolás), a}) → színes keret a hivatkozott cellák/tartományok körül + nyíl
   a kijelölt cellába (szaggatott; a szín a bar() színével azonos)
DigSheet.copyAnim(L, V, S, src, dst, u, {a}) → a képlet „csúszása”: a nyilak u szerint vándorolnak; u = 1: a cél
   képlete (zárt képlet – visszalépés-biztos)
DigSheet.sortAnim(L, V, S, perm, u, {a, cols}) → a sorok kártyaként a helyükre csúsznak (cols: csak ezek mozognak)
DigSheet.handle(L, V, ref) → kitöltőfogó a cella jobb alsó sarkában; húzásra {to: ref} (a lecke dönt, mikor másol)

── Feliratok (.md) ── 'zéróosztó hiba', 'hiv hiba', 'név hiba', 'érték hiba', 'kör hiba' (a hibaérték szövege) ·
   '<ref> képlet' (a lecke kezdő képletei, pl. 'C2 képlet: =B2/$B$7') · '<ref> felirat' (szöveges cella) ·
   'sor N' (soronkénti adat „Anna; 7.b; 12,4; 56” – a B3 build-típusig; DigSheet.row(k) bontja, és szól, ha az
   oszlopszám nem egyezik)
── QA ── L.checks(): minden '<ref> képlet' parse → ok, nincs körhivatkozás, a függvénynév a listán van; a kiírt
   eredmény (pl. a panel {összeg}-e) egyezik S.get-tel.
```

**Nem része a modulnak:** a diagram (MatChart), a zsebpénz-, verseny-, szimuláció-adat, a robotnapló gyűjtése (07).
**Teljesség az első körben:** a 11-ben minden függvény és a `sort`/`filter` is működik (a 12, 13 nem bővít), bár a 11
csak a hivatkozást mutatja. A gazda futási próbát ad a 07 (`MIN`, `MAX`, `(MIN+MAX)/2`), a 12 (`SZUM`, `DARABTELI`,
`HA`, `sort` `rows: false`, `filter`, a „12 ” szöveg) és a 13 (`MIN` + abszolút hivatkozás, 20 sor kitöltése) képleteire.

#### `DigBlock` v1.2 (bővítés · gazda: `02-tipusalgoritmusok`; felhasználó: 01, 03, 06, 07)

Csak hozzáad; a v1.1 (`03e7c84a…`) minden hívása változatlan. Új a katalógusban és az API-ban:

```text
adat      lista (név) → lista-érték · elem (lista, i) → érték (1-től indexel; tartományon kívül: 'index' hiba) ·
          hossz (lista) → szám · tedd a listába (érték, lista) · cseréld (lista, i, érték) · ürítsd ki (lista)
          (a lista-változó kezdőértéke: run o.lists: {név: [..]} vagy ['legyen', 'pontok', {list: [...]}])
vezérlés  ismételd (változó) (a)-tól (b)-ig {} – számlálós ciklus változóval (a kör sorszáma a változóban) ·
          ismételd minden elemre (változó, lista) {}
művelet   egészrész (x) · maradék (a, b)
függvény  def(op, {proc: spec, params: [...], ret: true}) – shape 'érték'; törzsében 'add vissza (érték)' blokk; a
          hívás értéke a visszaadott érték (érték nélküli véget érés → 'függvény' hiba)
nézet     DigBlock.list(L, név, vals, {x, y, hi: i (reflektor), cmp: i (összehasonlított), t, a, cell: 56}) →
          dobozsor indexszel; változáskor a régi érték kiugrik (mint a watch)
          DigBlock.text(P, {style: 'kód'}) → [{s, k, depth, id}] szöveges, behúzásos alak (magyar kulcsszavak: „ha …:”,
          „ismételd … :”, „eljárás ház(méret):”), valódi nyelv utánzása nélkül; a kulcsszavak '<op> kód' .md-kulcsból
takarítás (dk 5–6 EGYSEGESITES 5., nyitott igények):
          E.paramBox(id, i) → a paraméterkapszula doboza · def({…, cat}) kategória · BLOCKS[op].args[i].hide hivatalos
          (E.hideArg(op, i)) · run o.assignAt: 'eleje' (v1.1) | 'vége' (az új érték a frame végén – a watch nem vált
          előre) · a 'kérdezd' frame tárolja a kérdést (q) · watch visszaállítja a globalAlpha-t · ha-különben IGAZ/HAMIS
          jelzése: E.draw({mx}) mellett {markMax: px} – széles feltételnél a jelzés a blokk alá kerül
```

QA: a 02 `L.checks()`-szel a négy típusalgoritmus eredményét összeveti egy JS-ben számolt értékkel. Új feliratkulcsok:
`lista blokk`, `elem blokk`, `hossz blokk`, …, `index hiba`, `függvény hiba`, `<op> kód`.

#### `DigBlock` v1.3 (bővítés · gazda: `04-klonok`; felhasználó: – (a sorozat utolsó DigBlock-leckéje))

```text
run(P, world, {threads: true, maxThreads: 300, keep: 'mind' | 'ritkít' (nagy klónszámnál a frame-eket ritkítva tárolja,
   az R.at(t) ugyanazt adja)}) – minden eseménykezelő és minden klón egy SZÁL; az ütemező körforgóan, a szálak
   létrehozási sorrendjében egy-egy blokkot léptet (determinisztikus). frame.th = szálazonosító ('0', '0#3' – a 3. klón).
esemény   üzenetre (üzenet) · klónként indulva · (világ-esemény a világ adapterétől: world.events(s) → [{name, target}])
vezérlés  küldd: (üzenet) · klónozd magad · töröld ezt a klónt
adat      saját változó: legyen (változó, érték, {scope: 'saját'}) – klónonként külön; R.varsAt(t, th)
R.at(t) → {…, th: {id: {s, vars, id (futó blokk)}}} · R.threads(t) → élő szálak listája
E.draw({run, t, th: [id…] (legfeljebb 3 kiemelt szál), count: true (a blokk mellett „× 47” – hány szál fut épp ott)})
```

Világ: a 04 saját színpad-adaptere (szereplők, jelmez, földet érés) – **nem** modul.

#### `DigRobot` v1.2 (bővítés · gazda: `07-kalibralas`; felhasználó: 03, 06)

```text
world({…, light: {ambient: 0..1 (teremfény), gain: 1, spots: [{x, y, r, add}] (lámpa alatti folt)}}) – a fényszenzor
   értéke: clamp(visszavert · gain + ambient · k + spot + zaj) (modell; a k a gazda döntése, leírva)
fényszenzor-folt: analitikus vagy ≥ 64 mintás integrál – sima profil (v1.1: 21 minta, lépcsős – dk 5–6/08 metrika)
DigRobot.log(R, names, {dt, from, to}) → {t: [...], <név>: [...]} – mérési napló a nyomvonalból (a DigSheet és a
   BioPlot ebből tölt)
draw(…, {under: (L, V) => {}}) – rajzréteg a padló/nyom és a robot közé (v1.1: robot: false + kézi rajz kellett)
world({robot: {…, scale: 1}}) – a robot rajzának méretezése (kis alakzatot ne takarjon – 03)
fromProg: az 'érték' alakú sense-blokk a nyers értéket adja (a DigBlock v1.1-gyel egyezően; v1.1-ben logikaivá
   alakította – dk 5–6 EGYSEGESITES 5., 9.)
```

### 4.3 A lecke saját kódja (nem modul)

- **01:** a számegyenes zászlói, a lépcső-diagram adata.
- **04:** a téli színpad mint DigBlock-világ (szereplő, jelmez, föld).
- **05:** betűkorong, festékkeverés, gyakoriságszámolás.
- **08:** a dokumentum doboz-fája (a tördelés a DigDoc-é).
- **09:** az easing-függvény és a kulcskocka-idősáv.
- **10:** harmadfokú görbe, felezős szerkesztés, csomópontműveletek. Ha egy későbbi sorozat is kérné (pl. 9–10 vektoros
  grafika), `DigPixel` v1.1-ként emelendő ki – a felhasználó döntése.
- **14:** néző–téma mátrix, hasonlóság, visszacsatolás-szimuláció.
- **15:** szópár-számolás, jóslás, generálás.
- **16:** licenc-csempék logikája.
- **17:** futamhossz- és szótáras tömörítő, blokkmodell.

### 4.4 Gyártási sorrend – párokban (legfeljebb 2 párhuzamos lecke)

| Kör | Lecke A | Lecke B | Feltétel |
|---|---|---|---|
| 1 | **02** (DigBlock v1.2 gazda) | **11** (DigSheet gazda) | – |
| 2 | **07** (DigRobot v1.2 gazda; DigBlock v1.2, DigSheet) | 12 (DigSheet) | 02 és 11 **commitolva** |
| 3 | 01 (DigBlock v1.2) | 13 (DigSheet) | 02, 11 commitolva |
| 4 | 03 (DigBlock v1.2, DigRobot v1.2) | 16 (lektor; hangnem-minta) | 07 commitolva |
| 5 | 06 (DigRobot v1.2, DigBlock v1.2) | 05 | 07 commitolva |
| 6 | 08 | 10 | – |
| 7 | 09 | 17 | – |
| 8 | 14 (lektor) | 15 | 16 commitolva (hangnem-minta) |
| 9 | **04** (DigBlock v1.3 gazda) egyedül | – | minden más DigBlock-lecke (01, 02, 03, 06, 07) kész |

Indok:

- a két első gazda (02, 11) együtt indul: egymás moduljától nem függnek;
- a 07 egyszerre **gazda** (DigRobot v1.2) és **felhasználó** (DigBlock v1.2, DigSheet) – ezért a 2. körben, a két
  gazda commitja után; a párja (12) csak DigSheetet használ;
- egy körben nincs olyan pár, amelynek egyik tagja a másik még nem kész moduljára várna (3–5. kör: a 01, 03, 06 a 02-re,
  a 03, 06 a 07-re vár – mind korábbi körben);
- a 16 a 4. körben a hangnem-mintát adja a 14-nek (8. kör) – mint a dk 5–6-ban a 15-labnyom;
- a 04 utolsó: a DigBlock v1.3 így csak benne van, a többi lecke egységesen v1.2.

Becsült költség (`kerethasznalat` jegyzet, magyar 7–8 METRIKAK: ~29 perc, ~180–240 ezer token leckénként): 17 lecke
≈ 8–9 óra al-ügynök-munka, 2-es párhuzamossággal kb. 4,5–5 óra falióra; a három gazda (02, 11, 07) és a 04 a felső
érték.

---

## 5. Szerkesztői elvek – eltérések a Digitális kultúra 5–6. tervhez képest

A dk 5–6 terv elvei és a SZERZODES 19. fejezete **érvényesek**. Itt csak a különbségek:

1. **Korosztály.** 13–14 évesek: `"maxWords": 50`; fogalom félkövéren, egy mondattal; formátum- és szaknév (HTML,
   PDF, UTF-8, ZIP, JPEG) egyszer a panelen is, magyarázva (0. döntés, 2.).
2. **Programozás.** A dk 5–6 blokknyelve marad (DigBlock, a 19. fejezet színkódjaival); új kategória nincs – a lista
   az „adat”, a függvény a „saját” színét kapja. A szöveges kódnézet (03) valódi nyelvet nem utánoz. Végtelen ciklus,
   hibás kezdőérték, rossz hivatkozás: **szándékos hiba**, amelyet a diák lefuttat, és lépésenként visszakövet.
3. **Táblázatkezelő.** Semleges rács; programnév, márkaszín, ikonkészlet nincs. Függvénynév magyarul, pontosvessző,
   tizedesvessző; a panel egyszer: „A te programodban a nevek és a jelek kicsit eltérhetnek.” A képlet a panelen
   `` `"…"` `` alakban (álló betű – 6. fejezet, B1).
4. **MI és algoritmusok a társadalomban (14, 15).**
   - Nincs antropomorfizálás: nem „tud”, „gondol”, „akar”, „hazudik”, „ismer téged” – **számol, összehasonlít, sorba
     rendez, a valószínű folytatást választja**.
   - Nincs hype és nincs vészjóslás: jövőről csak óvatos, általános mondat („a gépek egyre több szöveget írnak – ezért
     fontos az ellenőrzés”); szám csak forrással.
   - Bizonytalanság jelzése: a modell „modell” bélyeget kap, és a panel kimondja, mit hagy el (14: valódi ajánlók sok
     más jelet is figyelnek; 15: a nagy modellek nem táblázatból dolgoznak).
   - Termék, szolgáltatás, cég neve, logója, színvilága **sehol** – a tanári megjegyzésben sem, ha nem forrásként
     muszáj (az IEA mint forrás rendben van).
5. **Online biztonság (05, 14, 16).**
   - Hangnem: tájékoztat, nem ijesztget; nincs sötét alak, „hacker”, figyelő szem; nincs áldozathibáztatás; a tettet
     minősítjük, nem a gyereket.
   - Bántó tartalom: elmosott buborék (`DigUI.blurMsg`); a zaklatás formái rajzolt ikonnal, szöveg nélkül.
   - Segítségkérés: „Szólj egy felnőttnek, akiben megbízol.” – a 14-ben és a 16-ban; a 16-ban a **Kék Vonal 116-111**
     (0–24, ingyenes, névtelen; chat 13–21 óra – *ellenőrizve: kek-vonal.hu, 2026-12-08*, gyártáskor újra nézd meg, és
     a `.md`-be dátummal írd). Az NMHH Internet Hotline csak a tanári megjegyzésben (*részben* ellenőrizve). Más
     szám nincs (a 112 csak, ha élet veszélyben).
   - Kitalált világ: keresztnév + monogramos kör; `.example` webcím; 192.0.2.x / 198.51.100.x / 203.0.113.x IP-cím;
     `…@pelda.example` e-mail (19. fejezet).
6. **Jog (16).** Jogi tanács nincs. A panel „általában”, „a törvény szerint” keretben, következmény (büntetés,
   kártérítés) nélkül. Jogszabályhely (Szjt., Ptk. 2:48. §) csak a tanári megjegyzésben, a hatályos szöveggel (njt.hu)
   gyártáskor ellenőrizve. A Creative Commons licencek saját szöveges csempék, a hivatalos ikonok nélkül.
7. **Szerzői jog a leckékben.** Minden kép saját canvas-rajz; „fotó” = saját rajzolt jelenet; mém-sablon saját rajz.
   A 15 mintaszövege saját mondat (nem idézet). Hang nincs (ha kell: MagHang-szabály, 19. fejezet).
8. **Számok.** 1 kB = 1000 bájt; KiB csak megjegyzésben (19. fejezet). Számolt eredmény a kódból; becslés „kb.”,
   modell „(modell)”, elavuló adat „(2024, frissítendő)” – a build `--stale` listázza.
9. **A brief nem forrás.** Minden tényt, nevet, évszámot a leckeügynök maga ellenőriz; amit nem tud igazolni, kihagyja
   vagy „ellenőrizendő” megjegyzéssel a tanári blokkba írja. A tervben talált hibát a jelentésében külön sorban jelzi.

---

## 6. Build-igények

A `tools/build_lesson.py`-t ez a terv **nem módosítja**. Próba 2026-12-08-án egy scratchpad-leckén (`--check` és
build):

- **átment:** felirat `=B2/$B$7*100`, `=SZUM(B2:B6)`, `=HA(B2>=50;"átment";"bukott")`, `#ZÉRÓOSZTÓ!`; adat `list`
  (`12; 7; 15; 9; 11`), `ratio` (`9 : 1`), `MB`, `Mbit/s`, `Ft`; panelen a sima szöveges képlet változatlan;
  `` `"=B2/$B$7"` `` álló betűs `mx`-ként;
- **gond:** a panelen `` `=B2/$B$7` `` és `` `B2:B6` `` képletként **dőlt B**-t ad (matematikai változó); a „3.5”
  tizedespontra figyelmeztet (jó).

| # | Kérés | Miért | Kerülőút, amíg nincs |
|---|---|---|---|
| **B1** | Cellahivatkozás-jelölés a panelen: spec `"sheet": true` mellett a `` `…` `` képletben a cellahivatkozás (`B2`, `$B$7`, `B2:B6`) és a függvénynév álló, egyenlő szélességű betűs | 07, 11, 12, 13: minden táblázatos panel | `` `"=B2/$B$7"` `` (próbán: álló, `mx`) |
| **B2** | `cellakeplet` adattípus: `- C2 képlet: =B2/$B$7` → `{"t": "cellformula", "refs", "fns", "s"}`; validálás: zárójelpár, pontosvessző-elválasztó, függvénynév a zárt listán (`"fns"` a specben), hivatkozás a spec rácsán belül (`"grid": [6, 30]`), körhivatkozás | a tanár a `.md`-ben javíthat egy képletet, és a build azonnal szól | felirat + `DigSheet.parse` + `L.checks()` |
| **B3** | `sor` / `tábla` adattípus: `- sor 2: Anna; 7.b; 12,4; 56` → cellák típussal (szám tizedesvesszővel, szöveg), spec `"cols": ["szöveg", "szöveg", "szám", "szám"]` | 12 (24 sor), 11, 13: a táblázat adatai ellenőrizve (most a számok a feliratban kikerülik a számellenőrzést) | felirat soronként + `DigSheet.row`, vagy `list` oszloponként |
| **B4** | `"dim": "adat"`: bit, bájt, kB, MB, GB, TB (1000) + KiB, MiB (1024); „KB” írásmódra figyelmeztet | 17, 08, 10 (fájlméret) – a dk 5–6 terv 5.2/1 nyitott javaslata | `number` rögzített egységgel |
| **B5** | `#` helyőrzők száma: a `<op> blokk` felirat `#`-jeinek száma egyezzen a spec `"blocks": {"lépj blokk": 1}` értékével | 01–04, 06, 07 (DigBlock) – a magyar 7–8 METRIKAK nyitott pontja | a DigBlock első rajzoláskor `console.error` (a QA JS-hibaként látja) |
| **B6** | QA-glifpróba a DK-sorozatban: ¶ · → ≤ ≥ ≠ $ # „ ” ’ és a 08 kódolási jelei (Ã ¡ Å ‘ ±; U+00AD láthatatlan → figyelmeztetés) | 08, 11–13 | a QA meglévő glif-figyelmeztetése + kézi képnézés |

Nem blokkoló, minden kérés kerülőúttal gyártható. A **B1** és a **B2** a legértékesebb (négy lecke + későbbi
táblázatos leckék). Ismert, a leckékben megkerülendő hiányok (magyar 7–8 és dk 5–6 METRIKAK – add tovább):

- **TtTipp:** lépésenként egy tipp; `ok: null` mellett nem hívható a `tipFeedback`; a `veilIf` csak a 2. bekezdéstől
  homályosít; a `tipHide()` az egész gombsort elrejti; a `stamp()` elforgatott koordinátában ad dobozt.
- **Motor:** az `L.pill`/`L.tx` `max` paramétere csendben 22 px alá zsugorít – hosszú cellaszövegnél (11–13) `max`
  helyett rövidíts („…”), és a QA 22 px-es jelzését figyeld.
- **Build:** ugyanaz a feliratkulcs két lépésben hibát dob (egy kulcs egyszer a fájlban); a `> megjegyzés` beleszámít az
  50 szóba.
- **QA:** az átfedés-ellenőrző nem látja a rajzolt ikonokat (nyilak, cellakeret) – a képeket nézd meg; az alapképpel
  azonos állapot figyelmeztetést ad.
- **TortCards, BioPlot:** a `draw` szorozza az alfát – előtte `al(1)`; a BioPlot 2 px-cel tágabban vág – a görbét a
  lecke vágja (dk 5–6 EGYSEGESITES 3.).

---

## 7. Lefedettség

### 7.1 Témakörönként

| # | Témakör | Óra | Lecke | Fontos, **nem lefedett** tanulási eredmény / fejlesztési feladat – miért |
|---|---|---|---|---|
| 1 | Algoritmizálás és blokkprogramozás | 15 | 01, 02, 03, 04 | „Az algoritmikus gondolkodást segítő informatikai eszközök és szoftverek használata”, „A program megtervezése, kódolása” mint projekt – tanórai gyakorlat a valódi környezetben; „Hétköznapi tevékenységekből a folyamat és az adatok absztrakciója” csak a példák szintjén (02, 04). |
| 2 | Online kommunikáció | 4 | 05 (+16) | „Online kommunikációs csatornák használata”, „Adattárolás és megosztás felhőszolgáltatások használatával”, e-mail/csevegés tényleges használata – gyakorlat; a felhő-jogosultság a dk 5–6/05-ben. „önállóan kezeli az operációs rendszer mappáit, fájljait” – gyakorlat. |
| 3 | Robotika | 8 | 06, 07 | valódi robot építése, programozása – tanórai; „Az együttműködési készség fejlesztése” – csoportmunka. |
| 4 | Szövegszerkesztés | 8 | 08 (+16, 15) | dokumentumtípusok (iratminta, adatlap, levélpapír, sablon, vízjel) elkészítése – gyakorlat; a „helyesírás-ellenőrzés, elválasztás” kritikus használata a dk 5–6/11-ben és a 15-ben (gépi javaslat). |
| 5 | Bemutatókészítés | 6 | 09 | kiselőadás tartása, prezentáció elrendezései és formátumai – gyakorlat; az olvashatóság a dk 5–6/12-ben. |
| 6 | Multimédiás elemek készítése | 6 | 10 (+17) | kép, hang, videó tényleges rögzítése és szerkesztése (szkenner, fényképezőgép, telefon) – gyakorlat; képkorrekció csak a 17 7. lépésében (fényerő, újramentés) – tartalék 7.3/3. |
| 7 | Táblázatkezelés | 12 | 11, 12, 13 (+07) | „Adatbevitel, javítás, másolás, mozgatás” kezelése, cellaformázás részletei, munkalapok közti hivatkozás – gyakorlat; „Mérési eredmények … elemzése” a 07-ben. |
| 8 | Az információs társadalom, e-Világ | 5 | 14, 15, 16 (+05) | **„ismeri az információs társadalom múltját”** (ókori számolás, elektromechanikus gépek) – projektmódszeres tevékenység, tartalék 7.3/2; **e-kereskedelem, e-bank, e-állampolgárság** (pl. időpontfoglalás) – csak említés (05 lakat, 16 állampolgári jogok), tartalék 7.3/4; „Információkeresési technikák, stratégiák, többszempontú keresés” – a dk 5–6/16-ban; internetes bűnözés (adathalászat) – tartalék 7.3/4. |
| 9 | A digitális eszközök használata | 4 | 17 (+08) | **„ismeri a térinformatika és a 3D megjelenítés lehetőségeit”** – tartalék 7.3/1 (a föld 7–8/01 és a termtud 5–6/07 részben); mobil operációs rendszerek, hibajelzések értelmezése, helyi hálózat és jogosultságok, perifériák, ergonómia (a dk 5–6/17-ben) – gyakorlat. |

Az óraszámok összege 68, egyezik a forrással (15 + 4 + 8 + 8 + 6 + 6 + 12 + 5 + 4).

### 7.2 Kinyerési és forrásbeli hibák (`kerettanterv/digitalis-kultura/7-8.md`, javítás nélkül)

1. A témakörök áttekintő táblázata kétszer szerepel (a konverzióé és a forrásé) – tartalmilag egyezik.
2. A 3. témakörben a „hozzájárul…” és az „eredményeként…” alatt ugyanaz a mondat: „ismeri és használja a
   blokkprogramozás alapvető építőelemeit” – és ez az 1. témakörben is tanulási eredmény (forrásbeli ismétlés).
3. A 8. témakör tevékenységében: „Az adatok és az online identitás védelmét biztosító lehetőségeket alkalmazása”
   (helyesen: „lehetőségek alkalmazása”) – a forrás elírása, idézetben így marad.
4. „Az objektumorientált gondolkozás megalapozása” – a forrás alakja („gondolkozás”), idézetben így.
5. A „tisztában van a hálózatokat és a személyes információkat érintő fenyegetésekkel…” a 2. és a 8. témakörben,
   az „önállóan kezeli az operációs rendszer mappáit, fájljait és a felhőszolgáltatásokat” a 2. és a 9. témakörben is
   tanulási eredmény (forrásbeli átfedés).
6. A 4. és az 5. témakörben az „egy adott feladat kapcsán önállóan hoz létre szöveges vagy multimédiás
   dokumentumokat” és a tipográfiai alapelvek mondata mindkét helyen (forrásbeli átfedés).
7. A 9. témakör „Fogalmak” listájában a „hír” és a „be- és kikapcsolás folyamata” – a tananyagban máshol nem
   részletezett fogalmak (nem kinyerési hiba).
8. A forrást nem töltöttük le újra: a 0. fázis (2026-11-12) óta nem ellenőriztük, változott-e a kerettanterv.

### 7.3 Tartalék-jelöltek (fontossági sorrendben)

1. `3d-terkep` – „Hogyan lesz a magassági számokból hegy?” – domborzati rács → háromszögháló → perspektíva (9.;
   `Mat3D` a matek 9–10/13-ból, DigPixel). A 9. témakör hiányzó tanulási eredménye.
2. `szamolas-tortenete` – „Hogyan számolt a gép fogaskerékkel?” – ókori abakusz, mechanikus és elektromechanikus gép,
   a tranzisztorok számának növekedése (8.; FoldChart log-skála). Óvatos, forrásolt számokkal.
3. `kepkorrekcio` – „Mit csinál a fényerő-csúszka a pixelekkel?” – hisztogram, kontraszt, levágás (6.; DigPixel, MatChart).
4. `adathalaszat` – „Melyik a valódi cím?” – a webcím olvasása jobbról balra, csaló üzenet jelei, e-bank, e-kereskedelem
   (8., 2.; DigUI, csak `.example`). Lektor: online biztonság.
5. `osztalyozo` – „Hogyan tanul a gép példákból?” – legközelebbi szomszéd vagy perceptron saját rajzolt pontokon
   (`../iskola/informatika-mnist.html` ötlete, nem másolata).
6. `kozos-szerkesztes` – „Ki írta át a mondatomat?” – közös dokumentum, verziótörténet, ütközés, jogosultság (2., 4.;
   DigDoc, DigUI).

### 7.4 Meglévő anyagok (saját ismeret, nincs ellenőrizve)

- **NKP** *Digitális kultúra 7.* és *8.* digitális tankönyve – a táblázatkezelés és a blokkprogramozás feladattípusai.
- **Bebras** (nemzetközi informatikai verseny) magyar feladatai – keresés, rendezés, állapotgép.
- **CS Unplugged** – bináris keresés, titkosítás, tömörítés (futamhossz) játékai.
- **PhET** – nincs informatikai szimuláció; a fizikai érintkezés a fiz 7–8 sorozatban.
- **Kék Vonal**, **NMHH Internet Hotline**, a Creative Commons magyar oldalai – a 14 és a 16 tanári megjegyzéséhez.

Nálunk a többlet: a futás és a hiba láthatóvá tétele (reflektor, nyilak, ütemező), a számolt lépésszámok és bájtok,
és a táblázatkezelő mechanizmusa márkajel nélkül – egy közös blokknyelvvel, robottal és táblázattal.

---

## 8. Javasolt szerződés-kiegészítés

A kész szöveg a `leckek/SZERZODES.md` **28. fejezete** („Digitális kultúra-kiegészítés (7–8. évfolyam)”), a 27. után
beillesztve (2026-12-08).
