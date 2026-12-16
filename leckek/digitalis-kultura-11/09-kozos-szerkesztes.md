# Hogyan írhat ketten egyszerre ugyanabba a mondatba? – kollaboráció, változáskövetés, verzió
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 5. Online kommunikáció

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/09-kozos-szerkesztes.md

  A lecke modellje valóban számol: a két gép szövegét, a műveletek helyét (a karakterek sorszámát), az átszámolt
  helyet, a változáskövetés naplóját és a két verzió különbségét a lecke kódja állítja elő a lenti mondatokból.
  Ha átírod az „alapmondat”-ot vagy a beszúrt szavakat, minden hely, kártya és eredmény ehhez igazodik – a vásznon
  és a panelen nincs kézzel beírt sorszám. Az alapmondat legalább 7 szó legyen, és legfeljebb kb. 45 karakter (a
  képernyőn egy sorban kell elférnie a beszúrások után is). Ha a „régi” szót kicseréled, a „törölt szó” sort is írd át
  (az önellenőrzés jelzi, ha a törölt szó nincs a mondatban).
  A # jel a feliratokban: a lecke ide írja a számot vagy a nevet.
  Az 1. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a második csak a tipp után olvasható.
  Minden személy és időpont kitalált (Anna, Bence, Csenge – a „kitalált” bélyeg jelzi).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell · egyszerűsítve
- kitalált bélyeg: kitalált
- lassítva bélyeg: lassítva
- Anna név: Anna
- Bence név: Bence
- Csenge név: Csenge
- Anna gépe: Anna gépe
- Bence gépe: Bence gépe
- szerver felirat: szerver
- alapmondat: A túra pénteken indul a régi tóhoz.
- Anna szava: hosszú
- törölt szó: régi
- beszúr művelet: beszúr
- töröl művelet: töröl
- hely felirat: hely: #
- azonos felirat: a két szöveg azonos
- eltér felirat: a két szöveg eltér
- naiv felirat: változatlanul végrehajtva
- átszámolt felirat: átszámolt hellyel
- sorszám jel: #.

## 1. Tippelj! Ugyanaz lesz a szöveg?
Anna és Bence egy **megosztott dokumentumot** szerkeszt. Anna a mondat elején beszúr egy szót, Bence ugyanekkor a végén töröl egyet. A gépek elküldik egymásnak, mit tettek. Ugyanaz lesz a szöveg a két gépen?

==Attól függ, hogyan hajtja végre a gép a kapott műveletet.== Változatlanul eltér – ezt látod. Átszámolva: 4. lépés.

### Feliratok
- tipp kérdés: Ugyanaz lesz a szöveg a két gépen?
- igen tipp: igen, mindig
- nem tipp: nem, sosem
- attól függ tipp: attól függ

## 2. Művelet: hely és tartalom
Senki sem vár a másikra: a módosítás azonnal megjelenik, és a gép **műveletként** küldi tovább: `"beszúr(hely, szöveg)"` vagy `"töröl(hely, hossz)"`. A **hely** megmondja, ==hány karakter áll előtte== (0-tól, a szóköz is karakter). Húzd a csúszkát!

### Feliratok
- hely csúszka: hely
- beszúr gomb: beszúrás
- töröl gomb: törlés
- előtte felirat: előtte # karakter
- eredmény felirat: eredmény:
- hossz felirat: hossz: #

## 3. Tévhit: elég megkapni a műveletet
Sokan gondolják: elég, ha mindkét gép megkapja a másik műveletét. Lassítva: Bence törlését Anna gépe változatlanul hajtja végre. De Anna beszúrása után ==ugyanaz a sorszám már máshová mutat==: rossz karakterek törlődnek. Bence gépén a beszúrás jó helyre kerül, mert az a törlés előtt áll.

### Feliratok
- tévhit kérdés: „Elég, ha mindkét gép megkapja.”
- tévhit válasz: Nem: közben a hely elcsúszott
- itt van felirat: a törlendő szó most itt van
- újra gomb: lassítva újra

## 4. Átszámolt hely
A megoldás: a gép a kapott műveletet **átszámolja** a saját, már végrehajtott változtatásához. Ha a saját beszúrása a kapott hely előtt van, a hely a beszúrás hosszával nő; ha a saját törlése, annyival csökken. ==Így a két szöveg azonos lesz.== Mozgasd a csúszkákat, és válts a két mód között!

