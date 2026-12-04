# Pozitív lett a szűrés – mekkora az esély, hogy tényleg beteg vagy?
tantárgy: Biológia · évfolyam: 9–10. · témakör: 15. Az egészségügyi rendszer, elsősegélynyújtás

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/biologia-9-10/14-szures.md

  A példa gyakoriságát, érzékenységét és fajlagosságát, a referencia-tartomány lefedését, a dózisokat és a
  segélyhívó számokat a lecke az animációban is használja (1000-es rács, fa-diagram, görbe, laborlelet,
  dózissávok). A levezetett számokat (9, 89, 98, 9,2 %, 50,3 %, 81,1 %, 64 %) a lecke maga is kiszámolja,
  és az L.checks() eltérésnél hibát jelez. A feliratokban a # jel helyére a lecke számot ír.
-->

## Közös

### Feliratok
- honnan tudjuk: HONNAN TUDJUK?
- bélyeg kitalált: kitalált adat
- bélyeg modell: modell
- tipped: a tipped: #
- pozitívak doboz: a # pozitív eredmény
- eredmény: ebből beteg: # / # ≈ #
- eredmény üres: nincs pozitív eredmény
- eredmény alá: ennyi a pozitív eredmény „súlya”
- jel beteg: beteg
- jel egészséges: egészséges
- jel vp: valódi pozitív
- jel an: álnegatív
- jel áp: álpozitív
- jel vn: valódi negatív

### Adatok
- példa gyakorisága: 1 %
- példa érzékenysége: 90 %
- példa fajlagossága: 91 %
<!-- kitalált példa: az „X betegség” és a három szám tankönyvi feladat (G. Gigerenzer és mtsai, 2007, lásd a
     2. lépést); a lecke szándékosan nem nevez meg valódi betegséget. -->

## 1. Tippelj előbb!
A **szűrővizsgálat** tünetmentes emberek között keresi a betegséget. Az X betegség 100 emberből 1-nél van meg. A teszt a betegek {példa érzékenysége}-ánál pozitív, az egészségesek {példa fajlagossága}-ánál negatív. ==Pozitív lettél. Mekkora az esélye, hogy beteg vagy?== Állítsd be a tippedet a csúszkán!

> megjegyzés: Szavaztasd meg az osztályt! Az X betegség kitalált.

### Feliratok
- kérdés 1: Pozitív lett a szűrés – beteg vagy?
- x cím: X betegség
- adat gyakoriság: 100 emberből # beteg
- adat érzékenység: betegnél # pozitív
- adat fajlagosság: egészségesnél # negatív
- teszt pozitív: A teszted: POZITÍV
- tipp csúszka: a tippem: ennyi eséllyel vagyok beteg
- tipp kérdés: Mekkora az esély, hogy beteg vagy?
- rács 1: 1000 ember – ki beteg? Ránézésre nem látszik.

## 2. 1000 emberen számolva
Képzelj el 1000 embert! {betegek 1000-ből} beteg, közülük {valódi pozitívak 1000-ből} pozitív. A 990 egészséges közül is pozitív {álpozitívak 1000-ből}: ők az **álpozitívak** (téves riasztás). ==A {pozitívak 1000-ből} pozitívból csak {valódi pozitívak 1000-ből} beteg: kb. {pozitív prediktív érték}.== Ez a **pozitív prediktív érték**. A „90 %” mást jelent: a betegek közül hány pozitív.

### Feliratok
- kérdés 2: 1000 ember – ugyanaz a teszt
- tévhit 2: Tévhit: „90 %-os teszt → 90 % eséllyel beteg vagy.”
- honnan 2 a: #-ban # nőgyógyász kapta meg
- honnan 2 b: pontosan ezt a feladatot, ezekkel a számokkal.
- honnan 2 c: Százalékokkal # válaszolt jól.
- honnan 2 d: 1000 emberre átírva: # jó válasz.
- forrás 2: Gigerenzer és mtsai, 2007

