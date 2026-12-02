/* GENERÁLT FÁJL — ne szerkeszd kézzel. Forrás: 07-mozgasos-feladat.md
   Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/07-mozgasos-feladat.md */
window.LESSON_CONTENT = {
 "source": "07-mozgasos-feladat.md",
 "title": "Mikor éri utol a biciklis a gyalogost? – szöveges feladatok modellel",
 "titleLine": 1,
 "meta": {
  "subject": "Matematika",
  "grade": "7–8.",
  "topic": "6. Szöveges feladatok"
 },
 "steps": [
  {
   "title": "Tippelj előbb!",
   "html": "<p data-src=\"42\">Dani 8 órakor gyalog indul a 8 km-re lévő tóhoz, 5 km/h sebességgel. Otthon felejtette az uzsonnáját! A húga, Réka 30 perc múlva biciklivel indul utána, 15 km/h sebességgel. <span class=\"key\">Hánykor éri utol?</span> Tippelj, aztán nézd meg!</p><p class=\"note\" data-src=\"44\">Kattints egy időpontra! Gondold meg: a gyorsabb rögtön utoléri?</p>",
   "line": 41,
   "words": 40
  },
  {
   "title": "Vázlat: amikor Réka elindul",
   "html": "<p data-src=\"59\">Rajzold le, hol tart Dani, amikor Réka elindul: ekkor már 2,5 km előnye van. Réka 3-szor olyan gyors, így ugyanannyi idő alatt 3-szor annyi utat tesz meg. Az ő útja 3 egyforma darab, Danié az előny meg egy darab. <span class=\"key\">Mennyi egy darab?</span></p><p class=\"note\" data-src=\"61\">Ez a <b>következtetés</b> útja: egyenlet nélkül, egy szakaszos ábrából.</p>",
   "line": 58,
   "words": 50
  },
  {
   "title": "Táblázat: ki hol tart?",
   "html": "<p data-src=\"74\">Negyedóránként felírjuk, ki milyen messze van a háztól. Az utolsó sor <b>Dani előnye</b>: amíg Réka otthon van, nő, aztán negyedóránként ugyanannyival fogy. <span class=\"key\">Ahol az előny nulla, ott vannak ugyanott:</span> ott éri utol. Utána negatív – már Réka van elöl.</p><p class=\"note\" data-src=\"76\">Húzd az idő csúszkát, és figyeld az utat!</p>",
   "line": 73,
   "words": 46
  },
  {
   "title": "Grafikon: a metszéspont",
   "html": "<p data-src=\"92\">Mindkét mozgás képe <b>egyenes</b>; Réka vonala később indul, de meredekebb – a meredekség a sebesség. <span class=\"key\">Ahol a két vonal metszi egymást, ott éri utol.</span> Húzd a csúszkákat: mikor nem éri utol a tóig?</p>",
   "line": 91,
   "words": 32
  },
  {
   "title": "Egyenlet: ugyanott vannak",
   "html": "<p data-src=\"102\">Legyen <span class=\"mx\"><i>t</i></span> a Dani indulása óta eltelt idő, órában. Ennyi idő alatt Dani <span class=\"mx\">5<i>t</i></span> km-t tesz meg. Réka később indul, ezért rövidebb ideig teker: <span class=\"mx\">15(<i>t</i> − 0,5)</span> km. Utoléri = <span class=\"key\">ugyanott vannak</span>, vagyis a két kifejezés egyenlő. Ez az egyenlet; megoldjuk lépésenként.</p><p class=\"note\" data-src=\"104\">Próbálgass a csúszkával: melyik <span class=\"mx\"><i>t</i></span>-nél egyenlő a két oldal?</p>",
   "line": 101,
   "words": 48
  },
  {
   "title": "Tévhit: elég az egyenletbe visszaírni?",
   "html": "<p data-src=\"123\">Egy hibás egyenlet: <span class=\"mx\">5<i>t</i> = 15<i>t</i> − 0,5</span> – lemaradt a zárójel. A megoldását az egyenletbe visszaírva <span class=\"key\">stimmel</span>, mégis rossz: akkor Réka még otthon van! Ezért <b>a szövegbe</b> helyettesíts vissza. Becsülj is: Réka 10 km/h sebességgel faragja le a 2,5 km előnyt, ez kb. 15 perc.</p><p class=\"note\" data-src=\"125\">Kérdezd meg: ugyanott vannak? Elindult már Réka? Még a tó előtt?</p>",
   "line": 122,
   "words": 48
  },
  {
   "title": "Tévhit: az átlagsebesség a két sebesség átlaga?",
   "html": "<p data-src=\"144\">Egy autó egy 120 km-es úton oda 60 km/h, vissza 40 km/h sebességgel megy. Az átlagsebessége a kettő átlaga? <b>Nem!</b> A lassabb úton tovább tart, ott több időt tölt. <span class=\"key\">Átlagsebesség = teljes út : teljes idő</span>, itt 48 km/h.</p><p class=\"note\" data-src=\"146\">Húzd a csúszkákat! Mikor lesz az átlagsebesség tényleg a kettő átlaga?</p>",
   "line": 143,
   "words": 44
  },
  {
   "title": "Szembe jönnek: ugyanaz a módszer",
   "html": "<p data-src=\"171\">Másnap Réka a tótól indul haza, Dani otthonról a tó felé, mindketten 8 órakor. Most <b>összeadódik</b> az útjuk: együtt teszik meg a 8 km-t. Az egyenlet: <span class=\"mx\">5<i>t</i> + 15<i>t</i> = 8</span>. <span class=\"key\">Utolérésnél a sebességek különbsége, szembejövésnél az összegük számít.</span></p><p class=\"note\" data-src=\"173\">Mindig ugyanaz a recept: modell → egyenlet → ellenőrzés a szövegben.</p>",
   "line": 170,
   "words": 42
  },
  {
   "title": "Összefoglalás",
   "html": "<ul><li data-src=\"184\"><b>Modell:</b> vázlat, szakaszos ábra, táblázat, grafikon – ugyanazt a mozgást mutatják.</li><li data-src=\"185\"><b>Egyenlet:</b> utoléri = ugyanott vannak; a grafikonon ez a <b>metszéspont</b>.</li><li data-src=\"186\"><b>Ellenőrzés:</b> mindig <b>a szövegbe</b> helyettesíts vissza, és becsülj!</li><li data-src=\"187\"><b>Átlagsebesség</b> = teljes út : teljes idő.</li></ul><p data-src=\"189\"><span class=\"key\">Modell → egyenlet → ellenőrzés: ez minden szöveges feladat receptje.</span></p>",
   "line": 183,
   "words": 40
  }
 ],
 "labels": {
  "Dani név": "Dani",
  "Réka név": "Réka",
  "otthon": "otthon",
  "tó": "tó",
  "kitalált adat": "kitalált adat",
  "tippelj": "Tippelj előbb!",
  "idő tengely": "idő",
  "út tengely": "távolság a háztól (km)",
  "utoléri": "utoléri: #-kor, # km-nél",
  "nem éri utol": "nem éri utol a tóig",
  "együtt indulnak": "együtt indulnak – Réka rögtön elöl",
  "most": "most",
  "kérdés 1": "Hánykor éri utol Réka Danit?",
  "mit tudunk": "Mit tudunk?",
  "indul fejléc": "indul",
  "sebesség fejléc": "sebesség",
  "a tipped": "a tipped",
  "talált": "talált!",
  "nem talált": "nem ez",
  "darab": "darab",
  "ismeretlen": "?",
  "előny": "előny",
  "itt éri utol": "itt éri utol",
  "idő fejléc": "idő",
  "Dani fejléc": "Dani (km)",
  "Réka fejléc": "Réka (km)",
  "előny fejléc": "Dani előnye (km)",
  "ugyanott": "előny = 0: ugyanott vannak!",
  "előny felirat": "Dani előnye",
  "Réka elöl": "Réka elöl",
  "idő csúszka": "idő",
  "Dani csúszka": "Dani sebessége",
  "Réka csúszka": "Réka sebessége",
  "késés csúszka": "Réka késése",
  "lejátszás gomb": "Lejátszás",
  "metszéspont": "metszéspont = utolérés",
  "t jelentése": "`t` = Dani indulása óta eltelt idő (óra)",
  "Dani útja felirat": "Dani útja",
  "Réka útja felirat": "Réka útja",
  "utoléri ha": "utoléri = ugyanott vannak",
  "zárójelbontás": "zárójelbontás",
  "rendezés": "rendezés",
  "osztás": "osztás",
  "bal oldal": "bal oldal",
  "jobb oldal": "jobb oldal",
  "t csúszka": "t (óra)",
  "hibás cím": "hibás egyenlet",
  "helyes cím": "helyes egyenlet",
  "egyenletbe": "egyenletbe:",
  "szövegbe": "szövegbe:",
  "még otthon": "Réka még otthon van!",
  "ugyanott vannak": "ugyanott vannak",
  "elindult": "Réka már úton van",
  "tó előtt": "még a tó előtt",
  "becslés": "becslés",
  "A város": "A",
  "B város": "B",
  "oda": "oda",
  "vissza": "vissza",
  "megtett út tengely": "megtett út (km)",
  "óra tengely": "idő (óra)",
  "tévhit": "tévhit:",
  "valójában": "valójában:",
  "teljes út": "teljes út",
  "teljes idő": "teljes idő",
  "naiv egyenes": "# km/h-val # óra alatt érne vissza",
  "átlag egyenes": "átlagsebesség",
  "oda csúszka": "oda",
  "vissza csúszka": "vissza",
  "találkoznak": "találkoznak: #-kor, # km-nél",
  "különbség": "utolérés: # km/h-val közelednek",
  "összeg": "szembe: # km/h-val közelednek",
  "modell kártya": "1. modell",
  "egyenlet kártya": "2. egyenlet",
  "ellenőrzés kártya": "3. ellenőrzés",
  "vázlat": "vázlat",
  "táblázat": "táblázat",
  "grafikon": "grafikon",
  "utolérés szabály": "utolérés: `t = \"előny\" : (v_2 - v_1)`",
  "szembe szabály": "szembe: `t = \"távolság\" : (v_1 + v_2)`",
  "átlag szabály": "átlagsebesség = teljes út : teljes idő",
  "jelmagyarázat": "`v_2`: a gyorsabb, `v_1`: a lassabb sebesség"
 },
 "data": {
  "indulás": {
   "v": 8.0,
   "u": "óra",
   "d": 0
  },
  "út hossza": {
   "v": 8.0,
   "u": "km",
   "d": 0
  },
  "Dani sebessége": {
   "v": 5.0,
   "u": "km/h",
   "d": 0
  },
  "Réka sebessége": {
   "v": 15.0,
   "u": "km/h",
   "d": 0
  },
  "Réka késése": {
   "v": 30.0,
   "u": "perc",
   "d": 0
  },
  "tippek": {
   "t": "list",
   "v": [
    35.0,
    45.0,
    60.0,
    90.0
   ],
   "u": "perc",
   "d": 0,
   "s": "35; 45; 60; 90 perc"
  },
  "Dani előnye": {
   "v": 2.5,
   "u": "km",
   "d": 1
  },
  "hányszor gyorsabb": {
   "v": 3.0,
   "u": "",
   "d": 0
  },
  "táblázat időpontjai": {
   "t": "list",
   "v": [
    0.0,
    15.0,
    30.0,
    45.0,
    60.0
   ],
   "u": "perc",
   "d": 0,
   "s": "0; 15; 30; 45; 60 perc"
  },
  "Dani útja": {
   "t": "expr",
   "tok": [
    "5",
    "t"
   ],
   "tree": [
    "imp",
    5,
    "t"
   ],
   "s": "5t"
  },
  "Réka útja": {
   "t": "expr",
   "tok": [
    "15",
    "(",
    "t",
    "−",
    "0,5",
    ")"
   ],
   "tree": [
    "imp",
    15,
    [
     "()",
     [
      "−",
      "t",
      0.5
     ]
    ]
   ],
   "s": "15(t − 0,5)"
  },
  "hibás egyenlet": {
   "t": "expr",
   "tok": [
    "5",
    "t",
    "=",
    "15",
    "t",
    "−",
    "0,5"
   ],
   "tree": [
    "=",
    [
     "imp",
     5,
     "t"
    ],
    [
     "−",
     [
      "imp",
      15,
      "t"
     ],
     0.5
    ]
   ],
   "s": "5t = 15t − 0,5"
  },
  "közeledési sebesség": {
   "v": 10.0,
   "u": "km/h",
   "d": 0
  },
  "becsült idő": {
   "v": 15.0,
   "u": "perc",
   "d": 0,
   "est": true,
   "s0": "15 perc",
   "s": "kb. 15 perc"
  },
  "oda-vissza út": {
   "v": 120.0,
   "u": "km",
   "d": 0
  },
  "oda sebesség": {
   "v": 60.0,
   "u": "km/h",
   "d": 0
  },
  "vissza sebesség": {
   "v": 40.0,
   "u": "km/h",
   "d": 0
  },
  "átlagsebesség": {
   "v": 48.0,
   "u": "km/h",
   "d": 0
  },
  "szembe egyenlet": {
   "t": "expr",
   "tok": [
    "5",
    "t",
    "+",
    "15",
    "t",
    "=",
    "8"
   ],
   "tree": [
    "=",
    [
     "+",
     [
      "imp",
      5,
      "t"
     ],
     [
      "imp",
      15,
      "t"
     ]
    ],
    8
   ],
   "s": "5t + 15t = 8"
  }
 },
 "src": {
  "indulás": 35,
  "út hossza": 36,
  "Dani sebessége": 37,
  "Réka sebessége": 38,
  "Réka késése": 39,
  "tippek": 56,
  "Dani előnye": 70,
  "hányszor gyorsabb": 71,
  "táblázat időpontjai": 89,
  "Dani útja": 119,
  "Réka útja": 120,
  "hibás egyenlet": 139,
  "közeledési sebesség": 140,
  "becsült idő": 141,
  "oda-vissza út": 165,
  "oda sebesség": 166,
  "vissza sebesség": 167,
  "átlagsebesség": 168,
  "szembe egyenlet": 181,
  "Dani név": 21,
  "Réka név": 22,
  "otthon": 23,
  "tó": 24,
  "kitalált adat": 25,
  "tippelj": 26,
  "idő tengely": 27,
  "út tengely": 28,
  "utoléri": 29,
  "nem éri utol": 30,
  "együtt indulnak": 31,
  "most": 32,
  "kérdés 1": 47,
  "mit tudunk": 48,
  "indul fejléc": 49,
  "sebesség fejléc": 50,
  "a tipped": 51,
  "talált": 52,
  "nem talált": 53,
  "darab": 64,
  "ismeretlen": 65,
  "előny": 66,
  "itt éri utol": 67,
  "idő fejléc": 79,
  "Dani fejléc": 80,
  "Réka fejléc": 81,
  "előny fejléc": 82,
  "ugyanott": 83,
  "előny felirat": 84,
  "Réka elöl": 85,
  "idő csúszka": 86,
  "Dani csúszka": 95,
  "Réka csúszka": 96,
  "késés csúszka": 97,
  "lejátszás gomb": 98,
  "metszéspont": 99,
  "t jelentése": 107,
  "Dani útja felirat": 108,
  "Réka útja felirat": 109,
  "utoléri ha": 110,
  "zárójelbontás": 111,
  "rendezés": 112,
  "osztás": 113,
  "bal oldal": 114,
  "jobb oldal": 115,
  "t csúszka": 116,
  "hibás cím": 128,
  "helyes cím": 129,
  "egyenletbe": 130,
  "szövegbe": 131,
  "még otthon": 132,
  "ugyanott vannak": 133,
  "elindult": 134,
  "tó előtt": 135,
  "becslés": 136,
  "A város": 149,
  "B város": 150,
  "oda": 151,
  "vissza": 152,
  "megtett út tengely": 153,
  "óra tengely": 154,
  "tévhit": 155,
  "valójában": 156,
  "teljes út": 157,
  "teljes idő": 158,
  "naiv egyenes": 159,
  "átlag egyenes": 160,
  "oda csúszka": 161,
  "vissza csúszka": 162,
  "találkoznak": 176,
  "különbség": 177,
  "összeg": 178,
  "modell kártya": 192,
  "egyenlet kártya": 193,
  "ellenőrzés kártya": 194,
  "vázlat": 195,
  "táblázat": 196,
  "grafikon": 197,
  "utolérés szabály": 198,
  "szembe szabály": 199,
  "átlag szabály": 200,
  "jelmagyarázat": 201
 }
};
