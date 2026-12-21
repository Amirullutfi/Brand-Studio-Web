/* Exact 1-to-1 content-matched Nano Banana 3 editorial photography overrides (zero duplicate files across case studies). */
(function () {
  var BASE = (typeof ASSET_BASE !== 'undefined' ? ASSET_BASE : 'https://www.gstatic.com/aistudio/starter-apps/assets/brand-studio-template/');
  var EXACT = {
    /* 1. The Fennimore (Deep — 6 unique plates: Home Hero Strip, Home/Work Card, Case Banner, Case Pair L/R, Case Wide) */
    "fennimore-hotel-hero": BASE + "fennimore-hotel-hero.jpg",
    "fennimore-hotel-banner": BASE + "fennimore-hotel-banner.jpg",
    "fennimore-hotel-a": BASE + "fennimore-hotel-a.jpg",
    "fennimore-hotel-cs1": BASE + "fennimore-hotel-cs1.jpg",
    "fennimore-hotel-b": BASE + "fennimore-hotel-b.jpg",
    "fennimore-hotel-c": BASE + "fennimore-hotel-c.jpg",

    /* 2. Orla (Deep — 6 unique plates) */
    "orla-swim-hero": BASE + "orla-swim-hero.jpg",
    "orla-swim-banner": BASE + "orla-swim-banner.jpg",
    "orla-swim-a": BASE + "orla-swim-a.jpg",
    "orla-swim-cs1": BASE + "orla-swim-cs1.jpg",
    "orla-swim-b": BASE + "orla-swim-b.jpg",
    "orla-swim-c": BASE + "orla-swim-c.jpg",

    /* 3. Halden (Deep — 6 unique plates) */
    "halden-ceramics-hero": BASE + "halden-ceramics-hero.jpg",
    "halden-ceramics-banner": BASE + "halden-ceramics-banner.jpg",
    "halden-ceramics-a": BASE + "halden-ceramics-a.jpg",
    "halden-ceramics-cs1": BASE + "halden-ceramics-cs1.jpg",
    "halden-ceramics-b": BASE + "halden-ceramics-b.jpg",
    "halden-ceramics-c": BASE + "halden-ceramics-c.jpg",

    /* 4. Atlas Rye (Deep — 6 unique plates) */
    "atlas-rye-hero": BASE + "atlas-rye-hero.jpg",
    "atlas-rye-banner": BASE + "atlas-rye-banner.jpg",
    "atlas-rye-a": BASE + "atlas-rye-a.jpg",
    "atlas-rye-cs1": BASE + "atlas-rye-cs1.jpg",
    "atlas-rye-b": BASE + "atlas-rye-b.jpg",
    "atlas-rye-c": BASE + "atlas-rye-c.jpg",

    /* 5. Mira (Summary — 5 unique plates) */
    "mira-optics-hero": BASE + "mira-optics-hero.jpg",
    "mira-optics-banner": BASE + "mira-optics-banner.jpg",
    "mira-optics-a": BASE + "mira-optics-a.jpg",
    "mira-optics-cs1": BASE + "mira-optics-cs1.jpg",
    "mira-optics-b": BASE + "mira-optics-b.jpg",

    /* 6. Côté Pão (Summary — 5 unique plates) */
    "cote-pao-hero": BASE + "cote-pao-hero.jpg",
    "cote-pao-banner": BASE + "cote-pao-banner.jpg",
    "cote-pao-a": BASE + "cote-pao-a.jpg",
    "cote-pao-cs1": BASE + "cote-pao-cs1.jpg",
    "cote-pao-b": BASE + "cote-pao-b.jpg",

    /* 7. Northbound Press (Summary — 5 unique plates) */
    "northbound-press-hero": BASE + "northbound-press-hero.jpg",
    "northbound-press-banner": BASE + "northbound-press-banner.jpg",
    "northbound-press-a": BASE + "northbound-press-a.jpg",
    "northbound-press-cs1": BASE + "northbound-press-cs1.jpg",
    "northbound-press-b": BASE + "northbound-press-b.jpg",

    /* 8. Vessel (Summary — 5 unique plates) */
    "vessel-health-hero": BASE + "vessel-health-hero.jpg",
    "vessel-health-banner": BASE + "vessel-health-banner.jpg",
    "vessel-health-a": BASE + "vessel-health-a.jpg",
    "vessel-health-cs1": BASE + "vessel-health-cs1.jpg",
    "vessel-health-b": BASE + "vessel-health-b.jpg",

    /* 4 Method Tabs (Listen, Frame, Make, Tend) */
    "m-listen": BASE + "m-listen.jpg",
    "m-frame": BASE + "m-frame.jpg",
    "m-make": BASE + "m-make.jpg",
    "m-tend": BASE + "m-tend.jpg",

    /* Studio Manifesto Inline Plates */
    "s-room": BASE + "s-room.jpg",
    "s-sea": BASE + "s-sea.jpg",
    "s-pots": BASE + "s-pots.jpg",
    "s-stems": BASE + "s-stems.jpg",
    "s-arch": BASE + "s-room.jpg",

    /* 10 Team Portraits (Studio Tab) */
    "p-0": BASE + "p-0.jpg",
    "p-1": BASE + "p-1.jpg",
    "p-2": BASE + "p-2.jpg",
    "p-3": BASE + "p-3.jpg",
    "p-4": BASE + "p-4.jpg",
    "p-5": BASE + "p-5.jpg",
    "p-6": BASE + "p-6.jpg",
    "p-7": BASE + "p-7.jpg",
    "p-8": BASE + "p-8.jpg",
    "p-9": BASE + "p-9.jpg"
  };

  var MEDIA = window.MEDIA;
  if (!MEDIA) return;
  var exactKeys = Object.keys(EXACT);
  for (var i = 0; i < exactKeys.length; i++) {
    var k = exactKeys[i];
    if (!MEDIA[k]) {
      MEDIA[k] = { id: k, bg: "#1a1917", fg: "#f3f1ec", imageUrl: EXACT[k], alt: "" };
    } else {
      MEDIA[k].imageUrl = EXACT[k];
    }
  }
})();