### Adatok
- betegek 1000-ből: 10
- valódi pozitívak 1000-ből: 9
- álpozitívak 1000-ből: 89
- pozitívak 1000-ből: 98
- pozitív prediktív érték: 9,2 %
- Gigerenzer-vizsgálat éve: 2007
- nőgyógyászok száma: 160
- helyes válasz százalékokkal: 21 %
- helyes válasz gyakoriságokkal: 87 %
<!-- Levezetett számok (Python és L.checks(), 2026-12-04): 1000 · 1 % = 10 beteg; 10 · 90 % = 9 valódi pozitív;
     990 · 9 % = 89,1 → 89 álpozitív; 9 + 89 = 98 pozitív; 0,009 / (0,009 + 0,0891) = 9,17 % → 9,2 %;
     a rácson 9 / 98 = 9,18 % → „≈ 9 %”.
     forrás (Honnan tudjuk?): G. Gigerenzer, W. Gaissmaier, E. Kurz-Milcke, L. M. Schwartz, S. Woloshin: Helping Doctors
     and Patients Make Sense of Health Statistics. Psychological Science in the Public Interest 8(2), 53–96 (2007),
     doi:10.1111/j.1539-6053.2008.00033.x, „Few Gynecologists Understand Positive Mammograms” szakasz (a teljes szöveg
     PDF-je, lekérdezve: 2026-12-04): 2007-ben egy továbbképzés elején 160 nőgyógyász kapta meg a feladatot
     (gyakoriság 1 %, érzékenység 90 %, álpozitív arány 9 %); 21 % választotta a legjobb választ („10 pozitívból
     kb. 1 beteg”); a gyakoriságokra („10 / 1000, ebből 9 pozitív, 990-ből kb. 89 pozitív”) való átírás után 87 %.
     A feladat a mammográfiás emlőszűrés kerekített számaival készült – a lecke ezt szándékosan nem írja ki
     (ne keltsen szorongást egy valódi szűrés iránt); a lektor döntse el, kell-e. -->

## 3. A teszt két hibája
Egy tesztnek két hibája lehet. **Álnegatív:** beteg, mégis negatív. **Álpozitív:** egészséges, mégis pozitív. Az **érzékenység** a betegek közül a pozitívak aránya, a **fajlagosság** az egészségesek közül a negatívaké. ==Húzd a csúszkákat: melyik változtat többet a pozitív eredmény súlyán?==

> megjegyzés: Ritka betegségnél a fajlagosság dönt: kevés beteg, sok egészséges.

### Feliratok
- kérdés 3: Érzékenység és fajlagosság
- érzékenység csúszka: érzékenység (betegnél pozitív)
- fajlagosság csúszka: fajlagosság (egészségesnél negatív)
- fa gyökér: 1000 ember
- fa szám: #

## 4. A gyakoriság a kulcs
Tünetes emberek között, ahol {tünetes gyakoriság} beteg, ugyanennek a tesztnek a pozitívjai közül {tünetesek között} beteg. ==Más a pozitív eredmény súlya – a **gyakoriság** (prevalencia) miatt.== Ezért szűrnek korcsoportot, kockázati csoportot, és nem mindenkit mindenre.

