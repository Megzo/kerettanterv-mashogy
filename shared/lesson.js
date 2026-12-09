/* ───────────────────────────────────────────────────────────────
   Kerettanterv – másképp · közös lecke-motor
   (az iskola/ kísérlet motorja, visszafelé kompatibilis bővítésekkel)
   1920×1080 logikai színpad (vászon + DOM réteg), jobb oldalt
   magyarázó panel, lépésenkénti (fejezetes) animáció.
   v2.3 (karbantartás 2026-12-09): L.tx / L.pill wrap + clamp, figyelmeztetés a 22 px alatti max-zsugorításra, L.has,
   L.lab(k, def) / L.quote(k, def), enterFirst, L.slider({live}), L.qaBox. Minden új képesség opt-in: a régi hívás képe azonos.

   Használat:
     const L = Lesson.create({
       content: window.LESSON_CONTENT,     // ÚJ: a .md-ből generált tartalom (cím, lépésszövegek, feliratok, adatok)
       subject: 'Fizika', title: '…',      // content nélkül kötelező, content mellett elhagyható
       home: false,                        // ÚJ: false → nincs „← tantárgyak” link (alap: 'index.html')
       steps: [
         { title: '…', text: '<p>…</p>',   // content mellett elhagyható: a .md N. lépéséből jön
           settle: 6,                      // ÚJ (opcionális): ennyi mp után nyugalmi az állapot;
                                           //   visszafelé lépve innen indul, a QA ezt fotózza
           enter(L) {}, leave(L) {},       // opcionális
           controls(L) { L.slider({...}); L.button('…', fn); } // opcionális
                                           //   L.slider(...) → {el, input, k, label, set(v, o), get()}:
                                           //   set(v) csak a csúszkát és a kiírást állítja (mint eddig);
                                           //   ÚJ: set(v, {fire: true}) az onInput-ot is hívja
                                           //   ÚJ: L.sliders – az aktuális lépés csúszkái (tömb + L.sliders[k] a k kulcs szerint)
                                           //   ÚJ (v2.3): L.slider({…, live: () => S.x}) – a motor minden képkockán a live()
                                           //   értékéhez igazítja a csúszkát és a kiírást (automatikus animáció alatt is),
                                           //   amíg a felhasználó nem húzza; az onInput-ot nem hívja
         }, …
       ],
       resetCtx: true,  // ÚJ (opcionális, új leckéknek ajánlott): minden képkocka előtt alapállapotba állítja a
                        //   vásznat (globalAlpha, lineCap/Join, dash, shadow, textAlign, font…); alap: ki (régi viselkedés)
       pillB: true,     // ÚJ (v2.2, opcionális, új leckéknek ajánlott): az L.pill figyelembe veszi az o.b-t ('top',
                        //   'bottom', 'alphabetic'); alap: ki – a doboz közepe áll y-on, mint eddig (lásd L.pill)
       enterFirst: true, // ÚJ (v2.3, opcionális, új leckéknek ajánlott): a lépés controls(L)-je az enter(L) UTÁN fut,
                        //   így a csúszka kezdőértéke az enter()-ben visszaállított állapotból jön (alap: ki – a
                        //   controls előbb fut, mint eddig: az enter() felülírhatja a csúszkák mögötti állapotot)
       idle(L) { return true; },  // ÚJ (v2, opcionális): false, amíg egy L.st-hez kötött, de a lépés settle-je után
                        //   is futó átmenet tart (pl. visszalépéskor a settle-től induló kamera-áttűnés). A QA
                        //   a settle-kép előtt képkockánként léptet, amíg true nem lesz (max. 5 mp). A lecke
                        //   képét nem változtatja – csak a QA tudja meg belőle, mikor nyugodt a jelenet.
       init(L) {},     // egyszer, a betűtípusok betöltése után
       draw(L) {},     // minden képkockán
     });

   A draw(L)-ben elérhető:
     L.ctx   2D kontextus, 1920×1080 logikai koordinátákban (a transzformáció már be van állítva)
     L.W, L.H        1920, 1080
     L.VW            1360 — a szabad vizuális terület szélessége (ettől jobbra a panel takar)
     L.t, L.dt       teljes idő / képkocka-idő másodpercben (dt ≤ 0.05)
     L.step          aktuális lépés indexe (0-tól)
     L.st            az aktuális lépésbe lépés óta eltelt másodperc
     L.sp            simított lépés-index (lebegőpontos, kb. 0.6 s alatt követi L.step-et) — kamerához, áttűnéshez
     L.dir           +1 előre, −1 visszafelé léptünk
     L.prog(a, b)    0..1: hol tart L.st az [a, b] másodperc-intervallumban
     L.resetCtx()    ÚJ: a vászon alapállapotba (mint egy friss kontextus) + az alap-transzformáció
     L.layer         DOM réteg a vászon fölött (1920×1080, absolute) — SVG/HTML elemekhez
     L.pointer       {x, y, down, inside} logikai koordinátákban
                     ÚJ: pressed / released – volt-e lenyomás / felengedés az előző képkocka óta (egy képkockán
                     belüli gyors kattintásnál a down már újra false, a pressed mégis true); px, py – az utolsó
                     lenyomás helye; events – [{type: 'down'|'up', x, y, button, ts}] az előző képkocka óta.
                     A főciklus a draw(L) után üríti őket – a draw-ban olvasd (vagy amit a draw hív).
                     ÚJ (v2): ts – az esemény ideje ms-ban (e.timeStamp, a performance.now() időskáláján),
                     képkockánál pontosabb (pl. reakcióidő: ev.ts − az inger megjelenésének performance.now()-ja;
                     L.now = az aktuális képkocka requestAnimationFrame-időbélyege, ugyanezen a skálán).
     L.idle()        ÚJ (v2): true, ha a lecke szerint nincs folyamatban lépéstől független átmenet (lásd a
                     Lesson.create idle opcióját); opció nélkül mindig true. A QA (--det, --back) erre vár.

   ÚJ — tartalom (a .md-ből, lásd leckek/SZERZODES.md):
     L.lab(k)        felirat szövege ('### Feliratok' kulcs → szöveg)
     L.num(k)        adat számértéke ('### Adatok', pl. 0.92)
     L.unit(k)       adat mértékegysége (pl. 'g/cm³')
     L.val(k, d)     adat magyarul formázva egységgel: '0,92 g/cm³' (d: tizedesjegyek, alap: ahogy a .md-ben)
                     ÚJ: ha az adatnak kész szöveges alakja van (s: évszám, dátum, koordináta, tartomány,
                     „kb.” becslés), d nélkül azt adja: 'Kr. e. 753', '1848. március 15.', 'kb. 50–70 ezer fő'
     L.dat(k)        ÚJ: a teljes adat-objektum, pl. {t:'year', v:-753, a:-752, s:'Kr. e. 753', est:true}
                     (a mezőket a tools/build_lesson.py fejléce írja le)
     L.quote(k)      ÚJ (magyar): idézett sor szövege ('### Idézet' kulcs → szöveg, a | sormetszet-jel nélkül)
     ÚJ (v2.3): hiányzó kulcs – L.lab(k), L.quote(k), L.num/val/dat(k) egységesen: leckénként kulcsonként EGY konzolhiba
                     („Hiányzó tartalomkulcs: k” – a QA hibának számolja) + '⟨k⟩' (ill. NaN). Ha a hiány szándékos
                     (nem kötelező felirat): L.has(k) → true/false (konzolhiba nélkül), vagy L.lab(k, def) / L.quote(k, def)
                     → hiányzó kulcsnál csendben a def-et adja.
     L.quoteDat(k)   ÚJ (magyar): {s, syl: szótagszám, v: [a szótagmagok (magánhangzók) indexei s-ben], cut: [szótag
                     a | előtt], ci: [a metszet karakterhelye s-ben], ref: index a content.quoteSrc forráslistába}
   ÚJ — vászon-szöveg (méréssel; a QA és a review mód ebből tudja, hol van felirat):
     L.tx(s, x, y, o)   kiírja s-t; o = {s: px, w: vastagság, f: család, i: dőlt, a: igazítás, b: alapvonal,
                        c: szín, ls: betűköz, max: max. szélesség (fölötte kicsinyít), k: md-kulcs(ok),
                        qa: false → a QA átfedés-vizsgálata kihagyja}. Visszaad: {w, h, x, y} (doboz).
                        ÚJ (v2.3): ha a max miatt 22 px alá zsugorodna, console.warn (szövegenként egyszer; a kép nem
                        változik – a QA ezt eddig is ✗-ként jelezte: „VÁSZON: … px < 22 px”). Opt-in:
                          wrap: W (px) → sortörés szóközön (és \n-en), minden sor ≤ W; ha egy szó maga is hosszabb, az
                            egész blokk arányosan kisebb (mint a max-nál; a wrap mellett a max nem hat). Sorköz: lh (px,
                            alap 1,25 · s). Horgony a b szerint: 'alphabetic'/'top' – az ELSŐ sor áll y-on, 'middle' – a blokk
                            közepe, 'bottom' – az utolsó sor alja. Minden sor külön felirat a QA-nak (ugyanazzal a k-val).
                          clamp: true | margó (px) → a (blokk) doboza a 0–1360 × 0–1080 területen belül marad (eltolja;
                            forgatott vásznon nem hat). Visszaad: {x, y, w, h, n: sorok száma} (az eltolt doboz).
     L.measure(s, o)    ugyanaz rajzolás nélkül → {w, h}
     L.pill(s, x, y, o) szöveghez méretezett lekerekített doboz + szöveg; o.bg, o.bd (keret), o.pad, o.r;
                        o.max: a szöveg max. szélessége – fölötte kicsinyít, és (v2) a doboz szélessége is a
                        kicsinyített szöveghez igazodik (max + 2·pad); a magassága az eredeti méreté marad.
                        y alapból a doboz KÖZEPE, az o.b-t a motor figyelmen kívül hagyja. ÚJ (v2.2, opt-in):
                        Lesson.create({pillB: true}) mellett o.b a függőleges horgony: 'top' (y = a doboz teteje),
                        'bottom' (alja), 'alphabetic' (a szöveg alapvonala, közelítőleg), 'middle' (közép, mint eddig).
                        pillB nélkül a nem 'middle' b-re egyszer console.warn-t ír (a kép nem változik).
                        ÚJ (v2.3, opt-in): wrap, lh, clamp mint az L.tx-nél – a doboz magassága az egysoros magasság +
                        (sorok − 1) · lh; a sorok a doboz a-ja szerint igazodnak (left / center / right); visszaad: {x, y, w, h, n}.
     L.qaBox(x, y, w, h, név, o)  ÚJ (v2.3, opt-in): egy grafikus elem (ikon, blokk, kártya) dobozát bejelenti a QA
                        átfedés-vizsgálatának (az aktuális transzformációval; globalAlpha ≤ 0,04 → kimarad). A QA jelzi, ha egy
                        felirat belelóg, vagy két doboz egymásra csúszik. o.inner: true → a dobozon teljesen belül álló felirat
                        rendben (a doboz saját felirata). Nem rajzol. L.boxes: az utolsó képkocka dobozai.
     L.fonts         {D: Fraunces, B: Bricolage Grotesque, M: JetBrains Mono} — o.f értékei
   ÚJ — U.fmt(v, d)  magyar számformátum: tizedesvessző, valódi mínuszjel (−), 10 000 fölött ezres tagolás
   ÚJ (v2.2) — U.rngh(seed) = U.rng(seed, {mix: true}): seed-keveréssel (a közeli seedek – 1, 2, 3… – első értéke
                     is független; a sima U.rng(seed) xorshiftje ezeknél korrelált, de a régi leckék képe ettől függ,
                     ezért változatlan); U.hash(x) → 32 bites egész (szám vagy szöveg: U.rngh('ion-' + i) is jó)
   ÚJ (v2.1) — U.mix(a, b, t) a "#rrggbb" mellett "rgb()/rgba()" bemenetet is elfogad → egymásba ágyazható
                     (U.mix(U.mix(a, b, t), c, s)); a kimenet "rgb(r,g,b)" marad (átlátszó rgba() bemenetnél "rgba(…)")
   ÚJ — review mód:  ?review az URL-ben vagy a K billentyű → a feliratok és bekezdések fölé mutatva
                     kiírja a Markdown-kulcsot és a sor számát.
   ÚJ — window.__lesson.marks: az utolsó képkocka feliratainak dobozai (a QA olvassa): {s, k, x, y, w, h, px, a, qa, f (font)};
                     forgatott/tükrözött feliratnál x, y, w, h a befoglaló doboz, q a 4 sarok; L.pill-nél (bg/bd)
                     pb a pill doboza (forgatva pq is) – a QA ezekkel nézi az átfedést.
   ─────────────────────────────────────────────────────────────── */
