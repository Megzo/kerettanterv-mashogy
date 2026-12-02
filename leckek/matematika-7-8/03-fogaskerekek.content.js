/* GENERÁLT FÁJL — ne szerkeszd kézzel. Forrás: 03-fogaskerekek.md
   Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/03-fogaskerekek.md */
window.LESSON_CONTENT = {
 "source": "03-fogaskerekek.md",
 "title": "Mikor áll újra szemben a két jel? – prímtényezős felbontás, lnko, lkkt",
 "titleLine": 1,
 "meta": {
  "subject": "Matematika",
  "grade": "7–8.",
  "topic": "3. Számelméleti ismeretek, hatvány, négyzetgyök"
 },
 "steps": [
  {
   "title": "Két fogaskerék",
   "html": "<p data-src=\"29\">Két fogaskerék kapaszkodik egymásba: az egyiknek 12, a másiknak 18 foga van. A piros fog most a kék fogközben ül. <span class=\"key\">Tippelj előbb!</span> Hány fognyit kell forgatni, hogy a piros fog újra a kék fogközbe érjen?</p><p class=\"note\" data-src=\"31\">Szavazzatok, mielőtt bárki megnyomja a gombot!</p>",
   "line": 28,
   "words": 41
  },
  {
   "title": "Számoljuk a fogakat!",
   "html": "<p data-src=\"51\">Minden fogváltáskor mindkét keréken pontosan egy fog halad el. A piros jel a 12 <b>többszöröseinél</b> ér vissza, a kék a 18 többszöröseinél. <span class=\"key\">Együtt először a legkisebb közös többszörösnél állnak szemben:</span> 36 fog után.</p><p class=\"note\" data-src=\"53\">Állíts be más fogszámokat! Mikor kell nagyon sokat várni?</p>",
   "line": 50,
   "words": 42
  },
  {
   "title": "Eratoszthenész szitája",
   "html": "<p data-src=\"64\">Melyik szám <b>prím</b>? Amelyiknek pontosan két osztója van: az 1 és önmaga. A szita sorra kihúzza a 2, a 3, az 5 és a 7 többszöröseit – ezek <b>összetett</b> számok. <span class=\"key\">100-ig 25 prím marad.</span> Az 1 nem prím: csak egy osztója van.</p><p class=\"note\" data-src=\"66\">Kattints egy számra! Melyik prím húzta ki először?</p>",
   "line": 63,
   "words": 49
  },
  {
   "title": "Prímtényezős felbontás",
   "html": "<p data-src=\"86\">Oszd el a számot a legkisebb prímmel, amivel lehet, és folytasd, amíg 1 nem marad! A vonaltól jobbra a <b>prímtényezők</b> állnak: mindegyik egy színes rúd. <span class=\"key\">Az egyforma rudakat hatvánnyal írjuk.</span></p><p class=\"big-fx\" data-src=\"88\"><span class=\"mx\">360 = 2<sup>3</sup> · 3<sup>2</sup> · 5</span></p><p class=\"note\" data-src=\"90\">Húzd a csúszkát! Melyik szám ad egyetlen rudat?</p>",
   "line": 85,
   "words": 41
  },
  {
   "title": "Közös rudak a halmazábrán",
   "html": "<p data-src=\"109\">Tedd a két szám rúdjait egy <b>halmazábrára</b>! Az egyforma párok a metszetbe kerülnek. <span class=\"key\">A metszet szorzata a legnagyobb közös osztó, az egész ábráé a legkisebb közös többszörös.</span> Az lnko csak a közös rudakat veszi, az lkkt mindet – a közöseket egyszer.</p><p class=\"note\" data-src=\"111\">Próbálj ki két prímet is!</p>",
   "line": 108,
   "words": 45
  },
  {
   "title": "Tévhit: az lkkt a szorzat?",
   "html": "<p data-src=\"129\">Sokan a szorzatra tippelnek: 12 · 18 = 216. A jelek ekkor is szemben állnak, de ez már a 6. találkozás! A szorzat a közös rudakat <b>kétszer</b> veszi. <span class=\"key\">Ezért <span class=\"mx\"><i>a</i> · <i>b</i> = lnko · lkkt</span>.</span> A szorzat csak akkor a legkisebb, ha nincs közös rúd.</p><p class=\"note\" data-src=\"131\">Keress két fogszámot, amelyeknél a szorzat a legkisebb!</p>",
   "line": 128,
   "words": 46
  },
  {
   "title": "Egyszerűsítés lnko-val",
   "html": "<p data-src=\"149\">Egyszerűsítsd a <span class=\"frac\"><span class=\"fn\">84</span><span class=\"fs\">/</span><span class=\"fd\">126</span></span> törtet! Bontsd rudakra a számlálót és a nevezőt. Az egyforma párok kiesnek – <span class=\"key\">együtt éppen az lnko-val osztunk:</span> 42. Ami marad, <span class=\"frac\"><span class=\"fn\">2</span><span class=\"fs\">/</span><span class=\"fd\">3</span></span>, tovább nem egyszerűsíthető: nincs több közös rúd.</p><p class=\"note\" data-src=\"151\">Állíts be két különböző prímet: mi esik ki?</p>",
   "line": 148,
   "words": 39
  },
  {
   "title": "Közös nevező lkkt-vel",
   "html": "<p data-src=\"166\">Add össze: <span class=\"frac\"><span class=\"fn\">5</span><span class=\"fs\">/</span><span class=\"fd\">12</span></span> + <span class=\"frac\"><span class=\"fn\">7</span><span class=\"fs\">/</span><span class=\"fd\">18</span></span>! A közös nevezőben mindkét nevező minden rúdjának benne kell lennie: ez a legkisebb közös többszörös, 36. Mindkét törtet a hiányzó rudakkal <b>bővítjük</b>. <span class=\"key\">Az összeg: <span class=\"frac\"><span class=\"fn\">29</span><span class=\"fs\">/</span><span class=\"fd\">36</span></span>.</span></p><p class=\"note\" data-src=\"168\">A két nevező szorzata is jó közös nevező – csak nagyobb számokkal kell számolni.</p>",
   "line": 165,
   "words": 42
  },
  {
   "title": "Összefoglalás",
   "html": "<ul><li data-src=\"183\"><b>Prím:</b> két osztója van; az 1 nem prím.</li><li data-src=\"184\"><b>Felbontás:</b> prímrudak, hatvánnyal.</li><li data-src=\"185\"><b>lnko:</b> a közös rudak szorzata.</li><li data-src=\"186\"><b>lkkt:</b> minden rúd, a közös egyszer.</li><li data-src=\"187\">A kerekek az lkkt-nél állnak szemben.</li></ul><p data-src=\"189\"><span class=\"key\">Állítsd be a fogszámokat!</span></p>",
   "line": 182,
   "words": 32
  }
 ],
 "labels": {
  "tippelj": "Tippelj előbb!",
  "lnko sablon": "lnko(#; #)",
  "lkkt sablon": "lkkt(#; #)",
  "fog sablon": "# fog",
  "megtett fogak": "megtett fogak: #",
  "újra szemben": "újra szemben!",
  "fordulat sablon": "# : # = # fordulat",
  "rúdjai": "a # rúdjai",
  "kérdés 1": "Mikor áll újra szemben a két jel?",
  "tipp gomb": "# fog",
  "jelek": "a piros fog a kék fogközben",
  "a tipped": "a te tipped: # fog",
  "jó tipp": "jó tipp!",
  "rossz tipp": "nem talált",
  "kérdés 2": "Közös többszörös a fogszámlálón",
  "egyik csúszka": "a piros kerék fogai",
  "másik csúszka": "a kék kerék fogai",
  "forgasd gomb": "Forgasd újra!",
  "piros sor": "a piros jel: a # többszörösei",
  "kék sor": "a kék jel: a # többszörösei",
  "kérdés 3": "Melyik szám prím 100-ig?",
  "többszörösei": "a # többszörösei",
  "prím maradt": "100-ig # prím maradt",
  "az 1": "1: nem prím – egy osztója van",
  "elég": "11 · 11 = 121 > 100: kész!",
  "kattints": "Kattints egy számra!",
  "prím jel": "#: prím",
  "összetett jel": "#: összetett",
  "egy jel": "1: se nem prím, se nem összetett",
  "kérdés 4": "Bontsd fel prímek szorzatára!",
  "szám csúszka": "a felbontott szám",
  "prímtényezők felirat": "prímtényezők",
  "egyetlen rúd": "prím: egyetlen rúd",
  "hatványalap": "hatványalap",
  "kitevő": "kitevő",
  "kérdés 5": "Mi közös a két szám rúdjaiban?",
  "első csúszka": "az első szám",
  "második csúszka": "a második szám",
  "metszet felirat": "közös rudak",
  "nincs közös": "nincs közös rúd: az lnko 1",
  "kérdés 6": "Az lkkt a két szám szorzata?",
  "tévhit cím": "tévhit",
  "nem a legkisebb": "közös, de nem a legkisebb!",
  "szorzat a legkisebb": "itt a szorzat a legkisebb",
  "kétszer": "kétszer vett rudak",
  "első találkozás": "első találkozás",
  "hányadik": "a #. találkozás",
  "kérdés 7": "Egyszerűsítsünk prímrudakkal!",
  "számláló csúszka": "a számláló",
  "nevező csúszka": "a nevező",
  "nem egyszerűsíthető": "nincs közös rúd: nem egyszerűsíthető",
  "kérdés 8": "Közös nevező prímrudakkal",
  "hiányzó rúd": "hiányzó rúd",
  "kérdés 9": "Fogaskerék, rudak, halmazábra",
  "általános szabály": "lnko(a; b) · lkkt(a; b) = a · b"
 },
 "data": {
  "kis kerék fogai": {
   "v": 12.0,
   "u": "",
   "d": 0
  },
  "nagy kerék fogai": {
   "v": 18.0,
   "u": "",
   "d": 0
  },
  "találkozás fogszáma": {
   "v": 36.0,
   "u": "",
   "d": 0
  },
  "kis kerék fordulatai": {
   "v": 3.0,
   "u": "",
   "d": 0
  },
  "nagy kerék fordulatai": {
   "v": 2.0,
   "u": "",
   "d": 0
  },
  "prímek száma 100-ig": {
   "v": 25.0,
   "u": "",
   "d": 0
  },
  "felbontott szám": {
   "v": 360.0,
   "u": "",
   "d": 0
  },
  "a felbontott szám prímtényezői": {
   "t": "list",
   "v": [
    2.0,
    2.0,
    2.0,
    3.0,
    3.0,
    5.0
   ],
   "u": "",
   "d": 0,
   "s": "2; 2; 2; 3; 3; 5"
  },
  "második szám": {
   "v": 84.0,
   "u": "",
   "d": 0
  },
  "a második szám prímtényezői": {
   "t": "list",
   "v": [
    2.0,
    2.0,
    3.0,
    7.0
   ],
   "u": "",
   "d": 0,
   "s": "2; 2; 3; 7"
  },
  "a két szám lnko-ja": {
   "v": 12.0,
   "u": "",
   "d": 0
  },
  "a két szám lkkt-je": {
   "v": 2520.0,
   "u": "",
   "d": 0
  },
  "fogszámok szorzata": {
   "v": 216.0,
   "u": "",
   "d": 0
  },
  "találkozások a szorzatig": {
   "v": 6.0,
   "u": "",
   "d": 0
  },
  "egyszerűsítendő tört": {
   "t": "frac",
   "n": 84,
   "d": 126,
   "w": 0,
   "neg": false,
   "v": 0.6666666666666666,
   "red": false,
   "s": "84/126"
  },
  "a tört lnko-ja": {
   "v": 42.0,
   "u": "",
   "d": 0
  },
  "egyszerűsített tört": {
   "t": "frac",
   "n": 2,
   "d": 3,
   "w": 0,
   "neg": false,
   "v": 0.6666666666666666,
   "red": true,
   "s": "2/3"
  },
  "első tört": {
   "t": "frac",
   "n": 5,
   "d": 12,
   "w": 0,
   "neg": false,
   "v": 0.4166666666666667,
   "red": true,
   "s": "5/12"
  },
  "második tört": {
   "t": "frac",
   "n": 7,
   "d": 18,
   "w": 0,
   "neg": false,
   "v": 0.3888888888888889,
   "red": true,
   "s": "7/18"
  },
  "közös nevező": {
   "v": 36.0,
   "u": "",
   "d": 0
  },
  "összeg": {
   "t": "frac",
   "n": 29,
   "d": 36,
   "w": 0,
   "neg": false,
   "v": 0.8055555555555556,
   "red": true,
   "s": "29/36"
  }
 },
 "src": {
  "kis kerék fogai": 42,
  "nagy kerék fogai": 43,
  "találkozás fogszáma": 44,
  "kis kerék fordulatai": 45,
  "nagy kerék fordulatai": 46,
  "prímek száma 100-ig": 80,
  "felbontott szám": 101,
  "a felbontott szám prímtényezői": 102,
  "második szám": 121,
  "a második szám prímtényezői": 122,
  "a két szám lnko-ja": 123,
  "a két szám lkkt-je": 124,
  "fogszámok szorzata": 143,
  "találkozások a szorzatig": 144,
  "egyszerűsítendő tört": 160,
  "a tört lnko-ja": 161,
  "egyszerűsített tört": 162,
  "első tört": 175,
  "második tört": 176,
  "közös nevező": 177,
  "összeg": 178,
  "tippelj": 19,
  "lnko sablon": 20,
  "lkkt sablon": 21,
  "fog sablon": 22,
  "megtett fogak": 23,
  "újra szemben": 24,
  "fordulat sablon": 25,
  "rúdjai": 26,
  "kérdés 1": 34,
  "tipp gomb": 35,
  "jelek": 36,
  "a tipped": 37,
  "jó tipp": 38,
  "rossz tipp": 39,
  "kérdés 2": 56,
  "egyik csúszka": 57,
  "másik csúszka": 58,
  "forgasd gomb": 59,
  "piros sor": 60,
  "kék sor": 61,
  "kérdés 3": 69,
  "többszörösei": 70,
  "prím maradt": 71,
  "az 1": 72,
  "elég": 73,
  "kattints": 74,
  "prím jel": 75,
  "összetett jel": 76,
  "egy jel": 77,
  "kérdés 4": 93,
  "szám csúszka": 94,
  "prímtényezők felirat": 95,
  "egyetlen rúd": 96,
  "hatványalap": 97,
  "kitevő": 98,
  "kérdés 5": 114,
  "első csúszka": 115,
  "második csúszka": 116,
  "metszet felirat": 117,
  "nincs közös": 118,
  "kérdés 6": 134,
  "tévhit cím": 135,
  "nem a legkisebb": 136,
  "szorzat a legkisebb": 137,
  "kétszer": 138,
  "első találkozás": 139,
  "hányadik": 140,
  "kérdés 7": 154,
  "számláló csúszka": 155,
  "nevező csúszka": 156,
  "nem egyszerűsíthető": 157,
  "kérdés 8": 171,
  "hiányzó rúd": 172,
  "kérdés 9": 192,
  "általános szabály": 193
 }
};