### Feliratok
- kérdés 4: Ugyanaz a teszt – más emberek között
- gyakoriság csúszka: gyakoriság (prevalencia)
- gomb szűrés: Szűrés tünetmenteseknél
- gomb tünetes: Tünetes emberek
- tengely gyakoriság: gyakoriság (%)
- tengely ppv: pozitívból beteg (%)
- görbe felirat: képlettel – érzékenység #, fajlagosság #
- pont szűrés: szűrés (#): #
- pont tünetes: tünetesek (#): #

### Adatok
- tünetes gyakoriság: 30 %
- tünetesek között: 81,1 %
<!-- Levezetett szám (2026-12-04): 0,3 · 0,9 / (0,3 · 0,9 + 0,7 · 0,09) = 0,27 / 0,333 = 81,08 % → 81,1 %;
     a rácson 270 / 333. A 30 % kitalált példa („tünetes emberek között” – nem egy valódi betegség adata). -->
<!-- kitalált példa: a tünetesek 30 %-os gyakorisága (4. lépés) -->

## 5. Szűrés: nem diagnózis, hanem szűkítés
A pozitív szűrést **megerősítő vizsgálat** követi. Ha a pozitívakat újra vizsgáljuk, már kb. a felük beteg ({második vizsgálat után}). ==A szűrés nem diagnózis, hanem szűkítés: kit kell alaposabban megnézni.== Megéri: a 10 betegből 9 korán kiderült, és sok betegség korán jobban gyógyítható. Negatív lelet után is: panasz esetén orvos!

### Feliratok
- kérdés 5: Pozitív szűrés → megerősítő vizsgálat
- gomb első: Csak a szűrés
- gomb második: Megerősítő vizsgálat
- újra pozitív: a második vizsgálat után is pozitív: #
- lánc előtte: szűrés előtt: #
- lánc szűrés: pozitív szűrés után: #
- lánc megerősítés: megerősítés után: #
- miért cím: Miért éri meg mégis?
- miért 1: # betegből # már tünetek előtt kiderült.
- miért 2: A # téves riasztás nagyját a megerősítés kiszűri.
- miért 3: # beteg kimaradt: panasz esetén akkor is orvos!
- modell 5: ugyanaz a teszt még egyszer

### Adatok
- második vizsgálat után: 50,3 %
<!-- Levezetett szám (2026-12-04): 9,17 % előzetes esély, újra 90 % / 9 %: 0,0826 / (0,0826 + 0,0817) = 50,25 % → 50,3 %;
     a rácson 9 · 90 % = 8,1 → 8 és 89 · 9 % = 8,01 → 8, azaz 8 / 16 = 50 %.
     Modell: ugyanaz a teszt még egyszer, a két eredmény egymástól független. A valódi megerősítő vizsgálat
     rendszerint MÁS módszer (pl. szövettan, pontosabb laborteszt), nagyobb fajlagossággal – az esély ott gyorsabban
     nő. A „korán felismert betegség jobban gyógyítható” mondat általános (a szűrés közegészségügyi indoka);
     betegségenként más – a lektor ellenőrizze a megfogalmazást. -->

## 6. Kilógó laborérték = betegség?
A laborlelet **referencia-tartománya** az egészséges emberek középső {referencia-tartomány lefedése}-át fogja át: minden 20. egészséges érték kilóg. ==Tippelj: 20 vizsgálatból mekkora eséllyel lóg ki legalább egy, egészségesen is?== Kb. {legalább egy kilógó érték}! Ezért az orvos az egész leletet és a panaszokat együtt értelmezi.

### Feliratok
- kérdés 6: Kilógó laborérték = betegség?
- kilóg: kilóg
- lelet cím: Laborlelet – egy egészséges ember
- sor: #. érték
- tartomány jel: referencia-tartomány
- vizsgálatszám csúszka: vizsgálatok száma
- gomb újra 6: Újra (másik ember)
- tengely n: vizsgálatok száma
- tengely kilógó: legalább egy kilóg (%)
- ebben: ebben a leletben: # kilógó érték
- ezer: 1000 egészséges közül # főnél lóg ki legalább egy (szimuláció)
- képlet 6: képlettel, # vizsgálatnál: #
- jelmagyarázat képlet: képlet
- jelmagyarázat szimuláció: 1000 ember szimulációja

### Adatok
- referencia-tartomány lefedése: 95 %
- laborvizsgálatok száma: 20
- legalább egy kilógó érték: 64 %
<!-- forrás (referencia-tartomány): CLSI EP28-A3c: Defining, Establishing, and Verifying Reference Intervals in the Clinical
     Laboratory, 3. kiadás, 2010 (az egészséges referenciapopuláció értékeinek középső 95 %-a, a 2,5. és a 97,5. percentilis
     között; legalább 120 fő) – másodlagos ellenőrzés: MedCalc „Reference interval” kézikönyv, lekérdezve: 2026-12-04.
     Levezetett szám: 1 − 0,95^20 = 0,6415 → 64 % (L.checks()).
     Modell: a 20 érték egymástól független, normális eloszlású; a valóságban a vizsgálatok összefüggenek (pl. a
     májenzimek), és nem minden tartomány kétoldali – a 64 % szemléltető becslés. A „20 érték” és az értékek
     kitaláltak (szimuláció, seedből); valódi vizsgálatnév és mértékegység szándékosan nincs. -->

## 7. Képalkotás: mit lát, mennyi sugár?
A **röntgen** és a **CT** (számítógépes rétegfelvétel) **ionizáló sugárzással** dolgozik, az **ultrahang** és az **MR** nem. A dózis mértékegysége a millisievert (mSv). A természetes háttérsugárzás évente kb. {háttérsugárzás tartománya}. ==Az orvos mérlegel: nagyobb-e a várható haszon a kockázatnál?== Válassz vizsgálatot a gombokkal!

> megjegyzés: A sugárzás fizikája: Fizika 9–10., 11. lecke.

### Feliratok
- kérdés 7: Képalkotás: mit lát, mennyi sugár?
- röntgen: röntgen
- ct: CT
- uh: ultrahang (UH)
- mr: MR
- ionizáló: ionizáló sugárzás
- nem ionizáló: nem ionizáló
- lát röntgen: csont, tüdő – árnyékkép
- lát ct: metszetek, térbeli kép
- lát uh: lágy részek, magzat – élőben
- lát mr: agy, ízület, lágy részek
- gomb röntgen: Röntgen
- gomb ct: CT
- gomb uh: Ultrahang
- gomb mr: MR
- dózis cím: Effektív dózis egy felnőttnél (mSv)
- sáv mellkas: mellkasröntgen
- sáv ct: has és medence CT
- sáv háttér: 1 év természetes háttér (világátlag)
- sáv nulla: ultrahang, MR: 0 – nincs ionizáló sugárzás
- egyenérték: ennyi, mint # természetes háttérsugárzás
- egyenérték nulla: nincs ionizáló sugárzás – 0 mSv
- nap: kb. # nap
- év: kb. # év
- mérlegelés cím: Haszon és kockázat
- mérlegelés 1: A kép választ ad: mi a baj, mi a teendő?
- mérlegelés 2: Kis dózis, kis kockázat – a CT-é nagyobb.
- mérlegelés 3: Ha UH vagy MR is elég, nem kell sugár.
- forrás 7: RadiologyInfo (ACR, RSNA), 2025; UNSCEAR, 2008

### Adatok
- mellkasröntgen dózisa: 0,1 mSv
- hasi CT dózisa: 7,7 mSv
- természetes háttérsugárzás: 2,4 mSv
- háttérsugárzás tartománya: 2–3 mSv
<!-- forrás (dózisok): RadiologyInfo.org (American College of Radiology, Radiological Society of North America):
     „Radiation Dose in X-Ray and CT Exams”, utolsó átnézés 2025-04-15, lekérdezve: 2026-12-04
     (https://www.radiologyinfo.org/en/info/safety-xray): mellkasröntgen 0,1 mSv; has–medence CT 7,7 mSv; átlagos
     felnőtt, tipikus érték – a valódi dózis géptől, protokolltól és testmérettől függ.
     A természetes háttér: UNSCEAR 2008 Report, Vol. I, Annex B: világátlag 2,4 mSv/év (tipikus tartomány 1–13 mSv).
     Magyarországon a radon miatt ennél kicsit több lehet (hazai becslések 3–4 mSv/év körül; pl. Homoki Zs. PhD-értekezés,
     Pannon Egyetem) – ezért írja a panel „kb. 2–3 mSv”-et, a lecke pedig a világátlaggal számol (a lektor ellenőrizze
     a hivatalos hazai értéket: OAH / OKSER-jelentés).
     ELTÉRÉS A TERVTŐL: a terv a hasi CT-re „kb. 8–10 mSv”-et írt; a RadiologyInfo 2025-ös táblázata 7,7 mSv-et ad
     (has és medence). A mellkasröntgen 0,02–0,1 mSv-es tartományából a lecke a RadiologyInfo 0,1 mSv-ét használja
     (a 0,02 mSv egyetlen hátulsó–elülső felvétel; a 0,1 a kétirányú vizsgálat kerekített értéke).
     A 11. fizikaleckében (felezési idő) nincs dózisadat, így nincs mivel egyeztetni.
     Levezetett számok (L.checks()): 0,1 / 2,4 · 365 = 15,2 nap → „kb. 15 nap”; 7,7 / 2,4 = 3,2 év → „kb. 3 év”.
     forrás (nem ionizáló): U.S. FDA „Ultrasound Imaging” (nincs ionizáló sugárterhelés); RadiologyInfo „Radiation
     Safety” (az ultrahang és az MR nem ionizáló), lekérdezve: 2026-12-04. -->

## 8. Hová fordulj?
Panasszal először a **háziorvoshoz** fordulsz: megvizsgál, és ha kell, **szakorvoshoz** küld. **Kórházba** sürgős vagy összetett esetben kerülsz. ==Életveszélyben hívd a {segélyhívó}-t!== Rendelési időn kívül az orvosi ügyelet segít. Okosóra, mobilalkalmazás, otthoni mérés: jelezhet, de nem diagnózis – az orvos értelmezi.

### Feliratok
- kérdés 8: Hová fordulj?
- háziorvos: háziorvos
- szakorvos: szakorvos
- kórház: kórház
- beutaló: beutaló
- háziorvos sor: első lépés: vizsgál, ha kell, továbbküld
- szakorvos sor: egy szervrendszer, célzott vizsgálat
- kórház sor: sürgős vagy összetett eset
- segélyhívó sor: Életveszélyben: #
- mentők sor: a # is a mentőket hívja
- ügyelet cím: Rendelési időn kívül: ügyelet
- ügyelet sor: hívd a #-at, ha nem életveszélyes
- app cím: Okosóra, app, otthoni mérés
- app sor: jelezhet, de nem diagnózis – az orvos értelmezi
- jog cím: Betegként jogod van:
- jog sor: tudni a vizsgálat célját, hasznát, kockázatát
- jog forrás: 1997. évi CLIV. törvény, 13. §
- gomb panasz: Panaszom van
- gomb ügyelet: Este, rendelés után
- gomb vész: Életveszély

### Adatok
- segélyhívó: 112
- mentők: 104
- orvosi ügyelet: 1830
<!-- forrás: 112 – egységes európai segélyhívó; az Országos Mentőszolgálat 2023-as közlése szerint vészhelyzetben a 112
     hívandó, a 104 megszüntetéséről szóló hír téves (infostart.hu, 2023-08-25; telex.hu, 2023-02-01, lekérdezve:
     2026-12-04). 1830: központi háziorvosi ügyeleti szám, 2024-től mind a 19 vármegyében; hétköznap 16 és 8 óra között,
     hétvégén és ünnepnap egész nap (vg.hu, 2024. január, lekérdezve: 2026-12-04) – a lektor ellenőrizze az aktuális
     állapotot. Betegjog: az egészségügyről szóló 1997. évi CLIV. törvény 13. § (a tájékoztatáshoz való jog); kiskorú
     betegnél a törvény külön szabályokat ad (törvényes képviselő) – a kártya ezt nem részletezi. -->

## 9. Összefoglalás
Egy pozitív szűrés nem diagnózis: **1000 emberrel** számolva látszik, hány pozitív valódi. A pozitív eredmény súlya az **érzékenységen**, a **fajlagosságon** és a **gyakoriságon** múlik. ==A szűrés szűkít, a megerősítő vizsgálat dönt – és sok betegség korán felismerve jobban gyógyítható.== Panasz esetén orvos, életveszélyben {segélyhívó}.

### Feliratok
- összegzés cím: Összefoglalás
- ö1: Pozitív szűrés ≠ betegség: számolj 1000 emberrel!
- ö2: Érzékenység: betegből pozitív. Fajlagosság: egészségesből negatív.
- ö3: Ritka betegségnél a pozitívak többsége álpozitív.
- ö4: Szűrés → megerősítő vizsgálat → diagnózis. A korai felismerés megéri.
- ö5: Kilógó laborérték: az orvos az egész leletet értelmezi.
- ö6: Röntgen, CT: ionizáló sugárzás – mérlegelés. UH, MR: nincs.

<!-- Vitatott / bizonytalan pontok:
- A példa (X betegség, 1 % / 90 % / 91 %) kitalált, Gigerenzer 2007 tankönyvi feladatának számaival. Valódi szűrés
  (pl. emlő-, méhnyak-, vastagbélszűrés, újszülöttkori szűrés) számait a lecke szándékosan nem mutatja; ha a tanár
  ilyet hoz, forrással és a lektor jóváhagyásával.
- A „korán felismert betegség jobban gyógyítható” mondat a szűrés közegészségügyi indoka; betegségenként más, és a
  szűrésnek ismert hátrányai is vannak (túldiagnózis, szorongás az álpozitív eredmény miatt). A lecke ezekből csak az
  álpozitívat tárgyalja; a túldiagnózist nem – a lektor döntse el, kell-e egy mondat róla.
- A háttérsugárzás hazai értéke (2,4 mSv/év világátlag ↔ hazai becslések 3–4 mSv/év): a panel „kb. 2–3 mSv”-et ír.
- A dózisok tipikus felnőtt értékek; gyermeknél, más protokollal eltérnek.
- Az 1830-as ügyeleti szám és a 104 státusza változhat (lekérdezve: 2026-12-04).
-->

<!-- Modell-egyszerűsítések és források:
- 1–5. lépés: a rács 1000 egész emberrel számol: beteg = 1000 · gyakoriság, valódi pozitív = beteg · érzékenység,
  álpozitív = egészséges · (1 − fajlagosság), mindegyik egészre kerekítve. A kiírt százalék a rácsról számolt
  arány (valódi pozitív / összes pozitív); a 4. lépés görbéje a pontos képlet (Bayes-tétel). A kettő eltérése a 4.
  lépés csúszkájának teljes tartományán ≤ 0,5 százalékpont (L.checks()). A 3. lépésben (10 beteg) a kerekítés
  miatt a rácsról számolt arány legfeljebb 2 százalékponttal térhet el a képlettől – ott nincs görbe.
  Kik a betegek, kik a pozitívak: seedelt véletlen (MatRand), egymásba ágyazva (a csúszka csak hozzávesz vagy elvesz).
- 5. lépés: ugyanaz a teszt még egyszer, független eredménnyel („modell” bélyeg).
- 6. lépés: 20 független, standard normális érték egy egészséges emberre; kilóg, ha |z| > 1,96 (a középső 95 %-on
  kívül). Az „1000 egészséges emberből” szám ugyanígy szimulált (rögzített seed); a képlet 1 − 0,95^n.
- 7. lépés: a dózissávok lineáris skálán; a gépek rajza sematikus.
- 8. lépés: az ellátási út vázlat (pl. a szakrendelés egy része beutaló nélkül is elérhető).
- Nincs a leckében valódi betegség neve, gyógyszer-, készítmény- vagy márkanév, kezelési út, egyéni tanács.
-->

<!-- Szakmai ellenőrzés: orvos vagy népegészségügyi szakember, dátum: –, ajánlás verziója: – (még nincs lektorálva:
     minden panelmondat; a szűrés hasznának megfogalmazása (5. lépés) és az, hogy a lecke nem beszél le a szűrésről;
     a Gigerenzer-kártya és a mammográfia említésének kérdése; a referencia-tartomány (95 %) és a 64 %-os modell;
     a dózisok (RadiologyInfo 2025) és a hazai háttérsugárzás értéke; az ellátási szintek, a 112, a 104 és az 1830;
     a betegjogi kártya) -->