(function () {
  'use strict';
  const W = 1920, H = 1080, VW = 1360;
  const FONTS = { D: 'Fraunces', B: '"Bricolage Grotesque"', M: '"JetBrains Mono"' };

  /* "#rrggbb" | "rgb(r,g,b)" | "rgba(r,g,b,a)" → [r, g, b, a] (U.mix-hez); ismeretlen alaknál NaN-ok, mint eddig */
  function rgbOf(x) {
    x = String(x).trim();
    if (x[0] === '#') { const n = parseInt(x.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255, 1]; }
    const m = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/i.exec(x);
    return m ? [+m[1], +m[2], +m[3], m[4] == null ? 1 : +m[4]] : [NaN, NaN, NaN, 1];
  }
  const U = {
    clamp: (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    lerp: (a, b, t) => a + (b - a) * t,
    map: (v, a, b, c, d) => c + (d - c) * U.clamp((v - a) / (b - a)),
    smooth: (t) => { t = U.clamp(t); return t * t * (3 - 2 * t); },
    inOut: (t) => { t = U.clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    out: (t) => 1 - Math.pow(1 - U.clamp(t), 3),
    in: (t) => Math.pow(U.clamp(t), 3),
    outBack: (t) => { t = U.clamp(t); const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
    outElastic: (t) => { t = U.clamp(t); if (t === 0 || t === 1) return t; return Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (2 * Math.PI) / 3) + 1; },
    /* determinisztikus véletlen: const r = U.rng(42); r() → [0,1)
       ÚJ (v2.2): U.rng(seed, {mix: true}) – a seedet előbb U.hash-sel összekeveri, így a közeli seedek (1, 2, 3…)
       első értékei is függetlenek; o nélkül (vagy mix nélkül) a régi kód fut, bitre azonos sorozattal. */
    rng: (seed, o) => { if (o && o.mix) seed = U.hash(seed); let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; },
    /* ÚJ (v2.2): U.rngh(seed) = U.rng(seed, {mix: true}) – új kódban ezt használd */
    rngh: (seed) => U.rng(seed, { mix: true }),
    /* ÚJ (v2.2): 32 bites seed-hash → egész [0, 2³²): szám (splitmix32-véglegesítő) vagy szöveg (FNV-1a, utána ugyanaz) */
    hash: (x) => {
      let h;
      if (typeof x === 'string') { h = 0x811c9dc5; for (let i = 0; i < x.length; i++) { h ^= x.charCodeAt(i); h = Math.imul(h, 0x01000193); } }
      else h = Math.floor(+x) | 0;
      h = (h + 0x9e3779b9) | 0; h ^= h >>> 16; h = Math.imul(h, 0x21f0aaad); h ^= h >>> 15; h = Math.imul(h, 0x735a2d97); h ^= h >>> 15;
      return h >>> 0;
    },
    /* "#rrggbb" + alfa → rgba() */
    rgba: (hex, a = 1) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; },
    /* két szín keverése: "#rrggbb", vagy (ÚJ, v2.1) "rgb(r,g,b)" / "rgba(r,g,b,a)" – így egymásba ágyazható:
       U.mix(U.mix(a, b, t), c, s). Kimenet: "rgb(r,g,b)", mint eddig; "rgba(r,g,b,a)" csak, ha a kevert alfa < 1
       (azaz egy rgba() bemenet átlátszó). Két "#rrggbb" bemenetnél a régi kód fut, bitre azonos eredménnyel. */
    mix: (h1, h2, t) => {
      if (h1[0] === '#' && h2[0] === '#') { const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16); const c = (s) => Math.round(U.lerp(a >> s & 255, b >> s & 255, U.clamp(t))); return `rgb(${c(16)},${c(8)},${c(0)})`; }
      const A = rgbOf(h1), B = rgbOf(h2), u = U.clamp(t), c = (i) => Math.round(U.lerp(A[i], B[i], u)), al = U.lerp(A[3], B[3], u);
      return al < 1 ? `rgba(${c(0)},${c(1)},${c(2)},${+al.toFixed(3)})` : `rgb(${c(0)},${c(1)},${c(2)})`;
    },
    /* magyar számformátum: U.fmt(-3.14159, 2) → '−3,14'; U.fmt(19300) → '19 300' */
    fmt: (v, d = 0) => {
      const s = Math.abs(v).toFixed(d).split('.'); let i = s[0];
      if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      return (v < 0 && Math.abs(v) >= Math.pow(10, -d) / 2 ? '−' : '') + i + (s[1] ? ',' + s[1] : '');
    },
    TAU: Math.PI * 2,
  };

  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function create(cfg) {
    const C = cfg.content || null;
    const L = {
      W, H, VW, U, cfg, steps: cfg.steps, step: 0, st: 0, sp: 0, t: 0, dt: 0, dir: 1,
      pointer: { x: 0, y: 0, down: false, inside: false, pressed: false, released: false, px: 0, py: 0, events: [] }, scale: 1, fonts: FONTS,
      now: 0,
      content: C, marks: [], review: /[?&]review\b/.test(location.search),
    };
    L.prog = (a, b) => U.clamp((L.st - a) / (b - a));
    L.idle = () => (cfg.idle ? !!cfg.idle(L) : true);
    L.sliders = [];
    const errors = [];
    if (cfg.content === undefined && 'content' in cfg) errors.push('Hiányzik a tartalomfájl (…content.js). Futtasd: python3 tools/build_lesson.py <lecke>.md');
    if (C) {
      cfg.title = cfg.title || C.title; cfg.subject = cfg.subject || C.meta.subject;
      if (C.steps.length !== cfg.steps.length) errors.push(`A .md ${C.steps.length} lépést tartalmaz, a lecke ${cfg.steps.length}-et vár. Futtasd újra a build_lesson.py-t.`);
      cfg.steps.forEach((s, i) => { const cs = C.steps[i]; if (!cs) return; if (s.title == null) s.title = cs.title; if (s.text == null) s.text = cs.html; s.src = cs.line; });
    }
    cfg.steps.forEach((s) => { if (s.title == null) s.title = '⟨cím hiányzik⟩'; });

    // ── tartalom-elérés ──
    const missing = new Set();
    const miss = (k) => { if (!missing.has(k)) { missing.add(k); console.error('Hiányzó tartalomkulcs: ' + k); } };
    // ÚJ (v2.3): L.has(k) – van-e ilyen felirat / adat / idézet (konzolhiba nélkül); L.lab(k, def) / L.quote(k, def):
    // ha a kulcs hiányzik ÉS adsz def-et, csendben azt adja (nem hiba: a lecke maga kezeli a hiányt)
    L.has = (k) => !!C && (C.labels[k] != null || !!(C.data && C.data[k]) || !!(C.quotes && C.quotes[k]));
    L.lab = (k, def) => { const v = C && C.labels[k]; if (v == null) { if (def !== undefined) return def; miss(k); return '⟨' + k + '⟩'; } return v; };
    const dat = (k) => { const v = C && C.data[k]; if (!v) { miss(k); return { v: NaN, u: '', d: 0 }; } return v; };
    L.num = (k) => dat(k).v;
    L.unit = (k) => dat(k).u;
    L.val = (k, d) => { const v = dat(k); if (v.s != null && d == null) return v.s;
      return U.fmt(v.v, d == null ? v.d : d) + (v.u ? (v.u === '°' ? '' : ' ') + v.u : ''); };
    L.dat = (k) => dat(k);
    L.quote = (k, def) => { const q = C && C.quotes && C.quotes[k]; if (!q) { if (def !== undefined) return def; miss(k); return '⟨' + k + '⟩'; } return q.s; };
    L.quoteDat = (k) => { const q = C && C.quotes && C.quotes[k]; if (!q) { miss(k); return { s: '⟨' + k + '⟩', syl: 0, v: [] }; } return q; };
    const srcOf = (k) => (C && C.src && C.src[k]) || 0;

    // ── DOM váz ──
    document.title = cfg.title + ' — ' + cfg.subject;
    const vp = el('div'); vp.id = 'lesson-viewport';
    const stage = el('div'); stage.id = 'lesson-stage';
    const canvas = el('canvas'); canvas.id = 'lesson-canvas';
    const layer = el('div'); layer.id = 'lesson-layer';
    const panel = el('aside'); panel.id = 'lesson-panel';
    panel.innerHTML = `
      <div class="lp-top"><span class="lp-subject"></span><span class="lp-review-badge" hidden>REVIEW</span><a class="lp-home" href="${cfg.home || 'index.html'}"${cfg.home === false ? ' hidden' : ''}>← tantárgyak</a></div>
      <div class="lp-lesson"></div>
      <div class="lp-rule"></div>
      <div class="lp-body" style="display:flex;flex-direction:column;flex:1 1 auto;min-height:0">
        <div class="lp-count"></div>
        <h2 class="lp-title"></h2>
        <div class="lp-text"></div>
        <div class="lp-controls"></div>
      </div>
      <div class="lp-nav">
        <button class="lp-arrow prev" title="Előző (←)">←</button>
        <button class="lp-arrow replay" title="Lépés újrajátszása (R)">↻</button>
        <div class="lp-dots"></div>
        <button class="lp-arrow next" title="Következő (→)">→</button>
      </div>
      <div class="lp-hint"><kbd>←</kbd> <kbd>→</kbd> léptetés · <kbd>R</kbd> újra · <kbd>F</kbd> teljes képernyő</div>`;
    stage.append(canvas, layer, panel); vp.append(stage); document.body.append(vp);
    panel.querySelector('.lp-subject').textContent = cfg.subject;
    const $lesson = panel.querySelector('.lp-lesson'); $lesson.textContent = cfg.title;
    const $count = panel.querySelector('.lp-count'), $title = panel.querySelector('.lp-title'),
      $text = panel.querySelector('.lp-text'), $controls = panel.querySelector('.lp-controls'),
      $dots = panel.querySelector('.lp-dots'), $prev = panel.querySelector('.prev'), $next = panel.querySelector('.next'),
      $body = panel.querySelector('.lp-body'), $badge = panel.querySelector('.lp-review-badge');
    L.stage = stage; L.canvas = canvas; L.layer = layer; L.panel = panel; L.controlsEl = $controls;
    L.ctx = canvas.getContext('2d');
    L.ink = (getComputedStyle(document.body).getPropertyValue('--ink') || '').trim() || '#1c2440';   // L.tx alapszíne
    if (C) { $lesson.dataset.src = C.titleLine; }
    if (errors.length) { const e = el('div'); e.id = 'lesson-error'; e.textContent = errors.join('\n'); stage.append(e); errors.forEach((m) => console.error(m)); }

    cfg.steps.forEach((s, i) => { const d = el('button', 'lp-dot'); d.title = (i + 1) + '. ' + s.title.replace(/<[^>]+>/g, ''); d.onclick = () => L.go(i); $dots.append(d); });

    // ── vezérlő-segédek (a lépés controls(L) függvényéből hívhatók) ──
    L.slider = ({ label, min = 0, max = 1, step = 0.01, value = 0, format = (v) => v, onInput, k, live }) => {
      const w = el('div', 'lp-slider'); const lb = el('label', '', label); const out = el('output');
      if (k) lb.dataset.src = srcOf(k), lb.dataset.key = k;
      const inp = el('input'); inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = value;
      const upd = () => { out.textContent = format(+inp.value); };
      inp.addEventListener('input', () => { upd(); onInput && onInput(+inp.value); });
      upd(); w.append(lb, out, inp); $controls.append(w); reviewTags();
      // set(v): csak a csúszkát és a kiírt értéket állítja (alap, mint eddig); set(v, {fire: true}) az onInput-ot is hívja
      const h = { el: w, input: inp, k: k || null, label,
        set: (v, o) => { inp.value = v; upd(); if (o && o.fire && onInput) onInput(+inp.value); return h; },
        get: () => +inp.value };
      // ÚJ (v2.3): live: () => érték – a motor minden képkockán (a draw után) ehhez igazítja a csúszkát és a kiírást
      // (automatikus animáció alatt), kivéve, amíg a felhasználó húzza; onInput-ot nem hív
      if (typeof live === 'function') h.live = live;
      L.sliders.push(h); if (k) L.sliders[k] = h;
      return h;
    };
    L.button = (label, onClick, k) => {
      let row = $controls.lastElementChild; if (!row || !row.classList.contains('lp-btnrow')) { row = el('div', 'lp-btnrow'); $controls.append(row); }
      const b = el('button', 'lp-btn', label); b.addEventListener('click', () => onClick && onClick(b)); row.append(b);
      if (k) b.dataset.src = srcOf(k), b.dataset.key = k;
      reviewTags(); return b;
    };

    // ── review mód: data-src (sor) / data-key → olvasható címke ──
    function reviewTags() {
      if (!L.review) return;
      const file = (C && C.source) || '';
      panel.querySelectorAll('[data-src]').forEach((e) => {
        const what = e.dataset.key ? 'felirat: ' + e.dataset.key : e === $lesson ? 'cím (# sor)' : e.classList.contains('lp-title') ? 'lépéscím (## sor)' : 'panelszöveg';
        e.dataset.rev = `${what} · ${file} ${e.dataset.src}. sor`;
      });
    }
    const tip = el('div'); tip.id = 'lesson-revtip'; tip.hidden = true; stage.append(tip);
    panel.addEventListener('mouseover', (e) => {
      const t = L.review && e.target.closest && e.target.closest('[data-rev]');
      if (!t) { tip.hidden = true; return; }
      const r = t.getBoundingClientRect(), s0 = stage.getBoundingClientRect(), k = W / s0.width;
      tip.textContent = t.dataset.rev; tip.hidden = false;
      tip.style.left = Math.min((r.left - s0.left) * k, W - tip.offsetWidth - 8) + 'px';
      tip.style.top = Math.max(4, (r.top - s0.top) * k - 36) + 'px';
    });
    panel.addEventListener('mouseleave', () => { tip.hidden = true; });
    L.setReview = (on) => { L.review = !!on; stage.classList.toggle('review', L.review); $badge.hidden = !L.review; reviewTags(); };

    // ── lépésváltás ──
    function render() {
      const s = cfg.steps[L.step], n = cfg.steps.length;
      $count.innerHTML = `<b>${String(L.step + 1).padStart(2, '0')}</b> <span>/ ${String(n).padStart(2, '0')}</span>`;
      $title.innerHTML = s.title; $text.innerHTML = s.text || '';
      if (s.src) $title.dataset.src = s.src; else delete $title.dataset.src;
      $controls.innerHTML = ''; L.sliders = []; if (s.controls && !cfg.enterFirst) s.controls(L);
      $body.classList.remove('lp-anim'); void $body.offsetWidth; $body.classList.add('lp-anim');
      [...$dots.children].forEach((d, i) => { d.classList.toggle('cur', i === L.step); d.classList.toggle('done', i < L.step); });
      $prev.disabled = L.step === 0; $next.disabled = L.step === n - 1;
      reviewTags();
      try { history.replaceState(null, '', location.search + '#' + (L.step + 1)); } catch (e) { /* file:// alatt is megy, de biztos ami biztos */ }
    }
    L.go = (i, force) => {
      i = U.clamp(i, 0, cfg.steps.length - 1); if (i === L.step && !force) return;
      const old = cfg.steps[L.step]; if (old && old.leave && L.started) old.leave(L);
      L.dir = i >= L.step ? 1 : -1; L.prevStep = L.step; L.step = i;
      const s = cfg.steps[i];
      L.st = L.dir < 0 && L.started && s.settle ? s.settle : 0;   // visszafelé: a nyugalmi állapotból
      render(); if (s.enter) s.enter(L);
      // ÚJ (v2.3, opt-in): Lesson.create({enterFirst: true}) – a controls(L) az enter(L) UTÁN fut, így a csúszkák az
      // enter()-ben visszaállított állapotból veszik a kezdőértéküket (alap: a controls előbb fut – régi sorrend)
      if (cfg.enterFirst && s.controls) { s.controls(L); reviewTags(); }
    };
    L.next = () => L.go(L.step + 1); L.prev = () => L.go(L.step - 1);
    L.replay = () => { L.dir = 1; L.go(L.step, true); L.st = 0; };
    $prev.onclick = L.prev; $next.onclick = L.next; panel.querySelector('.replay').onclick = L.replay;

    window.addEventListener('keydown', (e) => {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && e.target.type !== 'range') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); L.next(); }
      else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); L.prev(); }
      else if (k === 'Home') L.go(0); else if (k === 'End') L.go(cfg.steps.length - 1);
      else if (k === 'r' || k === 'R') L.replay();
      else if (k === 'k' || k === 'K') L.setReview(!L.review);
      else if (k === 'f' || k === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); }
      else if (/^[1-9]$/.test(k)) L.go(+k - 1);
      else if (cfg.onKey) cfg.onKey(e, L);
    });

    // ── méretezés (letterbox) + HiDPI vászon ──
    function fit() {
      const s = Math.min(innerWidth / W, innerHeight / H); L.scale = s;
      stage.style.transform = `scale(${s}) translate(-50%, -50%)`;
      const k = U.clamp(s * (window.devicePixelRatio || 1), 1, 2.5);
      const cw = Math.round(W * k), ch = Math.round(H * k);
      if (canvas.width !== cw) { canvas.width = cw; canvas.height = ch; }
      L.k = cw / W;
    }
    window.addEventListener('resize', fit); fit();

    // ── mutató (logikai koordináták) ──
    L.toStage = (e) => { const r = stage.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; };
    stage.addEventListener('pointermove', (e) => { const p = L.toStage(e); L.pointer.x = p.x; L.pointer.y = p.y; L.pointer.inside = true; });
    // pressed / released / events: a két képkocka között történt lenyomás–felengedés sem vész el
    // (a down egy gyors kattintásnál a draw előtt már újra false); a főciklus a draw után üríti őket.
    stage.addEventListener('pointerdown', (e) => {
      const p = L.toStage(e), P = L.pointer; P.x = p.x; P.y = p.y; P.down = true;
      P.pressed = true; P.px = p.x; P.py = p.y; P.events.push({ type: 'down', x: p.x, y: p.y, button: e.button, ts: e.timeStamp });
    });
    window.addEventListener('pointerup', (e) => {
      const P = L.pointer; if (P.down) { const p = L.toStage(e); P.released = true; P.events.push({ type: 'up', x: p.x, y: p.y, button: e.button, ts: e.timeStamp }); }
      P.down = false;
    });
    stage.addEventListener('pointerleave', () => { L.pointer.inside = false; });

    // ── vászon-szöveg mérése, feliratdobozok ──
    let cur = [], pillWarned = false, boxes = [];
    const font = (o) => `${o.i ? 'italic ' : ''}${o.w || 500} ${o.s || 24}px ${o.f || FONTS.B}`;
    // ÚJ (v2.3): figyelmeztetés a konzolon (console.warn; a QA a clamp- és pillB-figyelmeztetést „! MOTOR” sorként listázza), szövegenként egyszer
    const warned = new Set();
    const warnOnce = (key, msg) => { if (warned.has(key) || warned.size > 40) return; warned.add(key); console.warn(msg); };
    const pxScale = () => { const m = L.ctx.getTransform(); return Math.hypot(m.c, m.d) / (L.k || 1); };
    const shrinkWarn = (fn, s, to) => { const px = to * pxScale();
      if (px < 21.5) warnOnce(fn + '\u0000' + s, `${fn}: a max miatt „${s.slice(0, 40)}” ${px.toFixed(1)} px-re zsugorodik (22 px alá) – adj több helyet, rövidítsd a szöveget, vagy kérj sortörést (wrap).`); };
    L.measure = (s, o = {}) => {
      const c = L.ctx; c.font = font(o); c.letterSpacing = o.ls || '0px';
      const w = c.measureText(String(s)).width; c.letterSpacing = '0px'; return { w, h: (o.s || 24) * 1.0 };
    };
    // egysoros kiírás (a régi L.tx törzse, változatlanul) + a max miatti 22 px alatti zsugorításra figyelmeztetés (v2.3)
    function tx1(s, x, y, o) {
      const c = L.ctx; s = String(s);
      if (o.max) { const m = L.measure(s, o).w; if (m > o.max) { o = Object.assign({}, o, { s: (o.s || 24) * o.max / m }); shrinkWarn('L.tx', s, o.s); } }
      const sz = o.s || 24, a = o.a || 'left', b = o.b || 'alphabetic';
      c.font = font(o); c.textAlign = a; c.textBaseline = b; c.letterSpacing = o.ls || '0px';
      c.fillStyle = o.c || L.ink;
      const w = c.measureText(s).width; c.fillText(s, x, y); c.letterSpacing = '0px';
      const x0 = a === 'center' ? x - w / 2 : a === 'right' || a === 'end' ? x - w : x;
      const asc = sz * .74, desc = sz * .24;
      const y0 = b === 'middle' ? y - (asc + desc) / 2 : b === 'top' || b === 'hanging' ? y : b === 'bottom' ? y - asc - desc : y - asc;
      const box = { x: x0, y: y0, w, h: asc + desc };
      const alpha = c.globalAlpha;
      if (alpha > .04 && s.trim()) {
        const m = c.getTransform(), k = L.k || 1;
        const mk = { s, k: o.k || null, x: (m.a * box.x + m.c * box.y + m.e) / k, y: (m.b * box.x + m.d * box.y + m.f) / k,
          w: box.w * Math.hypot(m.a, m.b) / k, h: box.h * Math.hypot(m.c, m.d) / k, px: sz * Math.hypot(m.c, m.d) / k, a: alpha, qa: o.qa !== false,
          f: c.font };   // f: a betűtípus (a QA glifpróbája ebből tudja, melyik család rajzolja)
        if (o.pg) mk.pg = o.pg;                    // v2.3: egy több soros pill sorai (a QA egymás közt nem nézi a pill-takarást)
        if (m.b || m.c || m.a < 0 || m.d < 0) { const q = quad(m, box); Object.assign(mk, aabb(q)); mk.q = q; }   // forgatott/tükrözött: befoglaló doboz + sarkok
        cur.push(mk);
      }
      return box;
    }
    // ── ÚJ (v2.3, opt-in): sortörés (wrap) és a színpadra szorítás (clamp) ──
    // sorokra bontás szóközön (és \n-en) úgy, hogy egy sor ≤ W legyen; ha egy szó maga is hosszabb, az egész blokk
    // betűmérete arányosan kisebb lesz (mint a max-nál, figyelmeztetéssel 22 px alatt) → [sorok, o]
    function wrapLines(s, o, W, fn) {
      const out = [];
      for (const para of String(s).split('\n')) {
        let line = '';
        for (const w of para.split(/ +/)) {
          const t = line ? line + ' ' + w : w;
          if (line && L.measure(t, o).w > W) { out.push(line); line = w; } else line = t;
        }
        out.push(line);
      }
      const mw = Math.max(...out.map((t) => L.measure(t, o).w));
      if (mw > W) { o = Object.assign({}, o, { s: (o.s || 24) * W / mw }); shrinkWarn(fn, String(s), o.s); }
      return [out, o];
    }
    // a doboz (helyi koordinátában) eltolása, hogy a színpad szabad részén (x 0–1360, y 0–1080; margó: a clamp számértéke)
    // belül maradjon; forgatott/tükrözött transzformációnál nem tol (egyszer figyelmeztet). Ha nem fér el, a bal/felső szél nyer.
    function clampShift(box, o) {
      const mg = typeof o.clamp === 'number' ? o.clamp : 0, m = L.ctx.getTransform(), k = L.k || 1;
      if (m.b || m.c || m.a <= 0 || m.d <= 0) { warnOnce('clamp-rot', 'L.tx / L.pill: a clamp forgatott vagy tükrözött vásznon nem hat.'); return [0, 0]; }
      const sx = m.a / k, sy = m.d / k, X = (m.a * box.x + m.e) / k, Y = (m.d * box.y + m.f) / k, Wd = box.w * sx, Ht = box.h * sy;
      const fit = (p, n, lo, hi) => (n > hi - lo || p < lo ? lo - p : p + n > hi ? hi - n - p : 0);
      return [fit(X, Wd, mg, VW - mg) / sx, fit(Y, Ht, mg, H - mg) / sy];
    }
    L.tx = (s, x, y, o = {}) => {
      if (!o.wrap && !o.clamp) return tx1(s, x, y, o);
      // v2.3: wrap: W (px) → több sor, sorköz o.lh (alap 1,25 · s); a horgony a b szerint: 'alphabetic' / 'top' – az
      // ELSŐ sor áll y-on (lefelé folytatódik), 'middle' – a blokk közepe, 'bottom' – az utolsó sor alja. clamp: true |
      // margó px → az egész blokk a 0–1360 × 0–1080 területen belül marad. Visszaad: a blokk doboza {x, y, w, h, n: sorok}.
      let lines = [String(s)], q = Object.assign({}, o, { wrap: undefined, clamp: undefined });
      if (o.wrap) [lines, q] = wrapLines(s, Object.assign({}, q, { max: undefined }), o.wrap === true ? Infinity : o.wrap, 'L.tx');
      else if (q.max) { const m = L.measure(lines[0], q).w; if (m > q.max) { q = Object.assign({}, q, { s: (q.s || 24) * q.max / m }); shrinkWarn('L.tx', lines[0], q.s); } }
      q.max = undefined;
      const sz = q.s || 24, a = q.a || 'left', b = q.b || 'alphabetic', n = lines.length, lh = o.lh || sz * 1.25;
      const w = Math.max(...lines.map((t) => L.measure(t, q).w));
      const asc = sz * .74, desc = sz * .24;
      const first = b === 'middle' ? -(n - 1) * lh / 2 : b === 'bottom' || b === 'ideographic' ? -(n - 1) * lh : 0;   // az 1. sor y-eltolása
      const t0 = b === 'middle' ? -(asc + desc) / 2 : b === 'top' || b === 'hanging' ? 0 : b === 'bottom' ? -asc - desc : -asc;
      const box = { x: a === 'center' ? x - w / 2 : a === 'right' || a === 'end' ? x - w : x, y: y + first + t0, w, h: (n - 1) * lh + asc + desc };
      let dx = 0, dy = 0;
      if (o.clamp) [dx, dy] = clampShift(box, o);
      lines.forEach((t, i) => tx1(t, x + dx, y + dy + first + i * lh, q));
      return { x: box.x + dx, y: box.y + dy, w: box.w, h: box.h, n };
    };
    // a doboz 4 sarka színpad-koordinátában (az aktuális transzformációval)
    function quad(m, b) {
      const k = L.k || 1;
      return [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]]
        .map(([x, y]) => [(m.a * x + m.c * y + m.e) / k, (m.b * x + m.d * y + m.f) / k]);
    }
    function aabb(q) {
      const xs = q.map((p) => p[0]), ys = q.map((p) => p[1]), x = Math.min(...xs), y = Math.min(...ys);
      return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
    }
    let pillId = 0;
    L.pill = (s, x, y, o = {}) => {
      const c = L.ctx, pad = o.pad == null ? 12 : o.pad, sz = o.s || 24, a = o.a || 'left';
      if (o.wrap || o.clamp) return pillX(s, x, y, o, pad, sz, a);
      let m = L.measure(s, o);
      // max: a szöveg kicsinyítése (mint az L.tx-nél) – a doboz a kicsinyített szöveghez igazodik
      if (o.max && m.w > o.max) { o = Object.assign({}, o, { s: sz * o.max / m.w, max: undefined }); m = L.measure(s, o); shrinkWarn('L.pill', String(s), o.s); }
      const w = m.w + pad * 2, h = sz * 1.3 + pad * .8, b = o.b || 'middle';
      // ÚJ (v2.2): b (függőleges horgony) csak Lesson.create({pillB: true}) mellett hat; nélküle a doboz y-ra középre áll (régi)
      if (b !== 'middle' && !cfg.pillB && !pillWarned) { pillWarned = true; console.warn(`L.pill: a b: '${b}' csak Lesson.create({pillB: true}) mellett hat – most a doboz közepe áll y-on.`); }
      const dy = !cfg.pillB || b === 'middle' ? h / 2 : b === 'top' || b === 'hanging' ? 0 : b === 'bottom' || b === 'ideographic' ? h : h / 2 + (o.s || 24) * .27;
      const x0 = a === 'center' ? x - w / 2 : a === 'right' ? x - w : x, y0 = y - dy;
      c.beginPath(); c.roundRect(x0, y0, w, h, o.r == null ? h / 2 : o.r);
      if (o.bg) { c.fillStyle = o.bg; c.fill(); }
      if (o.bd) { c.strokeStyle = o.bd; c.lineWidth = o.bw || 2; c.stroke(); }
      const n0 = cur.length;
      L.tx(s, x0 + pad, y0 + h / 2 + (o.s || 24) * .02, Object.assign({}, o, { a: 'left', b: 'middle' }));
      if (cur.length > n0 && (o.bg || o.bd)) {      // a pill doboza is a QA-ba kerül: ami alatta/rajta van, átfedés
        const mk = cur[cur.length - 1], q = quad(c.getTransform(), { x: x0, y: y0, w, h });
        mk.pb = aabb(q); if (mk.q) mk.pq = q;
      }
      return { x: x0, y: y0, w, h };
    };
    // v2.3: több soros (wrap) és/vagy a színpadra szorított (clamp) pill. A doboz magassága: az egysoros pill magassága +
    // (sorok − 1) · sorköz; a sorok a doboz a-ja szerint igazodnak (left / center / right). A horgony mint az egysorosnál.
    function pillX(s, x, y, o, pad, sz, a) {
      const c = L.ctx;
      let lines = [String(s)], q = Object.assign({}, o, { wrap: undefined, clamp: undefined, max: undefined });
      if (o.wrap) [lines, q] = wrapLines(s, q, o.wrap === true ? Infinity : o.wrap, 'L.pill');
      else if (o.max) { const m = L.measure(lines[0], q).w; if (m > o.max) { q = Object.assign({}, q, { s: sz * o.max / m }); shrinkWarn('L.pill', lines[0], q.s); } }
      const n = lines.length, lh = o.lh || sz * 1.25, h1 = sz * 1.3 + pad * .8;
      const w = Math.max(...lines.map((t) => L.measure(t, q).w)) + pad * 2, h = h1 + (n - 1) * lh, b = o.b || 'middle';
      if (b !== 'middle' && !cfg.pillB && !pillWarned) { pillWarned = true; console.warn(`L.pill: a b: '${b}' csak Lesson.create({pillB: true}) mellett hat – most a doboz közepe áll y-on.`); }
      const dy = !cfg.pillB || b === 'middle' ? h / 2 : b === 'top' || b === 'hanging' ? 0 : b === 'bottom' || b === 'ideographic' ? h : h1 / 2 + sz * .27;
      let x0 = a === 'center' ? x - w / 2 : a === 'right' ? x - w : x, y0 = y - dy;
      if (o.clamp) { const [ex, ey] = clampShift({ x: x0, y: y0, w, h }, o); x0 += ex; y0 += ey; }
      c.beginPath(); c.roundRect(x0, y0, w, h, o.r == null ? h1 / 2 : o.r);
      if (o.bg) { c.fillStyle = o.bg; c.fill(); }
      if (o.bd) { c.strokeStyle = o.bd; c.lineWidth = o.bw || 2; c.stroke(); }
      const pg = n > 1 ? ++pillId : 0, tq = Object.assign({}, q, { a: a === 'center' || a === 'right' ? a : 'left', b: 'middle' }, pg ? { pg } : {});
      const tx = a === 'center' ? x0 + w / 2 : a === 'right' ? x0 + w - pad : x0 + pad;
      const n0 = cur.length;
      lines.forEach((t, i) => L.tx(t, tx, y0 + h / 2 + (i - (n - 1) / 2) * lh + (q.s || 24) * .02, tq));
      if (cur.length > n0 && (o.bg || o.bd)) {
        const qd = quad(c.getTransform(), { x: x0, y: y0, w, h }), pb = aabb(qd);
        for (let i = n0; i < cur.length; i++) { cur[i].pb = pb; if (cur[i].q) cur[i].pq = qd; }
      }
      return { x: x0, y: y0, w, h, n };
    }
    // ÚJ (v2.3, opt-in): grafikus elem (ikon, blokk, kártya) bejelentése a QA átfedés-vizsgálatának:
    // L.qaBox(x, y, w, h, név, {inner: true}) – az aktuális transzformációval és globalAlpha-val. A QA jelzi, ha egy
    // felirat a dobozba lóg, vagy két doboz egymásra csúszik; inner: true → a dobozon TELJESEN belül álló felirat rendben
    // van (a doboz saját felirata), csak a határon átlógó számít. A képet nem változtatja. L.boxes: az utolsó képkocka dobozai.
    L.qaBox = (x, y, w, h, name, o = {}) => {
      const c = L.ctx, alpha = c.globalAlpha;
      if (alpha <= .04) return null;
      const m = c.getTransform(), q = quad(m, { x: Math.min(x, x + w), y: Math.min(y, y + h), w: Math.abs(w), h: Math.abs(h) });
      const bx = Object.assign({ s: String(name || 'doboz'), a: alpha, inner: !!o.inner }, aabb(q));
      if (m.b || m.c) bx.q = q;
      boxes.push(bx);
      return bx;
    };
    L.boxes = [];

    function drawReview() {
      const c = L.ctx; c.save(); c.globalAlpha = 1; c.setTransform(L.k, 0, 0, L.k, 0, 0);
      let hit = null;
      for (const m of L.marks) {
        c.setLineDash([5, 4]); c.lineWidth = 1.5; c.strokeStyle = m.k ? 'rgba(122,60,194,.6)' : 'rgba(200,40,40,.7)';
        c.strokeRect(m.x - 3, m.y - 3, m.w + 6, m.h + 6);
        const p = L.pointer; if (p.inside && p.x >= m.x - 3 && p.x <= m.x + m.w + 3 && p.y >= m.y - 3 && p.y <= m.y + m.h + 3) hit = m;
      }
      c.setLineDash([]);
      if (hit) {
        const ks = hit.k ? [].concat(hit.k) : [], file = (C && C.source) || '';
        const t = ks.length ? ks.map((k) => `${k} · ${file} ${srcOf(k) || '?'}. sor`).join('   |   ') : 'NINCS KULCS — kódban rögzített szöveg';
        c.font = '600 18px ' + FONTS.M; const w = c.measureText(t).width + 20;
        const x = U.clamp(hit.x, 8, W - w - 8), y = hit.y - 40 < 8 ? hit.y + hit.h + 8 : hit.y - 40;
        c.fillStyle = '#7a3cc2'; c.beginPath(); c.roundRect(x, y, w, 32, 7); c.fill();
        c.fillStyle = '#fff'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(t, x + 10, y + 17);
      }
      c.restore();
    }

    // ── vászon-alapállapot (opt-in: Lesson.create({resetCtx: true}) minden képkocka előtt, vagy L.resetCtx()):
    //    az előző képkockáról nem szivárog át semmi (globalAlpha, lineJoin/Cap, setLineDash, shadow*, textAlign,
    //    font, filter, nyitott útvonal…). Alapból KI: a meglévő leckék egy része (tudtán kívül) a szivárgó
    //    lineCap/lineJoin = 'round'-ra támaszkodik – bekapcsolva a képük megváltozna. ──
    function resetCtx(c) {
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.fillStyle = '#000'; c.strokeStyle = '#000';
      c.lineWidth = 1; c.lineCap = 'butt'; c.lineJoin = 'miter'; c.miterLimit = 10; c.setLineDash([]); c.lineDashOffset = 0;
      c.shadowBlur = 0; c.shadowColor = 'rgba(0,0,0,0)'; c.shadowOffsetX = 0; c.shadowOffsetY = 0;
      c.font = '10px sans-serif'; c.textAlign = 'start'; c.textBaseline = 'alphabetic'; c.direction = 'inherit';
      if ('letterSpacing' in c) c.letterSpacing = '0px'; if ('wordSpacing' in c) c.wordSpacing = '0px';
      if ('fontKerning' in c) c.fontKerning = 'auto'; if ('filter' in c) c.filter = 'none';
      c.imageSmoothingEnabled = true; c.beginPath();
    }

    L.resetCtx = () => { resetCtx(L.ctx); L.ctx.setTransform(L.k, 0, 0, L.k, 0, 0); };

    // ── főciklus ──
    let last = 0;
    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; L.now = now;
      L.dt = dt; L.t += dt; L.st += dt;
      L.sp += (L.step - L.sp) * (1 - Math.exp(-dt * 5.5)); if (Math.abs(L.step - L.sp) < 0.0005) L.sp = L.step;
      if (cfg.resetCtx) resetCtx(L.ctx);
      L.ctx.setTransform(L.k, 0, 0, L.k, 0, 0);
      cur = []; boxes = [];
      if (cfg.draw) cfg.draw(L);
      L.marks = cur; L.boxes = boxes;
      for (const h of L.sliders) if (h.live && !h.input.matches(':active')) {   // v2.3: L.slider({live}) – követi az animációt
        const v = h.live(); if (v != null && isFinite(v) && +h.input.value !== +v) h.set(v);
      }
      const P = L.pointer; P.pressed = P.released = false; if (P.events.length) P.events = [];
      if (L.review) drawReview();
      requestAnimationFrame(frame);
    }
    function start() {
      if (cfg.init) cfg.init(L);
      const h = parseInt((location.hash || '').slice(1), 10);
      L.step = -1; L.go(h >= 1 && h <= cfg.steps.length ? h - 1 : 0, true); L.sp = L.step; L.started = true;
      L.setReview(L.review);
      stage.classList.add('ready'); requestAnimationFrame((n) => { last = n; frame(n); });
    }
    const fonts = ['560 40px Fraunces', 'italic 400 40px Fraunces', '400 24px "Bricolage Grotesque"', '700 24px "Bricolage Grotesque"', '500 20px "JetBrains Mono"'];
    const ready = document.fonts && document.fonts.load ? Promise.all(fonts.map((f) => document.fonts.load(f, 'őűÁ'))).catch(() => { }) : Promise.resolve();
    Promise.race([ready, new Promise((r) => setTimeout(r, 2500))]).then(start);

    window.__lesson = L;
    return L;
  }

  window.Lesson = { create, U, W, H, VW, FONTS };
})();