### Feliratok
- Anna helye csúszka: Anna beszúr
- Bence szava csúszka: Bence töröl
- Anna csúszka érték: „#” elé · hely #
- Bence csúszka érték: „#” · hely #
- átszámolva gomb: átszámolva
- változatlanul gomb: változatlanul
- átszámolás sor: # gépén: # → #
- ok plusz: +# (előtte beszúrás volt)
- ok mínusz: −# (előtte törlés volt)
- ok marad: nem változik (előtte nincs változás)
- ok naiv: nem számolja át

## 5. Egy közös sorrend
Mi van, ha ketten **ugyanarra a helyre** szúrnak be? A hely ugyanaz, az átszámolás nem dönti el, ki kerül előre. Ezért a **szerver** érkezési **sorszámot** ad, és ==azonos helyen a kisebb sorszámú kerül előre.== Szabály nélkül mindkét gép a sajátját tenné előre – és újra eltérnének. Próbáld ki!

### Feliratok
- Bence szava: nyári
- Anna előbb gomb: Anna ér be előbb
- Bence előbb gomb: Bence ér be előbb
- szabály nélkül gomb: szabály nélkül
- szabály felirat: azonos hely: a kisebb sorszám kerül előre
- saját felirat: mindkét gép a sajátját teszi előre

## 6. Változások követése, korrektúra
A szerver minden műveletet **szerzővel és idővel** naplóz. Erre épül a **változások követése**: a beszúrás aláhúzva, a törlés áthúzva, a szerző színével. A **korrektúra** a javaslatok átnézése: ==minden változást egyenként elfogadsz vagy elvetsz.== A **megjegyzés** a margóra kerül, a szöveget nem változtatja.

### Feliratok
- dokumentum cím: Kirándulás – terv
- Bence második szava: reggel
- 1. változás ideje: 10:41
- 2. változás ideje: 10:42
- 3. változás ideje: 10:44
- megjegyzés ideje: 10:46
- megjegyzés szöveg: Busszal megyünk vagy vonattal?
- napló cím: műveletnapló
- megjegyzés felirat: megjegyzés – a szöveg nem változik
- napló sor: #. · # · #
- függőben felirat: függőben
- elfogadva felirat: elfogadva
- elvetve felirat: elvetve
- elfogad gomb: elfogadom
- elvet gomb: elvetem
- alaphelyzet gomb: újra
- elfogadás után felirat: ha így döntesz:

## 7. Verziók és összevetés
A **verziókövetés** időnként menti a teljes szöveget: ==a régi változat nem íródik felül==, és visszaállítható – a visszaállítás is új verzió. Két verzió **összevetése** más eljárás: a gép megkeresi a leghosszabb közös szósort, a többi szó törlés vagy beszúrás. Azt nem tudja, ki és mikor írta. Válassz verziót!

### Feliratok
- 1. verzió: A túra pénteken indul a régi tóhoz.
- 2. verzió: A hosszú túra pénteken reggel indul a tóhoz.
- 3. verzió: A hosszú túra szombaton reggel indul a tóhoz.
- 4. verzió: A hosszú túra szombaton reggel nyolckor indul busszal a tóhoz.
- 1. verzió ideje: 10:30
- 2. verzió ideje: 10:50
- 3. verzió ideje: 11:20
- 4. verzió ideje: 12:05
- visszaállítás ideje: 12:30
- verzió jel: #.
- verziók cím: verziótörténet
- összevetés cím: összevetés: #. verzió → #. verzió
- közös felirat: közös szósor: # szó
- törlés jelmagyarázat: törlés
- beszúrás jelmagyarázat: beszúrás
- nincs szerző felirat: szerző és idő nélkül – csak a különbség
- nincs különbség felirat: nincs különbség
- verzió gomb: #. verzió
- visszaállít gomb: a választott visszaállítása
- visszaállítva felirat: visszaállítva: #. verzió
- megmaradt felirat: a #. verzió megmaradt

