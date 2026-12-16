# Pilot: Digitális kultúra 9–10. – gyártási metrikák

A sorozat 2026-12-16-án indult, Team-előfizetéssel, a felhasználó egyéb munkája mellett.

- **Körülmények:** egyszerre legfeljebb **2** al-ügynök (az 5 órás használati limit miatt). A tervet
  (`terv.md`) egy tervező al-ügynök írta (247 823 token, ~26 perc); a leckék a briefek alapján, egyenként
  commitolva készülnek, a terv 4.4 fejezetének párjai szerint.
- **Token:** az al-ügynök összesített tokenszáma a futás végi jelentésből; a koordináló fő munkamenet
  nincs benne. Ahol az ügynök kontextusa összefoglalásra került, a szám hiányos (jelölve).

| # | lecke | lépés | token | idő | QA | megjegyzés |
|---|---|---|---|---|---|---|
| 16 | keresofuggveny | 9 | 242 882 | ~33 perc | ✓ nincs hiba (26 állapot) | **DigSheet v1.2 gazda (md5 23988607)**: FKERES (pontos/közelítő, a közelítő felezéses MODELL, `S.trace`), HAHIBA, SZUMHA, ÁTLAGHA, DÁTUM, dátum-/pénznemformátum; Node-önpróba 63 ✓ (08/15/17 hívásai, DÁTUM Pythonnal: 2026. 12. 16. = 46372); 7–8 regresszió (11, 13 ideiglenes másolaton): az eltérés a headless időzítés zajával azonos (eredeti vs. eredeti is 32–40/51). Tipp (hány képletet írsz át?), beágyazott HA lépcső, „golyó” a határokon, 300 jegy csempéi, rendezetlen tábla: 177 csendben hibás jegy, feltételes statisztika, élő diagram. Tervhibák: `hdr:false` már a v1.0-ban megvolt; táblaelrendezés és „SZUMHA osztályonként” javítva. #HIÁNYZIK a magyar súgóból ellenőrizve (2026-12-16). Hiányok: TtTipp `'auto'` visszajelzés-pill ~y 310-ig ér (doksiba); `DigSheet.bar` `s:22` → 19 px felirat; helyi `F` elfedte a `Lesson.FONTS`-ot (build nem jelzi) |
| 01 | ertekadas | 9 | ≥164 308 (hiányos: kontextus-összefoglalás) | ~45 perc | ✓ nincs hiba (2 build-figyelmeztetés: Python-forrás tizedespontja, B3 szerint elfogadott) | **DigCode v1.0 gazda (md5 aac729d2, 1518 sor)**: Python-részhalmaz értelmező, kiértékelési szalag, változótábla, kimenet, memóriadiagram, hibadoboz; önpróba Python 3.14-gyel: 65/66 program (az eltérés `repr(5)` → „nem támogatott”), float repr 35/35, 3000 véletlen kifejezésből 2975 azonos + 25 complex → „nem támogatott”, `while True: pass` 5001 lépésnél ~5–16 ms. Tipp (`x = x + 1`), `=` vs. `==`, csere segédváltozóval, négy típus, `'5' + '3'` / `'2' * 3`, `input()` → TypeError/ValueError, `/ // %` csúszkákkal, nyomkövetési tábla sorrendcserével (NameError). Tervhibák: `"5"` → `'5'` (a repr aposztrófot ír), „'A' egy hosszú szöveg” → egy karakterből álló szöveg, 7. lépéshez osztó-csúszka. Hiányok: B1 `»`-kerülőút, B2 lecke-szintű `<style>`; feliratkorlát alapból 32 → kódsoroknál egyenként 40; memóriadiagramon a belső listára mutató nyílhegy közel az indexfelirathoz (a 04 finomíthatja – leckeszinten) |
