/* CARVALHO & REYES — application. Classic script, hash router, no modules, no fetch. */
(function () {
  'use strict';

  var S = window.STUDIO_DATA, P = window.Plates, MEDIA = window.MEDIA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var view = $('#view'), hdr = $('#hdr'), ledger = $('#ledger'), curtain = $('#curtain'), curtainL = $('#curtainL');
  var floatEl = $('#float'), floatImg = floatEl.querySelector('img'), cur = $('#cur'), curT = $('.cur-t', cur);
  var menu = $('#menu'), menuBtn = $('#menuBtn'), progEl = $('#prog');
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var isMobile = function () { return window.innerWidth <= 760; };
  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pad(n, l) { n = String(n); while (n.length < (l || 2)) n = '0' + n; return n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- markup helpers ---------- */
  function split(text, mult) {
    var i = 0; mult = mult || 1;
    return String(text).split('\n').map(function (line) {
      return line.split(' ').filter(Boolean).map(function (w) {
        return '<span class="wd">' + Array.from(w).map(function (ch) { return '<span class="ch" style="--i:' + (i++ * mult) + '">' + esc(ch) + '</span>'; }).join('') + '</span>';
      }).join(' ');
    }).join(' <br>');
  }
  function heading(tag, cls, text, label) {
    var plain = String(text).replace(/\n/g, ' ');
    return '<' + tag + ' class="disp lt ' + cls + '" aria-label="' + esc(plain) + '">' +
      (label ? '<span class="lbl-inline paren" aria-hidden="true">' + esc(label) + '</span> ' : '') +
      '<span aria-hidden="true">' + split(text) + '</span></' + tag + '>';
  }
  function plate(id, o) {
    o = o || {};
    return '<div class="plate ' + (o.cls || '') + '"' + (o.manual ? ' data-manual' : '') + (o.attrs ? ' ' + o.attrs : '') + (o.style ? ' style="' + o.style + '"' : '') + '>' +
      '<img data-media="' + id + '" data-ratio="' + (o.ratio || 1.25) + '" alt="" crossorigin="anonymous"></div>';
  }
  var ARR = '<svg viewBox="0 0 16 10"><path d="M0 5h14M10 1l4 4-4 4"/></svg>';
  function ab(label, href, cls, tag) {
    tag = tag || 'a';
    var attr = tag === 'a' ? ' href="' + href + '"' : (tag === 'button' ? ' type="' + (href || 'button') + '"' : '');
    return '<' + tag + ' class="ab ' + (cls || '') + '"' + attr + (cls && cls.indexOf('ab-pill') > -1 ? ' data-mag' : '') + '><span class="ab-t">' + label + '</span><span class="ab-i" aria-hidden="true">' + ARR + ARR + '</span></' + tag + '>';
  }
  function discLabel(p) { return p.disciplines.join(' + '); }
  function counts() {
    var c = { All: S.PROJECTS.length };
    S.DISCIPLINES.forEach(function (d) { c[d] = S.PROJECTS.filter(function (p) { return p.disciplines.indexOf(d) > -1; }).length; });
    return c;
  }
  function filterButtons(attr) {
    var c = counts();
    return ['All'].concat(S.DISCIPLINES).map(function (d, i) {
      return '<button class="ix-btn' + (i ? '' : ' is-on') + '" type="button" ' + attr + '="' + d + '">' + d + '<sup>' + pad(c[d]) + '</sup></button>';
    }).join('');
  }

  /* ---------- clocks ---------- */
  var fmtCache = {};
  function timeParts(tz) {
    var d = new Date(), h, m;
    try {
      if (!fmtCache[tz]) fmtCache[tz] = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', hour12: false, timeZone: tz });
      var s = fmtCache[tz].format(d).replace(/[^\d:]/g, '').split(':');
      h = parseInt(s[0], 10) % 24; m = parseInt(s[1], 10);
    } catch (e) { h = d.getHours(); m = d.getMinutes(); }
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return { h: h, m: m, t: h12 + ':' + pad(m), ap: h < 12 ? 'AM' : 'PM' };
  }
  var lastMin = -1;
  function tickClocks(force) {
    var nowMin = new Date().getMinutes();
    var changed = nowMin !== lastMin; lastMin = nowMin;
    if (!changed && !force) return;
    $$('.clk[data-tz]').forEach(function (el) {
      var t = timeParts(el.getAttribute('data-tz'));
      el.textContent = t.t + ' ' + t.ap;
      if (changed && !force && !RM) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
    });
    $$('.so-city[data-tz]').forEach(updateCity);
  }
  function updateCity(el) {
    var t = timeParts(el.getAttribute('data-tz'));
    $('.so-t', el).textContent = t.t; $('.so-ap', el).textContent = t.ap;
    var hr = t.h + t.m / 60, rise = 6.5, set = 19.5, day = hr >= rise && hr <= set;
    var k = day ? (hr - rise) / (set - rise) : ((hr < rise ? hr + 24 : hr) - set) / (24 - (set - rise));
    var ang = Math.PI - k * Math.PI, cx = 200 + 190 * Math.cos(ang), cy = 200 - 190 * Math.sin(ang);
    var sun = $('.sun', el), trail = $('.trail', el);
    sun.setAttribute('cx', cx.toFixed(1)); sun.setAttribute('cy', cy.toFixed(1));
    sun.classList.toggle('is-night', !day);
    trail.setAttribute('d', 'M10 200 A190 190 0 0 1 ' + cx.toFixed(1) + ' ' + cy.toFixed(1));
    var left = day ? set - hr : (hr < rise ? rise - hr : 24 - hr + rise);
    var lh = Math.floor(left), lm = Math.round((left - lh) * 60);
    $('.so-day', el).textContent = day ? 'Daylight \u2014 ' + lh + 'h ' + pad(lm) + 'm left' : 'After dark \u2014 sunrise in ' + lh + 'h ' + pad(lm) + 'm';
  }

  /* ---------- shared footer ---------- */
  function footer() {
    var st = S.STUDIOS;
    var word = (function () {
      var k = 0;
      function part(t) { return '<span class="wd">' + Array.from(t).map(function (c) { return '<span class="ch" style="--i:' + (k++ * 12) + '">' + esc(c) + '</span>'; }).join('') + '</span>'; }
      return part('CARVALHO') + ' <i>' + part('&') + '</i> ' + part('REYES');
    })();
    return '<footer class="ft">' +
      '<div class="rule"></div>' +
      '<div class="g12 wrap ft-top">' +
      st.map(function (s) {
        return '<div class="ft-col"><span class="cap paren">' + s.city + '</span>' + s.addr.map(function (a) { return '<span class="cap-r">' + esc(a) + '</span>'; }).join('') +
          '<span class="cap-r">Local time <b class="clk num" data-tz="' + s.tz + '">--:--</b></span></div>';
      }).join('') +
      '<div class="ft-col"><span class="cap paren">Index</span><a class="cap-r ul" href="#home">Index</a><a class="cap-r ul" href="#work">Work</a><a class="cap-r ul" href="#about">Studio</a><a class="cap-r ul" href="#journal">Journal</a><a class="cap-r ul" href="#contact">Contact</a></div>' +
      '<div class="ft-col"><span class="cap paren">Write to us</span><a class="ft-mail ul" href="mailto:' + S.EMAIL + '">' + S.EMAIL + '</a><span class="cap-r">New business \u2014 In\u00eas Carvalho</span></div>' +
      '</div>' +
      '<div class="ft-word" aria-label="Carvalho and Reyes"><span class="ft-word-in lt" aria-hidden="true">' + word + '</span></div>' +
      '<div class="wrap"><div class="ft-base"><span class="cap-r">Carvalho &amp; Reyes \u2014 Fictional brand studio template. All projects, clients, and people shown are invented.</span><button class="cap-r ul" type="button" data-top>Back to top</button></div></div>' +
      '</footer>';
  }

  /* ================= TEMPLATES ================= */
  var HS_H = [78, 56, 100, 64, 86, 52, 72, 90];
  var SALON = [
    { c: '1 / span 5', ar: '4 / 5', mt: '0vw', sp: 0.6 },
    { c: '8 / span 4', ar: '1 / 1', mt: '12vw', sp: 1.2 },
    { c: '2 / span 4', ar: '3 / 4', mt: '-2vw', sp: 0.9 },
    { c: '7 / span 6', ar: '5 / 4', mt: '8vw', sp: 0.5 },
    { c: '1 / span 4', ar: '1 / 1', mt: '0vw', sp: 1.1 },
    { c: '6 / span 3', ar: '3 / 4', mt: '14vw', sp: 0.7 },
    { c: '10 / span 3', ar: '4 / 5', mt: '4vw', sp: 1.3 },
    { c: '3 / span 6', ar: '16 / 10', mt: '4vw', sp: 0.8 }
  ];
  var STRIP_AR = ['3 / 4', '4 / 5', '2 / 3', '1 / 1', '3 / 4', '5 / 6', '2 / 3', '4 / 5'];

  var T = {};

  T.home = function () {
    var P8 = S.PROJECTS;
    return '' +
      '<section class="hero">' +
      '<div class="hs"><div class="hs-track" id="hsTrack" style="padding-top:28px">' +
      P8.map(function (p, i) {
        return '<a class="hs-it" href="#case/' + p.slug + '" style="--h:' + HS_H[i] + '%" data-cur="Open">' +
          plate(p.slug + '-a', { style: '--pd:' + (i * 90) + 'ms' }) +
          '<span class="hs-cap cap" style="top:auto;bottom:calc(100% + 8px)">' + pad(i + 1) + ' ' + esc(p.client) + '</span></a>';
      }).join('') +
      '</div></div>' +
      '<div class="hero-txt g12">' +
      heading('h1', 'hero-h', 'Strategy with a\nsense of occasion.', 'Est. 2014') +
      '<div class="hero-side"><p class="st" data-rv>An independent studio for brand strategy, editorial campaigns and digital craft. Twenty-two people between New York and Lisbon.</p>' +
      '<div data-rv>' + ab('See the work', '#work', 'ab-pill') + '</div></div>' +
      '</div></section>' +
      '<div class="rule"></div>' +

      '<section class="ix" id="ix" data-view="salon">' +
      '<div class="ix-head g12 wrap">' +
      heading('h2', 'h2', 'Selected work,\n2022 to now.', 'Index') +
      '<div class="ix-ctrl" data-rv>' +
      '<div class="ix-row ix-views" role="group" aria-label="Layout">' +
      '<button class="ix-btn is-on" type="button" data-v="salon">Salon</button><span class="sep">/</span>' +
      '<button class="ix-btn" type="button" data-v="strip">Strip</button><span class="sep">/</span>' +
      '<button class="ix-btn" type="button" data-v="index">Index</button></div>' +
      '<div class="ix-row ix-filters" role="group" aria-label="Discipline">' + filterButtons('data-f') + '</div>' +
      '</div></div>' +
      '<div class="ix-list" id="ixList">' +
      P8.map(function (p, i) {
        return '<a class="it" href="#case/' + p.slug + '" data-d="' + p.disciplines.join(',') + '" data-media="' + p.slug + '-hero" data-cur="Open">' +
          plate(p.slug + '-hero', { cls: 'it-plate' }) +
          '<span class="it-cap"><span class="it-no">' + pad(i + 1) + '</span><span class="it-client">' + esc(p.client) + '</span>' +
          '<span class="it-title">' + esc(p.title) + '</span><span class="it-disc">' + discLabel(p) + '</span><span class="it-year">' + p.year + '</span></span></a>';
      }).join('') +
      '</div></section>' +

      '<section class="md dark" data-dark id="md">' +
      '<div class="g12 wrap md-grid"><div class="md-left">' +
      heading('h2', 'h2', 'Four movements,\none table.', 'Method') +
      '<div class="md-tabs" role="tablist">' +
      S.METHOD.map(function (m, i) {
        return '<button class="md-tab' + (i ? '' : ' is-on') + '" type="button" role="tab" data-i="' + i + '"><span class="md-tab-n">' + m.n + '</span><span class="md-tab-name">' + m.name + '</span><span class="md-tab-bar"></span></button>';
      }).join('') +
      '</div></div>' +
      '<div class="md-right"><div class="md-stage">' +
      S.METHOD.map(function (m, i) { return plate(m.media, { cls: i ? '' : 'is-on in', manual: true }); }).join('') +
      '</div><div class="md-body" id="mdBody"><p class="st in" data-rv>' + S.METHOD[0].body + '</p></div></div>' +
      '</div></section>' +

      '<section class="tk"><div class="wrap tk-head"><span class="cap paren">On the table this season</span></div>' +
      '<div class="tk-rail" aria-hidden="true">' + S.NOW.concat(S.NOW).map(function (t) { return '<span class="tk-item">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<p class="skip">' + S.NOW.join(', ') + '</p></section>';
  };

  T.work = function () {
    return '' +
      '<section class="wk-head wrap"><div class="g12">' +
      heading('h1', 'mega', 'Eight briefs,\nanswered.', 'Archive') +
      '<p class="st wk-dek" data-rv>Every project here began as a conversation at one of two tables. Filter by discipline or sort by year, and hover a title to bring its plate forward.</p></div>' +
      '<div class="wk-bar" data-rv><div class="ix-row wk-filters" role="group" aria-label="Discipline">' + filterButtons('data-f') + '</div>' +
      '<div class="ix-row wk-sort" role="group" aria-label="Sort"><span class="cap-r" style="color:var(--ink-3)">Sort</span>' +
      '<button class="ix-btn is-on" type="button" data-s="new">Newest</button><button class="ix-btn" type="button" data-s="old">Oldest</button><button class="ix-btn" type="button" data-s="az">A\u2013Z</button></div></div>' +
      '</section>' +
      '<section class="wk-split g12 wrap">' +
      '<div class="wk-sticky"><div class="wk-stage">' +
      S.PROJECTS.map(function (p, i) { return plate(p.slug + '-hero', { cls: i ? '' : 'is-on in', manual: true, attrs: 'data-slug="' + p.slug + '"' }); }).join('') +
      '</div><div class="wk-stage-cap"><span class="cap num" id="wkN">01 / 08</span><span class="cap-r" id="wkC"></span></div></div>' +
      '<div class="wk-list" id="wkList">' +
      S.PROJECTS.map(function (p, i) {
        return '<a class="wk-row" href="#case/' + p.slug + '" data-slug="' + p.slug + '" data-d="' + p.disciplines.join(',') + '" data-y="' + p.year + '" data-i="' + i + '" data-cur="Read">' +
          plate(p.slug + '-hero') +
          '<span class="wk-row-n">' + pad(i + 1) + '</span><span class="wk-row-b"><span class="cap">' + esc(p.client) + '</span>' +
          '<span class="wk-row-t">' + esc(p.title) + '</span>' +
          '<span class="wk-row-m"><span class="cap-r">' + discLabel(p) + '</span><span class="cap-r">' + esc(p.city) + '</span><span class="cap-r num">' + p.year + '</span>' + (p.deep ? '<span class="cap-r" style="color:var(--ink-3)">Long read</span>' : '') + '</span>' +
          ab(p.deep ? 'Read the case' : 'See the project', '', '', 'span') + '</span></a>';
      }).join('') +
      '</div></section>';
  };

  function caseHead(p, idx) {
    var meta = [['Client', p.client + ', ' + p.city]].concat(Object.keys(p.meta).map(function (k) { return [k, p.meta[k]]; }));
    return '<section class="cs-head wrap"><div class="g12">' + heading('h1', 'mega', p.title, 'Case ' + pad(idx + 1) + ' \u2014 ' + p.year) + '</div>' +
      '<div class="cs-meta g12" data-rv>' + meta.map(function (m) { return '<div><span class="cap">' + m[0] + '</span><span class="cap-r">' + esc(m[1]) + '</span></div>'; }).join('') + '</div></section>' +
      '<div class="cs-hero" id="csHero">' + plate(p.slug + '-banner', { ratio: 0.56 }) + '</div>' +
      '<section class="cs-dek g12 wrap"><a class="cs-back cap ul" href="#work">\u2190 All work</a><p class="st" data-rv>' + esc(p.dek) + '</p></section>';
  }
  function caseNext(idx) {
    var n = S.PROJECTS[(idx + 1) % S.PROJECTS.length];
    return '<a class="cs-next" href="#case/' + n.slug + '" data-cur="Next" data-float="' + n.slug + '-hero">' +
      '<span class="cap paren">Next case</span><span class="disp mega lt" style="display:block" aria-label="' + esc(n.title) + '"><span aria-hidden="true">' + split(n.title) + '</span></span>' +
      '<span class="cap-r" style="display:block;margin-top:3vh">' + esc(n.client) + ' \u2014 ' + n.year + '</span></a>';
  }
  function outcome(o) {
    return '<span class="disp mega"><span data-count="' + o.n + '">0</span><sub>' + (o.unit || '') + '</sub></span>';
  }

  T['case'] = function (r) {
    var p = r.p, idx = S.PROJECTS.indexOf(p), s = p.slug;
    if (!p.deep) {
      return caseHead(p, idx) +
        '<section class="cs-sum g12 wrap"><span class="cap paren">In short</span><p data-rv>' + esc(p.summary) + '</p></section>' +
        '<section class="cs-sum-pair g12 wrap">' + plate(s + '-cs1', { ratio: 0.8 }) + plate(s + '-b', { ratio: 1.25 }) + '</section>' +
        '<section class="wrap"><div class="cs-one g12">' + outcome(p.outcomes[0]) + '<span class="cap">' + esc(p.outcomes[0].label) + '</span></div></section>' +
        caseNext(idx);
    }
    var ch = p.chapters;
    function chapter(i, afterMedia) {
      var c = ch[i];
      return '<article class="cs-ch" id="ch-' + i + '" data-ch="' + i + '"><span class="cap paren">' + ROMAN[i] + ' \u2014 ' + c.label + '</span>' +
        heading('h2', 'h2', c.title) +
        '<div class="cs-cols" data-rv>' + c.body.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' +
        (afterMedia || '') +
        (c.threeCol ? '<div class="cs-cols-3" data-rv>' + c.threeCol.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' : '') +
        (c.twoCol ? '<div class="cs-cols" data-rv>' + c.twoCol.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' : '') +
        '</article>';
    }
    return caseHead(p, idx) +
      '<section class="cs-body g12 wrap">' +
      '<aside class="cs-rail" aria-label="Chapters"><div class="cs-rail-line"><span id="railP"></span></div><div><span class="cap paren" style="display:block;margin-bottom:16px">Chapters</span><ol>' +
      ch.map(function (c, i) { return '<li><button class="cap-r" type="button" data-go="' + i + '">' + ROMAN[i] + '. ' + c.label + '</button></li>'; }).join('') +
      '</ol></div></aside>' +
      '<div class="cs-content" id="csContent">' +
      chapter(0) + chapter(1) +
      '<div class="cs-pair">' + plate(s + '-cs1', { ratio: 1.25 }) + plate(s + '-b', { ratio: 1.33 }) + '</div>' +
      chapter(2, '<figure class="cs-wide">' + plate(s + '-c', { ratio: 0.625 }) + '<figcaption class="cs-figcap cap-r">' + esc(MEDIA[s + '-c'].alt) + '</figcaption></figure>') +
      chapter(3) +
      '</div></section>' +
      '<section class="cs-quote">' + heading('blockquote', 'h1', '\u201c' + p.quote.text + '\u201d') + '<span class="cap-r" data-rv>' + esc(p.quote.by) + '</span></section>' +
      '<section class="wrap"><div class="cs-out g12">' + p.outcomes.map(function (o) { return '<div>' + outcome(o) + '<span class="cap">' + esc(o.label) + '</span></div>'; }).join('') + '</div></section>' +
      '<section class="cs-credits g12 wrap"><span class="cap paren">Credits</span><ul>' + p.credits.map(function (c) { return '<li class="cap-r">' + esc(c) + '</li>'; }).join('') + '</ul></section>' +
      caseNext(idx);
  };

  var MAN = ['Carvalho & Reyes is a studio of twenty-two people', { m: 's-room' }, 'working from two long tables, one on Crosby Street and one in Bairro Alto.', { m: 's-sea' },
    'We help hotels, makers, publishers and the occasional distillery', { m: 's-pots' }, 'find the one sentence they were already living by,', { m: 's-stems' },
    'then build everything around it: slowly, by hand, and for as long as it takes.'];

  T.about = function () {
    var man = MAN.map(function (t) {
      if (typeof t === 'object') return '<span class="inl" aria-hidden="true"><img data-media="' + t.m + '" data-ratio="0.55" alt="" crossorigin="anonymous"></span>';
      return t.split(' ').map(function (w) { return '<span class="mw">' + esc(w) + '</span>'; }).join(' ');
    }).join(' ');
    var ny = S.PEOPLE.filter(function (p) { return p.city === 'New York'; }).length;
    var PR = [['1 / span 1', '2 / span 9'], ['4 / span 1', '5 / span 8'], ['2 / span 1', '3 / span 9'], ['6 / span 1', '7 / span 6'], ['1 / span 1', '2 / span 10']];
    return '' +
      '<section class="so-open wrap"><p class="so-man" id="man">' + man + '</p></section>' +

      '<section class="so-ppl"><div class="so-ppl-head g12 wrap">' + heading('h2', 'h2', 'The people\nat the table.') +
      '<div class="ix-row so-filters" role="group" aria-label="City" data-rv>' +
      '<button class="ix-btn is-on" type="button" data-c="All">All<sup>' + pad(S.PEOPLE.length) + '</sup></button>' +
      '<button class="ix-btn" type="button" data-c="New York">New York<sup>' + pad(ny) + '</sup></button>' +
      '<button class="ix-btn" type="button" data-c="Lisbon">Lisbon<sup>' + pad(S.PEOPLE.length - ny) + '</sup></button></div></div>' +
      '<div class="so-list" id="soList">' +
      S.PEOPLE.map(function (p, i) {
        return '<div class="so-row" data-c="' + p.city + '" data-float="p-' + i + '"><span class="cap-r num">' + pad(i + 1) + '</span>' + plate('p-' + i) +
          '<span class="so-row-name">' + esc(p.name) + '</span><span class="cap-r">' + esc(p.role) + '</span><span class="cap-r so-row-city">' + p.city + '</span></div>';
      }).join('') +
      '</div><p class="cap-r wrap" style="margin-top:22px;color:var(--ink-2)">Plus twelve designers, writers, producers and developers across both studios.</p></section>' +

      '<section class="so-cities dark" data-dark><div class="wrap" style="margin-bottom:9vh">' + heading('h2', 'h2', 'Two cities,\nfive hours apart.') + '</div>' +
      '<div class="so-cities-grid">' +
      S.STUDIOS.map(function (s) {
        return '<div class="so-city" data-tz="' + s.tz + '"><span class="cap paren">' + s.city + '</span>' +
          '<div class="so-time"><span class="so-t">--:--</span><small class="so-ap">--</small></div>' +
          '<svg class="so-arc" viewBox="0 0 400 210" aria-hidden="true"><path class="arc" d="M10 200 A190 190 0 0 1 390 200"/><path class="trail" d="M10 200"/><line class="hz" x1="0" y1="200" x2="400" y2="200"/><circle class="sun" r="7" cx="10" cy="200"/></svg>' +
          '<span class="cap so-day">\u2014</span><span class="cap-r">' + s.addr.map(esc).join('<br>') + '</span></div>';
      }).join('') +
      '</div></section>' +

      '<section class="so-pr"><div class="wrap" style="margin-bottom:9vh"><span class="cap paren">Five things we hold to</span></div>' +
      S.PRINCIPLES.map(function (pr, i) {
        return '<div class="so-pr-row" style="--nc:' + PR[i][0] + ';--tc:' + PR[i][1] + '"><span class="cap paren">' + pr.n + '</span>' + heading('p', 'h1', pr.text) + '</div>';
      }).join('') + '</section>' +

      '<section class="so-cl"><div class="g12 wrap"><span class="cap paren" style="grid-column:1 / span 4">In good company</span>' +
      '<p class="st" style="grid-column:7 / span 6;margin:0" data-rv>A partial list of the people who have trusted us with their names, from 2014 to now.</p></div>' +
      '<div class="so-cl-grid">' + S.CLIENTS.map(function (c) { return '<span class="cap-r">' + esc(c) + '</span>'; }).join('') + '</div></section>';
  };

  T.contact = function () {
    function chips(group, list, multi) {
      return '<span class="ct-chips" data-group="' + group + '"' + (multi ? ' data-multi="1"' : '') + '>' +
        list.map(function (c) { return '<button class="ct-chip" type="button" aria-pressed="false" data-v="' + esc(c) + '">' + esc(c) + '</button>'; }).join('<span class="ct-slash">/</span>') + '</span>';
    }
    return '' +
      '<section class="ct-head wrap">' +
      '<form class="ct-form" id="ctForm" novalidate data-rv>' +
      '<span class="lbl-inline paren">Dear Studio</span> Hello Carvalho &amp; Reyes, my name is ' +
      '<input class="ct-in" name="name" placeholder="your name" autocomplete="name" aria-label="Your name"> and I look after ' +
      '<input class="ct-in" name="role" placeholder="what you do" aria-label="Your role"> at ' +
      '<input class="ct-in" name="company" placeholder="your company" autocomplete="organization" aria-label="Company">. ' +
      'We are hoping you can help with ' + chips('help', ['brand strategy', 'a campaign', 'an identity', 'a digital product'], true) +
      ', with a budget somewhere around ' + chips('budget', ['under $60k', '$60\u2013150k', '$150k or more']) +
      ', ideally starting ' + chips('start', ['this season', 'next season', 'when it is right']) + '. ' +
      'In short: <input class="ct-in" name="brief" placeholder="a short note on the brief" aria-label="Brief">. ' +
      'The best way to reach me is <input class="ct-in" type="email" name="email" placeholder="your email" autocomplete="email" aria-label="Email">.' +
      '<span class="ct-measure" id="ctMeasure" aria-hidden="true"></span>' +
      '<span class="ct-actions" style="display:flex">' + ab('Seal and send', 'submit', 'ab-pill', 'button') +
      '<span class="cap-r" style="max-width:30em">We reply within two working days, from whichever city is awake.</span></span>' +
      '<span class="ct-err cap" id="ctErr" role="alert" style="display:block;margin-top:18px"></span>' +
      '</form>' +
      '<div class="ct-done" id="ctDone" aria-live="polite"></div>' +
      '</section>' +

      '<section class="wrap"><div class="ct-studios g12">' +
      S.STUDIOS.map(function (s) {
        return '<div class="ct-studio"><span class="cap paren">' + s.short + '</span><span class="disp h3">' + s.city + '</span>' +
          s.addr.map(function (a) { return '<span class="cap-r">' + esc(a) + '</span>'; }).join('') +
          '<a class="cap-r ul" style="width:max-content" href="tel:' + s.phone.replace(/\s/g, '') + '">' + s.phone + '</a>' +
          '<span class="cap-r ct-studio-time">Local time <b class="clk" data-tz="' + s.tz + '">--:--</b></span></div>';
      }).join('') +
      '<div class="ct-studio"><span class="cap paren">Press &amp; careers</span><span class="disp h3">Elsewhere</span>' +
      '<a class="cap-r ul" style="width:max-content" href="mailto:' + S.EMAIL + '">' + S.EMAIL + '</a><span class="cap-r">Portfolios welcome. We read them slowly.</span></div>' +
      '</div></section>' +

      '<section class="ct-faq"><div class="wrap ct-faq-head">' + heading('h2', 'h2', 'Before you write.', 'Notes') + '</div>' +
      '<div class="ct-faq-list">' +
      S.FAQ.map(function (f, i) {
        return '<div class="qa"><button class="qa-q" type="button" aria-expanded="false"><span class="cap num">' + pad(i + 1) + '</span><span class="disp h3">' + esc(f.q) + '</span><span class="qa-plus" aria-hidden="true"></span></button>' +
          '<div class="qa-a"><div><p>' + esc(f.a) + '</p></div></div></div>';
      }).join('') +
      '</div></section>';
  };

  T.journal = function (r) {
    var list = S.JOURNAL || [];
    var topics = ['All', 'Strategy', 'Photography', 'Material', 'Craft'];
    var active = r.slug ? list.filter(function (x) { return x.slug === r.slug; })[0] : null;
    if (active) {
      var idx = list.indexOf(active);
      var next = list[(idx + 1) % list.length];
      return '' +
        '<section class="jn-read wrap">' +
        '<div class="jn-read-bar"><a class="cap ul" href="#journal">\u2190 All dispatches</a><span class="cap-r">' + esc(active.city) + ' \u2014 ' + esc(active.date) + ' \u00b7 ' + active.readMin + ' min read</span></div>' +
        '<div class="g12 jn-read-head">' +
        '<div class="jn-read-title">' + heading('h1', 'h1', active.title, 'No. ' + active.n + ' \u2014 ' + active.topic) + '</div>' +
        '<p class="st jn-read-dek" data-rv>' + esc(active.dek) + '</p>' +
        '</div>' +
        '<div class="jn-read-hero">' + plate(active.media, { ratio: 0.56 }) + '</div>' +
        '<div class="g12 jn-read-body">' +
        '<aside class="jn-read-meta"><span class="cap">Written by</span><span class="cap-r">' + esc(active.author) + '</span><span class="cap" style="margin-top:16px">Desk</span><span class="cap-r">' + esc(active.city) + '</span><span class="cap" style="margin-top:16px">Filed under</span><span class="cap-r">' + esc(active.topic) + '</span></aside>' +
        '<div class="jn-read-prose" data-rv>' +
        '<p class="jn-lead">' + esc(active.body[0]) + '</p>' +
        '<blockquote class="jn-quote disp h2">\u201c' + esc(active.pullQuote) + '\u201d</blockquote>' +
        active.body.slice(1).map(function (para) { return '<p>' + esc(para) + '</p>'; }).join('') +
        '</div></div>' +
        '<div class="rule"></div>' +
        '<a class="jn-next" href="#journal/' + next.slug + '" data-cur="(Read)">' +
        '<span class="cap paren">Next dispatch</span><span class="disp h2">' + esc(next.title) + '</span>' +
        '<span class="cap-r">' + esc(next.author) + ' \u2014 ' + esc(next.city) + ', ' + esc(next.date) + '</span></a>' +
        '</section>';
    }
    var lead = list[0];
    return '' +
      '<section class="jn-head wrap"><div class="g12">' +
      heading('h1', 'mega', 'Notes from\ntwo tables.', 'Journal') +
      '<p class="st jn-dek" data-rv>Occasional dispatches on brand strategy, daylight photography, paper stocks, and the quiet mechanics of craft between New York and Lisbon.</p></div>' +
      '<div class="wk-bar" data-rv><div class="ix-row jn-filters" role="group" aria-label="Topic">' +
      topics.map(function (t, i) {
        var cnt = t === 'All' ? list.length : list.filter(function (x) { return x.topic === t; }).length;
        return '<button class="ix-btn' + (i ? '' : ' is-on') + '" type="button" data-jt="' + t + '">' + t + '<sup>' + pad(cnt) + '</sup></button>';
      }).join('') +
      '</div><span class="cap-r" style="color:var(--ink-2)">New York &amp; Lisbon \u2014 2025</span></div></section>' +
      (lead ? '<section class="jn-feat wrap"><a class="jn-feat-card g12" href="#journal/' + lead.slug + '" data-cur="(Read)">' +
        '<div class="jn-feat-img">' + plate(lead.media, { ratio: 0.72 }) + '</div>' +
        '<div class="jn-feat-txt"><span class="cap paren">Lead essay \u2014 ' + esc(lead.topic) + '</span>' +
        '<h2 class="disp h2">' + esc(lead.title) + '</h2>' +
        '<p class="st">' + esc(lead.dek) + '</p>' +
        '<div class="jn-feat-meta"><span class="cap-r">' + esc(lead.author) + ' \u00b7 ' + esc(lead.city) + '</span><span class="cap-r">' + lead.readMin + ' min read \u2192</span></div></div></a></section>' : '') +
      '<section class="jn-list wrap" id="jnList">' +
      list.map(function (e) {
        return '<a class="jn-row" href="#journal/' + e.slug + '" data-topic="' + esc(e.topic) + '" data-float="' + esc(e.media) + '" data-cur="(Read)">' +
          '<span class="cap-r num">(' + esc(e.n) + ')</span>' +
          '<span class="jn-row-t disp h3">' + esc(e.title) + '</span>' +
          '<span class="cap-r">' + esc(e.topic) + '</span>' +
          '<span class="cap-r">' + esc(e.city) + '</span>' +
          '<span class="cap-r num">' + e.readMin + ' min</span>' +
          '</a>';
      }).join('') +
      '</section>';
  };

  /* ================= ROUTER ================= */
  function parse() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    if (!h || h === 'home') return { name: 'home' };
    if (h === 'work') return { name: 'work' };
    if (h === 'about' || h === 'studio') return { name: 'about' };
    if (h === 'journal') return { name: 'journal' };
    var jm = h.match(/^journal\/([\w-]+)$/);
    if (jm) return { name: 'journal', slug: jm[1] };
    if (h === 'contact') return { name: 'contact' };
    var m = h.match(/^case\/([\w-]+)$/);
    if (m) {
      var p = S.PROJECTS.filter(function (x) { return x.slug === m[1]; })[0];
      return p ? { name: 'case', p: p } : { name: 'work' };
    }
    return null;
  }
  function routeLabel(r) {
    if (r.name === 'home') return ['Index', 'Carvalho & Reyes'];
    if (r.name === 'work') return ['Archive', 'The work'];
    if (r.name === 'about') return ['Studio', 'Two tables'];
    if (r.name === 'journal') return ['Journal', r.slug ? 'Dispatch' : 'Notes'];
    if (r.name === 'contact') return ['Contact', 'Dear Studio'];
    return ['Case ' + pad(S.PROJECTS.indexOf(r.p) + 1), r.p.client];
  }
  function routeTitle(r) {
    var l = r.name === 'case' ? r.p.client + ' \u2014 ' + r.p.title : { home: 'Brand Strategy, Editorial Campaigns & Digital Craft', work: 'Work', about: 'Studio', journal: 'Journal', contact: 'Contact' }[r.name];
    return 'CARVALHO & REYES \u2014 ' + l;
  }

  var hooks = [], cleanups = [], darkEls = [], curRoute = null, revealIO = null;
  var INIT = {};

  function mount(r) {
    cleanups.forEach(function (f) { try { f(); } catch (e) { /* noop */ } });
    cleanups = []; hooks = []; setHover(null);
    curRoute = r;
    view.innerHTML = T[r.name](r) + footer();
    document.title = routeTitle(r);
    document.body.setAttribute('data-route', r.name);
    $$('[data-nav]').forEach(function (a) {
      var n = a.getAttribute('data-nav');
      a.classList.toggle('is-on', n === r.name || (n === 'work' && r.name === 'case'));
    });
    window.scrollTo(0, 0);
    darkEls = $$('[data-dark]', view);
    P.hydrate(view);
    if (INIT[r.name]) INIT[r.name](r);
    initCommon();
    tickClocks(true);
    forceHooks = true;
  }

  function startReveals() {
    if (revealIO) revealIO.disconnect();
    var els = $$('.lt, [data-rv], .plate, .rule, [data-count]', view).filter(function (el) { return !el.hasAttribute('data-manual') && !el.classList.contains('in'); });
    if (RM || !('IntersectionObserver' in window)) { els.forEach(inEl); return; }
    revealIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { inEl(e.target); revealIO.unobserve(e.target); } });
    }, { rootMargin: '0px 0px 0px 0px', threshold: 0 });
    els.forEach(function (el) { revealIO.observe(el); });
  }
  function inEl(el) {
    el.classList.add('in');
    if (el.hasAttribute('data-count')) countUp(el);
  }
  function countUp(el) {
    var n = +el.getAttribute('data-count');
    var fmt = function (v) { return v >= 1000 ? v.toLocaleString('en-US') : String(v); };
    if (RM) { el.textContent = fmt(n); return; }
    var t0 = performance.now(), D = 1600;
    (function f(t) {
      var k = Math.min(1, (t - t0) / D), e = k < 0.5 ? 16 * Math.pow(k, 5) : 1 - Math.pow(-2 * k + 2, 5) / 2;
      el.textContent = fmt(Math.round(n * e));
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }

  var first = true, busy = false, pending = false;
  function go() {
    var r = parse();
    if (!r) {
      if (!first) return;
      r = { name: 'home' };
    }
    closeMenu();
    if (first) {
      first = false;
      mount(r);
      if (RM) { curtain.className = 'curtain'; document.body.classList.remove('is-loading'); startReveals(); return; }
      curtainL.innerHTML = '<span class="disp lt" id="cLt">' + split('Carvalho & Reyes') + '</span>';
      requestAnimationFrame(function () { var c = $('#cLt'); if (c) c.classList.add('in'); });
      setTimeout(function () {
        curtain.classList.add('anim-out');
        document.body.classList.remove('is-loading');
        setTimeout(startReveals, 140);
        setTimeout(function () { curtain.className = 'curtain'; }, 940);
      }, 760);
      return;
    }
    if (busy) { pending = true; return; }
    if (RM) { mount(r); startReveals(); return; }
    busy = true;
    var lab = routeLabel(r);
    curtainL.innerHTML = '<span class="disp lt" id="cLt"><span class="lbl-inline paren">' + esc(lab[0]) + '</span> ' + split(lab[1]) + '</span>';
    curtain.className = 'curtain';
    void curtain.offsetWidth;
    curtain.classList.add('anim-in');
    requestAnimationFrame(function () { var c = $('#cLt'); if (c) c.classList.add('in'); });
    setTimeout(function () {
      mount(r);
      setTimeout(function () {
        curtain.classList.add('anim-out');
        setTimeout(startReveals, 140);
        setTimeout(function () {
          curtain.className = 'curtain'; busy = false;
          if (pending) { pending = false; var nr = parse(); if (nr && (nr.name !== curRoute.name || nr.p !== curRoute.p || nr.slug !== curRoute.slug)) go(); }
        }, 940);
      }, 240);
    }, 920);
  }

  /* ================= COMMON BEHAVIOUR ================= */
  function initCommon() {
    var topBtn = $('[data-top]', view);
    if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); });
  }

  /* ---------- hover: cursor label, floating preview, magnetic ---------- */
  var hoverEl = null, curOn = false, floatOn = false;
  var mx = window.innerWidth / 2, my = window.innerHeight / 2, cx = mx, cy = my, fx = mx, fy = my;

  function resetMag(el) {
    if (!el) return;
    var pl = $('.plate', el); if (!pl) return;
    pl.classList.remove('zoom');
    var img = $('img', pl); if (img) { img.style.removeProperty('--mx'); img.style.removeProperty('--my'); }
  }
  function setHover(el) {
    if (el === hoverEl) return;
    resetMag(hoverEl);
    hoverEl = el;
    if (!el || !FINE) { cur.classList.remove('is-on'); floatEl.classList.remove('is-on'); curOn = floatOn = false; return; }
    var ix = el.closest('.ix');
    var indexMode = ix && ix.getAttribute('data-view') === 'index' && el.classList.contains('it');
    var fl = indexMode ? el.getAttribute('data-media') : el.getAttribute('data-float');
    if (fl) {
      floatImg.src = P.render(fl, 1.25);
      if (!floatOn) { fx = mx; fy = my; }
      floatEl.classList.add('is-on'); floatOn = true;
    } else { floatEl.classList.remove('is-on'); floatOn = false; }
    var lab = el.getAttribute('data-cur');
    if (lab && !indexMode) {
      curT.textContent = lab;
      cur.classList.toggle('on-dark', !!el.closest('[data-dark]'));
      if (!curOn) { cx = mx; cy = my; }
      cur.classList.add('is-on'); curOn = true;
    } else { cur.classList.remove('is-on'); curOn = false; }
    if (!indexMode && (el.classList.contains('it') || el.classList.contains('hs-it'))) { var pl = $('.plate', el); if (pl) pl.classList.add('zoom'); }
  }
  document.addEventListener('pointerover', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-cur],[data-float]') : null;
    setHover(t);
  });
  document.addEventListener('pointerleave', function () { setHover(null); });
  var magEl = null;
  document.addEventListener('pointermove', function (e) {
    mx = e.clientX; my = e.clientY;
    if (hoverEl && FINE && (hoverEl.classList.contains('it') || hoverEl.classList.contains('hs-it'))) {
      var ix = hoverEl.closest('.ix');
      if (!(ix && ix.getAttribute('data-view') === 'index')) {
        var pl = $('.plate', hoverEl), img = pl && $('img', pl);
        if (img) {
          var r = pl.getBoundingClientRect();
          var dx = clamp((mx - (r.left + r.width / 2)) / r.width, -0.5, 0.5), dy = clamp((my - (r.top + r.height / 2)) / r.height, -0.5, 0.5);
          img.style.setProperty('--mx', (dx * 20).toFixed(1) + 'px'); img.style.setProperty('--my', (dy * 20).toFixed(1) + 'px');
        }
      }
    }
    var m = e.target && e.target.closest ? e.target.closest('[data-mag]') : null;
    if (magEl && magEl !== m) { magEl.style.transform = ''; magEl = null; }
    if (m && FINE) {
      magEl = m;
      var rr = m.getBoundingClientRect();
      m.style.transform = 'translate3d(' + ((mx - rr.left - rr.width / 2) * 0.22).toFixed(1) + 'px,' + ((my - rr.top - rr.height / 2) * 0.32).toFixed(1) + 'px,0)';
    }
  }, { passive: true });

  /* ---------- frame loop ---------- */
  var lastY = -1, forceHooks = true;
  function frame() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (y !== lastY || forceHooks) {
      lastY = y; forceHooks = false;
      var vh = window.innerHeight;
      // header / ledger polarity
      var hd = false, ld = false;
      for (var i = 0; i < darkEls.length; i++) {
        var r = darkEls[i].getBoundingClientRect();
        if (r.top <= 30 && r.bottom >= 30) hd = true;
        if (r.top <= vh - 22 && r.bottom >= vh - 22) ld = true;
      }
      hdr.classList.toggle('on-dark', hd || menu.classList.contains('is-open'));
      ledger.classList.toggle('on-dark', ld);
      var ftEl = $('.ft', view);
      ledger.classList.toggle('is-hidden', !!(ftEl && ftEl.getBoundingClientRect().top < vh - 16));
      var max = Math.max(1, document.documentElement.scrollHeight - vh);
      progEl.textContent = pad(Math.round(clamp(y / max, 0, 1) * 100), 3);
      for (var k = 0; k < hooks.length; k++) hooks[k](y, vh);
    }
    if (curOn) { cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22; cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)'; }
    if (floatOn) {
      fx += (mx - fx) * 0.14; fy += (my - fy) * 0.14;
      var fw = floatEl.offsetWidth, fh = floatEl.offsetHeight;
      var x = fx + 32, yy = fy - fh / 2;
      if (x + fw > window.innerWidth - 12) x = fx - fw - 32;
      yy = clamp(yy, 12, window.innerHeight - fh - 12);
      floatEl.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + yy.toFixed(1) + 'px,0)';
    }
    requestAnimationFrame(frame);
  }
  window.addEventListener('resize', function () { forceHooks = true; });

  /* ---------- FLIP ---------- */
  function flip(groups, mutate, opts) {
    opts = opts || {};
    var all = [];
    groups.forEach(function (g) { g.els.forEach(function (el, i) { all.push({ el: el, scale: g.scale, i: i, f: el.getBoundingClientRect() }); }); });
    mutate();
    if (RM) return;
    var dur = opts.dur || 1000, st = opts.stagger == null ? 18 : opts.stagger;
    all.forEach(function (o) {
      var el = o.el;
      if (el.offsetParent === null && getComputedStyle(el).position !== 'fixed') { o.skip = true; return; }
      var l = el.getBoundingClientRect(), f = o.f;
      if (!f.width || !f.height || !l.width || !l.height) { o.skip = true; return; }
      var dx = f.left - l.left, dy = f.top - l.top;
      var sx = o.scale ? f.width / l.width : 1, sy = o.scale ? f.height / l.height : 1;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01) { o.skip = true; return; }
      el.style.transition = 'none';
      el.style.transformOrigin = '0 0';
      el.style.transform = 'translate3d(' + dx + 'px,' + dy + 'px,0) scale(' + sx + ',' + sy + ')';
    });
    void document.body.offsetWidth;
    all.forEach(function (o) {
      if (o.skip) return;
      o.el.style.transition = 'transform ' + dur + 'ms cubic-bezier(.84,0,.16,1) ' + (o.i * st) + 'ms';
      o.el.style.transform = '';
    });
    setTimeout(function () {
      all.forEach(function (o) { o.el.style.transition = ''; o.el.style.transformOrigin = ''; o.el.style.transform = ''; });
    }, dur + all.length * st + 60);
  }
  function anchored(section, fn) {
    var t0 = section.getBoundingClientRect().top;
    fn();
    var t1 = section.getBoundingClientRect().top;
    if (Math.abs(t1 - t0) > 1) window.scrollBy(0, t1 - t0);
  }

  /* ================= ROUTE INITIALISERS ================= */
  INIT.home = function () {
    var track = $('#hsTrack');
    hooks.push(function (y) { if (!isMobile()) track.style.transform = 'translate3d(' + (-y * 0.42).toFixed(1) + 'px,0,0)'; });

    var ix = $('#ix'), list = $('#ixList'), items = $$('.it', list);
    var state = { v: 'salon', f: 'All' };
    function visible() { return items.filter(function (it) { return !it.classList.contains('is-hidden'); }); }
    function layout() {
      visible().forEach(function (it, i) {
        var s = SALON[i % SALON.length];
        it.style.setProperty('--c', s.c); it.style.setProperty('--ar', s.ar); it.style.setProperty('--mt', s.mt);
        it.style.setProperty('--mmt', i % 2 ? '16vw' : '0vw'); it.style.setProperty('--mar', i % 2 ? '3 / 4' : '4 / 5');
        it.style.setProperty('--sar', STRIP_AR[i % STRIP_AR.length]);
        it.setAttribute('data-sp', s.sp);
      });
    }
    layout();
    function groups(vis) {
      return [
        { els: vis.map(function (it) { return $('.it-plate', it); }), scale: true },
        { els: vis.map(function (it) { return $('.it-title', it); }), scale: false },
        { els: vis.map(function (it) { return $('.it-client', it); }), scale: false }
      ];
    }
    function setView(v) {
      if (v === state.v) return;
      state.v = v;
      $$('.ix-views .ix-btn', ix).forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-v') === v); });
      var vis = visible();
      setHover(null);
      flip(groups(vis), function () {
        anchored(ix, function () {
          ix.setAttribute('data-view', v);
          list.scrollLeft = 0;
          vis.forEach(function (it) { it.classList.remove('is-fresh'); void it.offsetWidth; it.classList.add('is-fresh'); });
          $$('.it-plate img', list).forEach(function (img) { img.style.removeProperty('--py'); });
        });
      });
      // reveal any plate that is now on screen (strip/index)
      setTimeout(function () { visible().forEach(function (it) { var p = $('.it-plate', it); if (!p.classList.contains('in')) { var r = p.getBoundingClientRect(); if (r.top < window.innerHeight && r.bottom > 0 && r.left < window.innerWidth) p.classList.add('in'); } }); }, 60);
      forceHooks = true;
    }
    var filterTimer = null;
    cleanups.push(function () { clearTimeout(filterTimer); });
    function setFilter(f) {
      if (f === state.f) return;
      state.f = f;
      clearTimeout(filterTimer);
      $$('.ix-filters .ix-btn', ix).forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-f') === f); });
      var match = function (it) { return f === 'All' || it.getAttribute('data-d').split(',').indexOf(f) > -1; };
      items.forEach(function (it) { if (match(it)) it.classList.remove('is-out'); });
      var leaving = items.filter(function (it) { return !it.classList.contains('is-hidden') && !match(it); });
      var entering = items.filter(function (it) { return it.classList.contains('is-hidden') && match(it); });
      leaving.forEach(function (it) { it.classList.add('is-out'); });
      setHover(null);
      filterTimer = setTimeout(function () {
        if (state.f !== f) return;
        var stay = visible().filter(function (it) { return leaving.indexOf(it) < 0; });
        flip(groups(stay), function () {
          anchored(ix, function () {
            leaving.forEach(function (it) { it.classList.add('is-hidden'); it.classList.remove('is-out'); });
            entering.forEach(function (it) { it.classList.remove('is-hidden'); var p = $('.it-plate', it); p.classList.remove('in'); it.style.opacity = '0'; });
            layout();
          });
        });
        entering.forEach(function (it, i) {
          setTimeout(function () {
            if (state.f !== f) return;
            it.style.transition = 'opacity 600ms cubic-bezier(.65,.07,.075,.95)'; it.style.opacity = '1';
            var p = $('.it-plate', it); P.paint($('img', p)); p.classList.add('in');
            setTimeout(function () { it.style.transition = ''; it.style.opacity = ''; }, 700);
          }, 380 + i * 90);
        });
        forceHooks = true;
      }, leaving.length ? 320 : 0);
    }
    ix.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-v')) setView(b.getAttribute('data-v'));
      if (b.hasAttribute('data-f')) setFilter(b.getAttribute('data-f'));
    });
    // strip view: reveal plates as the row scrolls horizontally
    list.addEventListener('scroll', function () {
      if (state.v !== 'strip') return;
      visible().forEach(function (it) { var p = $('.it-plate', it); if (!p.classList.contains('in')) { var r = p.getBoundingClientRect(); if (r.left < window.innerWidth) { P.paint($('img', p)); p.classList.add('in'); } } });
    }, { passive: true });
    // salon parallax
    hooks.push(function (y, vh) {
      if (state.v !== 'salon' || RM) return;
      visible().forEach(function (it) {
        var p = $('.it-plate', it), r = p.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var prog = (r.top + r.height / 2 - vh / 2) / vh;
        var amp = Math.min(r.height * 0.05, 30);
        $('img', p).style.setProperty('--py', clamp(-prog * amp * 2 * (+it.getAttribute('data-sp') || 1), -amp, amp).toFixed(1) + 'px');
      });
    });

    // method tabs (auto-advance on bar completion)
    var md = $('#md'), tabs = $$('.md-tab', md), plates = $$('.md-stage .plate', md), body = $('#mdBody'), curTab = 0;
    function setTab(i) {
      if (i === curTab) return;
      var prev = curTab; curTab = i;
      tabs.forEach(function (t, k) { t.classList.remove('is-on'); t.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
      void md.offsetWidth;
      tabs[i].classList.add('is-on');
      plates.forEach(function (p, k) { p.classList.remove('is-prev'); if (k !== i && k !== prev) p.classList.remove('is-on'); });
      plates[prev].classList.remove('is-on'); plates[prev].classList.add('is-prev');
      P.paint($('img', plates[i]));
      plates[i].classList.add('is-on', 'in');
      setTimeout(function () { plates[prev].classList.remove('is-prev'); }, 1000);
      body.innerHTML = '<p class="st" data-rv>' + S.METHOD[i].body + '</p>';
      requestAnimationFrame(function () { requestAnimationFrame(function () { var p = $('p', body); if (p) p.classList.add('in'); }); });
    }
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { setTab(k); });
      if (!RM) $('.md-tab-bar', t).addEventListener('animationend', function () { if (t.classList.contains('is-on')) setTab((k + 1) % tabs.length); });
    });
    md.addEventListener('pointerenter', function () { md.classList.add('is-paused'); });
    md.addEventListener('pointerleave', function () { md.classList.remove('is-paused'); });
    S.METHOD.forEach(function (m) { P.render(m.media, 1.25); });
  };

  INIT.work = function () {
    var list = $('#wkList'), rows = $$('.wk-row', list), stage = $$('.wk-stage .plate'), nEl = $('#wkN'), cEl = $('#wkC');
    var active = null, state = { f: 'All', s: 'new' };
    function vis() { return rows.filter(function (r) { return !r.classList.contains('is-hidden'); }); }
    function setActive(slug) {
      if (slug === active) return;
      var prev = active; active = slug;
      rows.forEach(function (r) { r.classList.toggle('is-on', r.getAttribute('data-slug') === slug); });
      list.classList.add('has-active');
      stage.forEach(function (p) {
        var s = p.getAttribute('data-slug');
        p.classList.remove('is-prev');
        if (s === prev) { p.classList.remove('is-on'); p.classList.add('is-prev'); }
        else if (s !== slug) p.classList.remove('is-on');
      });
      var on = stage.filter(function (p) { return p.getAttribute('data-slug') === slug; })[0];
      if (on) { P.paint($('img', on)); on.classList.add('is-on', 'in'); }
      var v = vis(), idx = v.map(function (r) { return r.getAttribute('data-slug'); }).indexOf(slug);
      var p = S.PROJECTS.filter(function (x) { return x.slug === slug; })[0];
      nEl.textContent = pad(idx + 1) + ' / ' + pad(v.length);
      cEl.textContent = p.client + ' \u2014 ' + p.year;
    }
    setActive(rows[0].getAttribute('data-slug'));
    rows.forEach(function (r) { r.addEventListener('pointerenter', function () { if (!isMobile()) setActive(r.getAttribute('data-slug')); }); });
    hooks.push(function (y, vh) {
      if (isMobile()) return;
      var best = null, bd = 1e9;
      vis().forEach(function (r) {
        var b = r.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - vh * 0.45);
        if (d < bd) { bd = d; best = r; }
      });
      if (best && y > 40) setActive(best.getAttribute('data-slug'));
    });
    function apply() {
      var match = function (r) { return state.f === 'All' || r.getAttribute('data-d').split(',').indexOf(state.f) > -1; };
      var order = rows.slice().sort(function (a, b) {
        if (state.s === 'az') return $('.wk-row-t', a).textContent.localeCompare($('.wk-row-t', b).textContent);
        var d = (+b.getAttribute('data-y')) - (+a.getAttribute('data-y'));
        if (state.s === 'old') d = -d;
        return d || ((+a.getAttribute('data-i')) - (+b.getAttribute('data-i')));
      });
      flip([{ els: vis(), scale: false }], function () {
        order.forEach(function (r) { list.appendChild(r); r.classList.toggle('is-hidden', !match(r)); });
        rows = order;
      }, { dur: 1000, stagger: 24 });
      var first = vis()[0];
      active = null;
      if (first) setActive(first.getAttribute('data-slug'));
      forceHooks = true;
    }
    $('.wk-bar').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-f')) { state.f = b.getAttribute('data-f'); $$('.wk-filters .ix-btn').forEach(function (x) { x.classList.toggle('is-on', x === b); }); }
      if (b.hasAttribute('data-s')) { state.s = b.getAttribute('data-s'); $$('.wk-sort .ix-btn').forEach(function (x) { x.classList.toggle('is-on', x === b); }); }
      apply();
    });
  };

  INIT['case'] = function (r) {
    var hero = $('#csHero .plate'), img = hero && $('img', hero);
    hooks.push(function (y, vh) {
      if (!img || RM) return;
      var b = hero.getBoundingClientRect();
      if (b.bottom < 0 || b.top > vh) return;
      var amp = b.height * 0.06;
      img.style.setProperty('--py', clamp((vh / 2 - (b.top + b.height / 2)) * 0.12, -amp, amp).toFixed(1) + 'px');
    });
    if (!r.p.deep) return;
    var content = $('#csContent'), chs = $$('.cs-ch', content), btns = $$('.cs-rail [data-go]'), rail = $('#railP');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var t = chs[+b.getAttribute('data-go')];
        window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 110, behavior: RM ? 'auto' : 'smooth' });
      });
    });
    hooks.push(function (y, vh) {
      var c = content.getBoundingClientRect();
      var p = clamp((vh * 0.4 - c.top) / Math.max(1, c.height), 0, 1);
      rail.style.setProperty('--p', p.toFixed(3));
      var on = 0;
      chs.forEach(function (ch, i) { if (ch.getBoundingClientRect().top < vh * 0.45) on = i; });
      btns.forEach(function (b, i) { b.classList.toggle('is-on', i === on); });
    });
  };

  INIT.about = function () {
    var man = $('#man'), parts = $$('.mw, .inl', man);
    hooks.push(function (y, vh) {
      var line = vh * 0.8;
      for (var i = 0; i < parts.length; i++) {
        var t = parts[i].getBoundingClientRect().top;
        var on = t < line;
        if (on !== parts[i].classList.contains('ink')) {
          parts[i].classList.toggle('ink', on);
          if (on && parts[i].classList.contains('inl')) P.paint($('img', parts[i]));
        }
      }
    });
    var soList = $('#soList'), rows = $$('.so-row', soList), f = 'All';
    $('.so-filters').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var c = b.getAttribute('data-c'); if (c === f) return; f = c;
      $$('.so-filters .ix-btn').forEach(function (x) { x.classList.toggle('is-on', x === b); });
      var match = function (r) { return f === 'All' || r.getAttribute('data-c') === f; };
      var leaving = rows.filter(function (r) { return !r.classList.contains('is-hidden') && !match(r); });
      leaving.forEach(function (r) { r.classList.add('is-out'); });
      setHover(null);
      setTimeout(function () {
        var stay = rows.filter(function (r) { return !r.classList.contains('is-hidden') && leaving.indexOf(r) < 0; });
        flip([{ els: stay, scale: false }], function () {
          rows.forEach(function (r) {
            var m = match(r), was = r.classList.contains('is-hidden');
            r.classList.toggle('is-hidden', !m); r.classList.remove('is-out');
            if (m && was) { r.style.opacity = '0'; requestAnimationFrame(function () { r.style.transition = 'opacity 600ms cubic-bezier(.65,.07,.075,.95) 300ms'; r.style.opacity = '1'; setTimeout(function () { r.style.transition = ''; r.style.opacity = ''; }, 1000); }); }
          });
        }, { stagger: 30 });
      }, leaving.length ? 320 : 0);
    });
    $$('.so-row .plate', soList).forEach(function () {});
  };

  INIT.contact = function () {
    var form = $('#ctForm'), meas = $('#ctMeasure'), err = $('#ctErr'), done = $('#ctDone');
    var inputs = $$('.ct-in', form);
    function fit(inp) {
      meas.textContent = inp.value || inp.placeholder;
      var maxW = Math.max(120, form.clientWidth - 8);
      inp.style.width = Math.min(maxW, meas.offsetWidth + 10) + 'px';
    }
    inputs.forEach(function (inp) {
      fit(inp);
      inp.addEventListener('input', function () { fit(inp); inp.classList.remove('is-err'); });
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { inputs.forEach(fit); });
    var onR = function () { inputs.forEach(fit); };
    window.addEventListener('resize', onR);
    cleanups.push(function () { window.removeEventListener('resize', onR); });
    form.addEventListener('click', function (e) {
      var c = e.target.closest('.ct-chip'); if (!c) return;
      var g = c.parentNode, multi = g.hasAttribute('data-multi');
      if (!multi) $$('.ct-chip', g).forEach(function (x) { if (x !== c) { x.classList.remove('is-on'); x.setAttribute('aria-pressed', 'false'); } });
      var on = !c.classList.contains('is-on');
      c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on ? 'true' : 'false');
      err.textContent = '';
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name, email = form.elements.email, bad = [];
      if (!name.value.trim()) { name.classList.add('is-err'); bad.push('your name'); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { email.classList.add('is-err'); bad.push('an email we can reply to'); }
      if (!$$('[data-group="help"] .ct-chip.is-on', form).length) bad.push('what we can help with');
      if (bad.length) { err.textContent = 'Almost \u2014 we still need ' + bad.join(', ') + '.'; return; }
      var nyH = timeParts('America/New_York').h, lsH = timeParts('Europe/Lisbon').h;
      var awake = (nyH >= 8 && nyH < 20) && (lsH >= 8 && lsH < 20) ? 'both studios' : (lsH >= 8 && lsH < 20 ? 'Lisbon' : 'New York');
      var first = name.value.trim().split(' ')[0];
      form.style.transition = 'opacity 400ms cubic-bezier(.65,.07,.075,.95)'; form.style.opacity = '0';
      setTimeout(function () {
        form.style.display = 'none';
        done.innerHTML = heading('h2', 'h1', 'Thank you, ' + first + '. Your letter is on the table in ' + awake + '.', 'Received') +
          '<p class="st" data-rv style="margin-top:4vh">Expect a reply within two working days. If it is urgent, call the studio that is awake.</p>' +
          '<div data-rv>' + ab('Write another', '', '', 'button') + '</div>';
        done.classList.add('is-on');
        requestAnimationFrame(function () { requestAnimationFrame(function () { $$('.lt, [data-rv]', done).forEach(function (x) { x.classList.add('in'); }); }); });
        $('button', done).addEventListener('click', function () {
          form.reset(); $$('.ct-chip', form).forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-pressed', 'false'); });
          inputs.forEach(fit); done.classList.remove('is-on'); done.innerHTML = '';
          form.style.display = ''; requestAnimationFrame(function () { form.style.opacity = '1'; });
        });
      }, 420);
    });
    $$('.qa').forEach(function (qa) {
      var q = $('.qa-q', qa);
      q.addEventListener('click', function () {
        var open = !qa.classList.contains('is-open');
        qa.classList.toggle('is-open', open); q.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  };

  INIT.journal = function () {
    var btns = $$('.jn-filters [data-jt]', view);
    var rows = $$('#jnList .jn-row', view);
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-jt');
        btns.forEach(function (x) { x.classList.toggle('is-on', x === b); });
        rows.forEach(function (r) {
          r.classList.toggle('is-hidden', t !== 'All' && r.getAttribute('data-topic') !== t);
        });
      });
    });
  };

  /* ---------- menu ---------- */
  function closeMenu() {
    if (!menu.classList.contains('is-open')) return;
    menu.classList.remove('is-open'); menu.setAttribute('aria-hidden', 'true');
    hdr.classList.remove('is-menu');
    menuBtn.setAttribute('aria-expanded', 'false'); $('.hdr-menu-t', menuBtn).textContent = 'Menu';
    forceHooks = true;
  }
  menuBtn.addEventListener('click', function () {
    var open = !menu.classList.contains('is-open');
    if (!open) { closeMenu(); return; }
    menu.classList.add('is-open'); menu.setAttribute('aria-hidden', 'false');
    hdr.classList.add('is-menu');
    menuBtn.setAttribute('aria-expanded', 'true'); $('.hdr-menu-t', menuBtn).textContent = 'Close';
    forceHooks = true;
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setTimeout(closeMenu, 30); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenu(); setHover(null); } });

  /* ---------- boot ---------- */
  window.addEventListener('hashchange', go);
  var clockTimer = setInterval(tickClocks, 1000);
  window.addEventListener('pagehide', function () { clearInterval(clockTimer); });
  go();
  requestAnimationFrame(frame);

  // test hooks for automated verification
  window.__studio = { state: function () { return { route: curRoute && curRoute.name, busy: busy }; } };
})();