## 8. Kollaboráció vagy kooperáció?
**Kollaboráció**: ugyanazon a szövegen együtt dolgoztok, folyamatosan látjátok és alakítjátok egymás munkáját. **Kooperáció**: részekre osztjátok a feladatot, mindenki a sajátját készíti, a végén összerakjátok. Mindkettő **csapatmunka**. ==A másik szövegét ne írd át szó nélkül:== javasolj követett változással, vagy írj megjegyzést.

### Feliratok
- kollaboráció cím: kollaboráció: egy szöveg, együtt
- kooperáció cím: kooperáció: részek, a végén összerakva
- kollaboráció gomb: kollaboráció
- kooperáció gomb: kooperáció
- idő tengely: idő
- közös szöveg felirat: közös szöveg
- rész 1: útvonal
- rész 2: költségek
- rész 3: felszerelés
- összerakva felirat: összerakva
- szabály 1: előre megbeszélitek, ki mit szerkeszt
- szabály 2: más szövegét javaslatként módosítod
- szabály 3: kérdés, vita: megjegyzésben

## 9. Összefoglaló: egy szöveg, sok szerző
Mindenki azonnal, helyben ír; a gép **műveletet** küld, a kapott helyet átszámolja. Ugyanoda eső műveleteknél a szerver sorszáma dönt. ==A műveletnapló adja a változáskövetést==, a mentett verziók a visszaállítást. A valódi szolgáltatások ezt vagy más módszert használnak.

> megjegyzés: Felhő: 5–6. évf. 5. lecke; szerver: 9–10. évf. 14. lecke; mentés: e sorozat 17. leckéje.

### Feliratok
- összefoglaló cím: Egy szöveg – sok szerző
- össz 1: művelet + átszámolt hely
- össz 2: a szerver sorszáma dönt
- össz 3: változások követése
- össz 4: verziók: semmi sem íródik felül

