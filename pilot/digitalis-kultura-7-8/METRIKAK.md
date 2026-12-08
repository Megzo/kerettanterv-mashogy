# Pilot: Digitális kultúra 7–8. – gyártási metrikák

A sorozat 2026-12-08-án indult, Team-előfizetéssel, a felhasználó egyéb munkája mellett.

- **Körülmények:** egyszerre legfeljebb **2** al-ügynök (az 5 órás használati limit miatt). A tervet
  (`terv.md`) egy tervező al-ügynök írta (132 181 token – a kontextus-összefoglalás miatt valószínűleg hiányos –,
  ~23 perc mérten a tömörítés után, előtte kutatás); a leckék a briefek alapján, egyenként commitolva készülnek, a
  terv 4.4 fejezetének párjai szerint.
- **Token:** az al-ügynök összesített tokenszáma a futás végi jelentésből; a koordináló fő munkamenet
  nincs benne.

| # | lecke | kör | token | idő | QA | megjegyzés |
|---|---|---|---|---|---|---|
| 11 | cellahivatkozas | 1 | 127 902 (összefoglalás miatt valószínűleg hiányos) | ~30 perc | ✓ nincs hiba (25 állapot) | **DigSheet v1.0 gazda (md5 971a4cd7)**: modell (`create`, `set`, `copy`, `fill`, `series`, `sort` perm-mel, `filter`), képletkiértékelő (SZUM, ÁTLAG, MIN, MAX, DARAB, DARABTELI, HA, KEREKÍTÉS; `;`, tizedesvessző, hibaértékek), rajz (`view`, `bar` színezett szerkesztőléc, `deps` nyilak, `copyAnim`, `sortAnim`, `handle`); Node-teszt 95/95, a 07/12/13 eseteivel; tipp (=D2/D7 lemásolva), cellahivatkozás, képlet a cellában, relatív csúszás, #ZÉRÓOSZTÓ! (üres cella = 0), $ horgony (D$7 is jó), vegyes hivatkozás szorzótáblával, drágulás-próba, négy hivatkozás-összefoglaló; terv-javítás: a táblázat kéthónapos lett (=D2/D7 → E3), a „lejjebb csendben rossz szám” eset a 8. lépésbe került, a #HIV! oka nem állítva (MS hu-hu súgó), gyorsbillentyű kivéve; build: backtickes képletben a `*` hamis „lezáratlan *” figyelmeztetés; DigSheet: az átlós nyíl átfut a köztes cellák szövegén; a 12/13-nak ellenőrizendő: SZUM a szűrt sorokat is összeadja, „12 ” szövegként, üres tartomány MIN/MAX = 0; tanári megjegyzés: a „vegyes hivatkozás” nem kerettantervi fogalom |
