# Pilot: Matematika 7–8. – gyártási metrikák

A sorozat 2026-12-02-én indult, a heti keret resetje előtti maradékból.

- **Körülmények:** egyszerre legfeljebb 3 al-ügynök. A tervet (`terv.md`) egy tervező al-ügynök
  írta, a koordinátor hagyta jóvá; a leckék a terv briefjei alapján, egyenként commitolva készülnek.
- **Token:** az al-ügynök naplójából (kimenet, cache-írás, cache-olvasás); a koordináló fő
  munkamenet nincs benne.

## Al-ügynökök

| # | Feladat | Időtartam | Token (al-ügynök) | Eredmény |
|---|---|---|---|---|
| T1 | Leckesor terve (terv.md) + szerződés 22. fejezet | 9 p 5 mp | kimenet 53 894; cache-írás 152 704; cache-olvasás 2 139 201 | 14 lecke, 2 új modul (MatTiles, MatEdeny) |
| T2 | 06-gondoltam-egy-szamot (+ MatTiles modul) | 39 p 29 mp | kimenet 162 623; cache-írás 788 908; cache-olvasás 16 383 491 | kész: 10 lépés, QA hibátlan (ugrópróbával); MatBalance bájtra azonosan |

## Leckék

| Lecke | Lépés | Gyártás | QA | Kézi ellenőrzés | Review-pontok |
|---|---|---|---|---|---|
| 06-gondoltam-egy-szamot | 10 | 39 perc, kimenet ~163 ezer | 0 JS-hiba, 0 túlcsordulás | a 7. lépés („Építs bűvészgépet!”) képe átnézve: x+5 → ·2 → −x → −x = 10, három próbával | a panel számszavai a példákhoz kötöttek; a 3. lépés 4,5 mp után magától felfed; a gombfeliratokon kötőjel áll mínuszjel helyett („- x”) |