<!--
  Tanári megjegyzések és források:
  - KITALÁLT PÉLDA: minden mondat saját szöveg; Anna, Bence és Csenge kitalált keresztnevek, az időpontok kitaláltak
    (a vásznon „kitalált” bélyeg). A lecke egyetlen valódi programot vagy szolgáltatást sem utánoz; az órán használt
    programban a változások követését és a verzióelőzményt a dokumentum beállításainál, illetve a „verziók” vagy
    „előzmények” menüben találod (a nevek programonként eltérnek).
  - A módszer: Ellis, C. A. – Gibbs, S. J.: Concurrency control in groupware systems. Proceedings of the 1989 ACM
    SIGMOD International Conference on Management of Data (SIGMOD '89), 399–407. o., doi:10.1145/67544.66963
    (ugyanez: ACM SIGMOD Record 18(2), 1989, doi:10.1145/66926.66963). Megnézve: Crossref-adatlap és a cikk
    absztraktja (api.crossref.org, 2026-12-16); a cikk teljes szövegét nem láttuk (az ACM oldala gépi lekérésre nem
    adott tartalmat). Az absztrakt szerint a módszer zárolás nélkül engedi közvetlenül szerkeszteni az adatot, és
    csoportos szövegszerkesztésen mutatja be – a lecke „senki sem vár” mondata erre épül.
  - A lecke modellje a műveleti transzformáció (operational transformation) leegyszerűsített, egy központi szerveres
    változata: KÉT szerkesztő, EGY-EGY egyidejű művelet, karakteres beszúrás és törlés; a szerver érkezési sorrendje
    dönt az azonos helyű beszúrásoknál. A szerveres változatra példa: Nichols, D. A. et al.: High-latency,
    low-bandwidth windowing in the Jupiter collaboration system. UIST '95, 111–120. o., doi:10.1145/215585.215706
    (csak a bibliográfiai adatokat ellenőriztük, Crossref, 2026-12-16). Az 1989-es módszert később többen
    továbbfejlesztették, pl. Ressel – Nitsche-Ruhland – Gunzenhäuser (CSCW '96, doi:10.1145/240080.240305) és
    Sun et al. (ACM TOCHI 5(1), 1998, 63–108. o., doi:10.1145/274444.274447; az absztrakt a „konvergencia” és a
    „szándék megőrzése” követelményét nevezi meg). Több szerkesztőnél, hosszú késésnél és összetett műveleteknél a
    valódi rendszerek ennél jóval bonyolultabbak.
  - A valódi szolgáltatások ezt vagy más módszert használnak, például ütközésmentes replikált adattípusokat
    (Shapiro, M. – Preguiça, N. – Baquero, C. – Zawirski, M.: Conflict-Free Replicated Data Types, SSS 2011,
    LNCS 6976, 386–400. o., doi:10.1007/978-3-642-24550-3_29). Hogy melyik termék melyiket használja, azt a lecke
    nem állítja.
  - Átszámolási szabály a modellben (a „hely” = hány karakter áll előtte, 0-tól): beszúrás a kapott hely előtt →
    a hely a beszúrás hosszával nő; törlés előtte → a törölt hosszal csökken; ha a kapott hely a törölt részbe esik,
    a törlés elejére kerül; két törlés átfedésénél a már törölt részt nem törli újra; azonos helyű beszúrásnál a
    kisebb sorszám kerül előre. Az önellenőrzés egy rövid szövegen MINDEN beszúrás–törlés párra mindkét sorrendben
    kipróbálja, hogy a két gép szövege azonos lesz.
  - A változáskövetés napló: a lecke a műveleteket a szerver sorrendjében, az akkori szövegre számolt hellyel
    naplózza. Az összevetés szavanként a leghosszabb közös részsorozatot keresi (az írásjel a szóhoz tartozik); a
    valódi összevető programok gyorsabb eljárást (pl. Myers, E. W.: An O(ND) difference algorithm and its
    variations. Algorithmica 1, 1986, 251–266. o., doi:10.1007/BF01840446) és sorokat vagy karaktereket is
    használnak – az eredményük ugyanannál a két szövegnél is eltérhet a lecke rajzától, ha több egyforma hosszú
    közös rész van.
  - Kollaboráció és kooperáció: a szakirodalomban gyakori megkülönböztetés (kooperáció: a munka részekre osztva, a
    részeredmények a végén összerakva; kollaboráció: a feladaton együtt dolgoznak). Forrás: Dillenbourg, P.: What do
    you mean by „collaborative learning”? In: Dillenbourg, P. (szerk.): Collaborative Learning: Cognitive and
    Computational Approaches. Elsevier, 1999, 1–19. o. – csak másodlagos összefoglalókból ellenőrizve, a fejezet
    szövegét nem láttuk; a lecke saját megfogalmazása, nem idézet. A két forma a gyakorlatban keveredik.
  - Kapcsolódás: csomag, e-mail, felhő – 5–6. évf., 5. lecke; hosszú dokumentum, stílus, mező – 9–10. évf.,
    9. lecke; kérés és válasz a szerverrel – 9–10. évf., 14. lecke; szinkronizálás, mentés, verzióelőzmény – e
    sorozat 17. leckéje. A közös szerkesztés és a változásnapló ezekben nem szerepel.
  - Ötlet az órára: két diák ugyanabban a megosztott dokumentumban ugyanabba a mondatba ír egyszerre; utána
    nézzétek meg az előzményeket és a változáskövetést.
> tervjavítás: A brief a DigDoc v1.1-et kéri a korrektúra-nézet lapjához. A DigDoc run-jai aláhúzást tudnak
  (vékony, a betűszínnel), áthúzást nem; a brief erre az esetre a DigDiff saját rajzát írja elő – a lecke ezért a
  DigDoc-ot nem veszi át (TtTipp + DigUI elég).
> tervjavítás: A brief tippje („igen / nem / attól függ”) megmaradt, de az 1. lépés vásznán csak a változatlan
  végrehajtás fut le; a helyes „attól függ” válasz másik felét a 4. lépés futtatja le.
> tervjavítás: A brief a forrást Ellis–Gibbs, SIGMOD 1989 néven adja (ellenőrizendő): a Crossref szerint helyes,
  399–407. o., doi:10.1145/67544.66963.
-->

<!-- Szakmai ellenőrzés: informatikus – elosztott rendszerek (ajánlott), dátum: –, ajánlás verziója: – (még nincs
  lektorálva: a műveleti transzformáció leegyszerűsítése – két szereplő, egy szerver, karakteres műveletek, a szerver
  érkezési sorrendje; az „átszámolás” szó; a „valódi szolgáltatások ezt vagy más módszert használnak” mondat; a
  változáskövetés és a verzió-összevetés megkülönböztetése) -->
