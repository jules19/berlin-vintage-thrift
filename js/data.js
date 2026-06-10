/* ============================================================
 * Berlin Vintage Walks — content
 * Researched June 2026 from 2024–2026 sources; every shop
 * cross-checked against at least two sources. `status` records
 * the open-status confidence + most recent evidence.
 * Pins are placed to building/block accuracy — follow the
 * street address for the exact door.
 * ============================================================ */
window.WALK_DATA = {

  meta: {
    version: '1.0',
    updated: 'June 2026',
    about: 'A self-guided vintage fashion & thrift expedition through Berlin, built for a serious ' +
      'secondhand hunter and a good walker, visiting in early December. Five walks, one story: ' +
      'how a city that lost its fashion industry, was split in two, and dressed itself from flea ' +
      'markets became Europe’s secondhand capital. Shops were verified open as of mid-2026 — ' +
      'but Berlin shops change hours freely, so re-check your must-visits the week of the trip. ' +
      '✨ marks the lesser-known gems.'
  },

  guideIntro: {
    title: 'A walk is a story with GPS coordinates',
    text: 'Berlin’s secondhand scene isn’t an accident of hipster economics — it is the visible ' +
      'residue of the city’s entire 20th century. Read these short chapters on the U-Bahn between ' +
      'walks; each one is pinned to a place you’ll stand on.'
  },

  /* ----------------------------------------------------------
   * THE WALKS
   * -------------------------------------------------------- */
  clusters: [

    /* ============ WALK 1 — MITTE → PRENZLAUER BERG ============ */
    {
      id: 'mitte',
      name: 'Mitte → Prenzlauer Berg',
      shortName: 'Mitte → P’berg',
      color: '#e8b04b',
      distanceKm: '5.5 km (+2 km optional)',
      timeHint: '4–6 h with shopping',
      start: { station: 'U Weinmeisterstraße (U8)' },
      end: { station: 'U Eberswalder Str. (U2) / S+U Schönhauser Allee' },
      summary: 'From the gallery-curated resale rooms of the old Scheunenviertel — once the sweatshop ' +
        'hinterland of Berlin’s lost fashion empire — up the self-aware catwalk of Kastanienallee ' +
        'to Oderberger Straße, a street that dead-ended at the Wall and now ends at Mauerpark. ' +
        'The most concentrated quality-vintage mile in the city.',
      sundayNote: 'Mon–Sat walk. Every shop here is CLOSED on Sundays (Ladenschluss) — on a Sunday, do the ' +
        '“Sunday Markets” walk instead, which covers this same territory’s flea markets. ' +
        'Tuesday bonus: 20% off 12:00–15:00 at Made in Berlin and PicknWeight.',
      route: [
        [52.5254, 13.4046], [52.5247, 13.4061], [52.5249, 13.4079], [52.5263, 13.4081],
        [52.5273, 13.4060], [52.5266, 13.4047], [52.5283, 13.4015], [52.5296, 13.4012],
        [52.5320, 13.4032], [52.5343, 13.4030], [52.5360, 13.4060], [52.5380, 13.4090],
        [52.5404, 13.4112], [52.5410, 13.4068], [52.5414, 13.4050], [52.5418, 13.4030]
      ],
      stops: [
        {
          id: 'm-made', name: 'Made in Berlin', kind: 'shop', kindLabel: 'Big curated vintage',
          address: 'Neue Schönhauser Str. 19, 10178', lat: 52.5247, lng: 13.4061,
          hours: 'Mon–Sat roughly 12:00–20:00 · Sun closed', price: 'cheap–mid',
          walkNote: '1 min from Weinmeisterstraße U8',
          desc: 'Two floors of 60s–80s gear a minute from the U-Bahn — probably the biggest single vintage ' +
            'floor in Mitte, and the in-cluster outpost of the Kleidermarkt group that has shaped this scene ' +
            'since the 1980s. Famously deep shoe and boot section, which in December is not a small thing. ' +
            'Start here to calibrate your eye (and Berlin prices) before the curated boutiques.',
          tip: 'Tuesday “Happy Hour” 12:00–15:00 = 20% off everything.',
          status: 'high confidence, sources to mid-2026'
        },
        {
          id: 'm-pnw', name: 'PicknWeight Kilo Store', kind: 'kilo', kindLabel: 'Kilo store — pay by weight',
          address: 'Alte Schönhauser Str. 30, 10119 (2nd branch: Münzstr. 19)', lat: 52.5263, lng: 13.4081,
          hours: 'Mon–Sat roughly 12:00–20:00 · Sun closed', price: 'cheap–mid (€/kg tiers)',
          walkNote: 'sister branch around the corner on Münzstr.',
          desc: 'Rails colour-coded by price-per-kilo: Levi’s, band tees, 70s suede, GDR sportswear, all ' +
            'weighed at the till like vegetables. The sport is arbitrage — a featherweight silk scarf costs ' +
            'pennies, a shearling coat will hurt. Check the tag colour BEFORE you fall in love.',
          tip: 'Tuesdays 12:00–15:00: 20% off at this branch. Silk, scarves and slips are the best weight-to-wow ratio in the shop.',
          status: 'high confidence, sources to May 2026'
        },
        {
          id: 'm-mankii', name: 'MANKii Vintage', kind: 'shop', kindLabel: 'Jewel-box vintage & accessories', gem: true,
          address: 'Gormannstr. 16, 10119', lat: 52.5273, lng: 13.4060,
          hours: 'Mon–Sat from ~12:00/12:30 to 18–19:00 · Sun closed',
          hoursNote: 'Hours vary by source — glance at their Instagram before detouring.', price: 'mid',
          desc: 'A tiny, genuinely insider address on quiet Gormannstraße: vintage handbags, costume ' +
            'jewellery and decade-spanning womenswear arranged like a vitrine rather than a warehouse. ' +
            'This is the antidote to the Hackescher Markt crowds two blocks away.',
          tip: 'The handbags and jewellery are the real depth here — hit those first.',
          status: 'medium confidence — listed by visitBerlin & Mit Vergnügen, weaker 2025+ evidence'
        },
        {
          id: 'm-dns', name: 'Das Neue Schwarz', kind: 'resale', kindLabel: 'Designer resale',
          address: 'Mulackstr. 38, 10119', lat: 52.5266, lng: 13.4047,
          hours: 'Mon–Sat roughly 12:00–20:00 · Sun closed', price: 'pricey curated (~30% under retail)',
          desc: 'The Mulackstraße flagship of Berlin designer resale: Margiela, Dries, Issey Miyake, Helmut ' +
            'Lang, Chanel and YSL hung in a stark gallery-like room — “the new black” indeed. True ' +
            'vintage archive mixed with barely-worn recent seasons. If one investment piece comes home ' +
            'from Berlin, statistically it comes from this room.',
          tip: 'Ask what just came in from stylists’ sell-offs — turnover is fast and the best pieces never reach Instagram.',
          status: 'high confidence, sources to Nov 2025'
        },
        {
          id: 'm-rag', name: 'The Rag Trade of the Scheunenviertel', kind: 'story', kindLabel: 'Story stop',
          address: 'Mulackstraße (the street itself)', lat: 52.5268, lng: 13.4035,
          desc: 'Stand on Mulackstraße and listen for the ghost-rattle of sewing machines. These tenements ' +
            'were the sweatshop hinterland of <i>Konfektion</i> — the ready-to-wear industry, roughly half ' +
            'Jewish-owned, that made Berlin the fashion capital of Europe before Paris took the title back.',
          story: 'From the 1830s, Jewish entrepreneurs around Hausvogteiplatz invented standardized, ' +
            'graded-size clothing decades ahead of its time; by the 1920s some 2,700 fashion houses ' +
            'operated around that one square, their coats exported across the world — and much of the ' +
            'actual sewing happened here, in Scheunenviertel courtyards. After 1933 the Nazis destroyed it: ' +
            '~7,000 Jewish fashion firms closed or “Aryanized”, thousands of their people murdered. ' +
            'Today’s designer-resale renaissance on Mulackstraße is, knowingly or not, the rag trade ' +
            'returned to its street. (Epilogue: ride the U2 to Hausvogteiplatz — see the Guide tab.)'
        },
        {
          id: 'm-garments', name: 'Garments Vintage', kind: 'shop', kindLabel: 'Costume-designer vintage',
          address: 'Linienstr. 204, 10119', lat: 52.5283, lng: 13.4015,
          hours: 'Tue–Sat 13:00–18:00 · Sun & Mon closed',
          hoursNote: 'Short hours — time your arrival after 13:00.', price: 'mid–pricey curated',
          desc: 'Run since 2009 by Astrid Lafos and Sandra Keil, two working film costume designers — ' +
            'reportedly around half of current German TV and film productions source wardrobe here. ' +
            'Every piece is chosen with a dramaturg’s eye: clothes that read as a character.',
          tip: 'The accessories cabinet gets the costume designers’ best finds — don’t leave without checking it.',
          status: 'high confidence, sources to 2025'
        },
        {
          id: 'm-casting', name: 'Kastanienallee — the “Castingallee”', kind: 'story', kindLabel: 'Story stop',
          address: 'Kastanienallee, walk Zionskirchplatz → Eberswalder', lat: 52.5377, lng: 13.4085,
          desc: 'Berlin’s most self-aware catwalk. Since the early 2000s locals call it ' +
            '“Castingallee”: the café chairs along the wide pavement are a jury bench for the ' +
            'beautifully dressed. The correct move is to wear this morning’s purchases up the street.',
          story: 'Cabaret artist Rainald Grebe even wrote a song called “Castingallee” in 2007. ' +
            'Heads-up: the street’s famous retro shop Sgt. Peppers (no. 91) has shifted essentially ' +
            'online — window-shop it, don’t bank on it. Coffee break: Zionskirchplatz at the bottom ' +
            'of the street is the locals’ square, lovely in winter light.'
        },
        {
          id: 'm-veb', name: 'VEB Orange', kind: 'shop', kindLabel: 'DDR time capsule',
          address: 'Oderberger Str. 29, 10435', lat: 52.5410, lng: 13.4068,
          hours: 'Mon–Sat roughly 11:00–19:00 · Sun closed', hoursNote: 'CASH ONLY.', price: 'mid (collector-priced, fair)',
          desc: 'Named for the GDR’s “people-owned enterprises”, a walk-in time capsule of ' +
            'socialist design 1950–1980: orange plastic lamps, kitchenware, medals, hats and racks of ' +
            'genuine East German clothing, lovingly arranged by owner Mario Schubert. The physical ' +
            'companion to the DDR-fashion chapter in your Guide tab.',
          tip: 'Bring cash (no cards) and ask about provenance — the owner knows the backstory of nearly everything.',
          status: 'high confidence, sources to May 2026'
        },
        {
          id: 'm-goo', name: 'Goo', kind: 'resale', kindLabel: 'Curated secondhand, modern labels',
          address: 'Oderberger Str. 45, 10435', lat: 52.5413, lng: 13.4052,
          hours: 'Mon–Sat roughly 12:00–20:00 · Sun closed', price: 'mid',
          desc: 'Sister shop to Paul’s Boutique next door, but grown-up: Acne, A.P.C., Comme des ' +
            'Garçons, Barbour, Red Wing — secondhand but recent and in excellent condition. Quietly one ' +
            'of Prenzlauer Berg’s best-value designer racks.',
          status: 'high–medium confidence, sources to Sep 2025'
        },
        {
          id: 'm-pauls', name: 'Paul’s Boutique', kind: 'shop', kindLabel: 'Vintage streetwear institution',
          address: 'Oderberger Str. 47, 10435', lat: 52.5414, lng: 13.4048,
          hours: 'Mon–Sat roughly 12:00–20:00 · Sun closed', price: 'mid',
          desc: 'Twenty-five years of vintage Nike/Adidas walls, used Levi’s and Lee denim, Stüssy, ' +
            'Carhartt and leather jackets stacked to the ceiling — the city’s defining secondhand ' +
            'sneaker shop. Even if streetwear isn’t her thing, the denim and leather sections reward digging.',
          tip: 'The sneaker wall is display-only — ask staff; the real stock is in the back.',
          status: 'high confidence, sources to Apr 2026'
        },
        {
          id: 'm-wall', name: 'Where the Street Hit the Wall', kind: 'story', kindLabel: 'Story stop',
          address: 'Oderberger Str. at Mauerpark', lat: 52.5418, lng: 13.4030,
          desc: 'For 28 years this lovely street simply STOPPED here — cobbles into concrete. The Wall ' +
            'ran across the end of Oderberger Straße; beyond it, the death strip.',
          story: 'After 1989 the strip became Mauerpark — “Wall park” — opened exactly five years ' +
            'after the Wall fell, on 9 November 1994. The gravel slope where border guards once watched is ' +
            'now where Berlin haggles over fur coats every Sunday. If today is Mon–Sat, the park is just a ' +
            'park: walk in anyway, stand on the rise, and picture the square kilometre of silence this used to be.'
        },
        {
          id: 'm-dear', name: 'Dear Second Hand', kind: 'resale', kindLabel: 'Designer resale', gem: true,
          address: 'Stargarder Str. 9, 10437', lat: 52.5470, lng: 13.4160,
          hours: 'Tue–Sat 12:00–18:00 · Sun & Mon closed',
          hoursNote: 'Optional extension — 10 min northeast of Eberswalder Str.', price: 'mid–pricey curated',
          walkNote: 'optional extension leg',
          desc: 'A designer-resale gem on quiet Stargarder Straße: Céline, Lemaire, Loewe, Chanel and ' +
            'premium denim at Prenzlauer Berg-parent prices rather than Mitte-gallery prices. Worth the ' +
            'extra kilometre if the legs agree.',
          status: 'high confidence, sources to May 2026'
        },
        {
          id: 'm-humana-pb', name: 'Humana Schönhauser Allee', kind: 'charity', kindLabel: 'Charity secondhand',
          address: 'Schönhauser Allee 72, 10437', lat: 52.5480, lng: 13.4140,
          hours: 'Mon–Sat 10:00–20:00 · Sun closed', price: 'cheap rummage',
          walkNote: 'optional extension leg · open till 20:00',
          desc: 'The honest, unfussy counterweight to Mitte’s curation: racks of everyday secondhand ' +
            'where patience is the only entry fee. Open to 20:00 — the natural last stop when the ' +
            'boutiques have shut at 18:00 and there’s rummage energy left.',
          status: 'medium-high confidence (Humana’s own shop list, 2025)'
        }
      ]
    },

    /* ============ WALK 2 — FRIEDRICHSHAIN ============ */
    {
      id: 'fhain',
      name: 'Friedrichshain: Boxhagener Kiez',
      shortName: 'Friedrichshain',
      color: '#7fb069',
      distanceKm: '3.5–4 km',
      timeHint: '4–6 h with digging time',
      start: { station: 'U Frankfurter Tor (U5)' },
      end: { station: 'S+U Warschauer Str. / S Ostkreuz' },
      summary: 'Start inside a Stalinist wedding-cake tower that now houses Europe’s largest secondhand ' +
        'department store, then work the dense shop-streets of the Boxhagener Kiez — the best ' +
        'quality-to-price hunting in Berlin — and finish in the graffiti-saturated halls of a ' +
        '19th-century railway works. Best done on a Saturday at full energy.',
      sundayNote: 'Shops Mon–Sat only — but Boxhagener Platz and the RAW-Gelände host Sunday fleas ' +
        '(10 min apart, dealers shuttle between both). Shops Saturday, fleas Sunday.',
      route: [
        [52.5159, 13.4536], [52.5128, 13.4519], [52.5095, 13.4500], [52.5103, 13.4545],
        [52.5113, 13.4560], [52.5110, 13.4580], [52.5107, 13.4596], [52.5101, 13.4606],
        [52.5095, 13.4600], [52.5087, 13.4610], [52.5080, 13.4575], [52.5077, 13.4525],
        [52.5055, 13.4490]
      ],
      stops: [
        {
          id: 'f-tor', name: 'Frankfurter Tor: Workers’ Palaces', kind: 'story', kindLabel: 'Story stop',
          address: 'Frankfurter Tor (the twin towers)', lat: 52.5159, lng: 13.4536,
          desc: 'The twin-domed towers (Hermann Henselmann, 1953–56, domes quoting the Gendarmenmarkt) ' +
            'crown the great Stalinist boulevard built as Stalinallee — tiled “palaces for ' +
            'workers” whose construction crews ignited the 17 June 1953 uprising.',
          story: 'DDR clothing came from state VEB factories in synthetic “Dederon” and “Präsent ' +
            '20”; the style-hungry read <i>Sibylle</i> magazine and sewed their own from its patterns, ' +
            'while the privileged shopped hard-currency Exquisit boutiques. That scarcity culture is why ' +
            'East Berliners became Europe’s great menders, alterers and re-wearers — and why five floors ' +
            'of secondhand now sit, with perfect irony, inside the socialist showpiece itself.'
        },
        {
          id: 'f-humana', name: 'Humana Kaufhaus', kind: 'charity', kindLabel: 'Secondhand department store',
          address: 'Frankfurter Tor 3, 10243', lat: 52.5156, lng: 13.4543,
          hours: 'Mon–Sat 10:00–20:00 · Sun closed', price: 'cheap rummage ↓, mid vintage ↑',
          desc: 'Europe’s largest secondhand department store: five floors stacked inside the DDR tower. ' +
            'Ground floors are everyday secondhand by the metric ton; the prize is the TOP-FLOOR VINTAGE ' +
            'department, sorted by decade, with a leather floor below it (jackets, coats, bags). This is ' +
            'where Berlin stylists pull 70s German workwear, DDR-era dresses and 80s leather by the armful.',
          tip: 'Go straight to the top floor FIRST and work down — resellers pick the vintage floor over early. ' +
            'Watch the rotating percent-off colour-tag system. Weekday mornings are calmest.',
          status: 'high confidence, sources to June 2026'
        },
        {
          id: 'f-buzzer', name: 'Buzzer Berlin', kind: 'shop', kindLabel: 'Curated vintage / upcycling',
          address: 'Warschauer Str. 76, 10243', lat: 52.5128, lng: 13.4519,
          hours: 'Mon–Sat ~12:00–20:00 · Sun closed', price: 'mid',
          desc: 'Independent since 2015 and still gloriously unpolished — eccentric streetwear, ' +
            '80s/90s/Y2K, costume-grade statement pieces and upcycled Berlin designs. The shop for ' +
            'leaving Berlin dressed like Berlin: loud shirts, chunky leather, club-ready oddities.',
          tip: 'Their Instagram @buzzer.berlin previews new drops — DM to reserve a piece before you walk over.',
          status: 'medium-high confidence, 2025–26 listings'
        },
        {
          id: 'f-blank', name: 'Blank Vintage', kind: 'shop', kindLabel: 'Two-speed curated vintage',
          address: 'Warschauer Str. 29, 10243', lat: 52.5095, lng: 13.4500,
          hours: 'Mon–Sat ~12:30–19:00 · Sun closed', price: 'mid front / cheap back',
          desc: 'A clever two-speed shop: handpicked hero pieces — leather, denim, knits — in the front ' +
            'room, and a cheaper dig-through BACK ROOM where the same eye for quality applies at ' +
            'flea-market prices. Built for couples: one browses curated, one rummages.',
          tip: 'Always check the back room — pieces rotate from front to back as they age on the rack.',
          status: 'medium-high confidence, sources to June 2025'
        },
        {
          id: 'f-vvk', name: 'V Vintage Fashion (Kopernikusstr.)', kind: 'shop', kindLabel: 'Curated vintage',
          address: 'Kopernikusstr. 18, 10245', lat: 52.5103, lng: 13.4545,
          hours: 'Mon–Sat ~11:30–19:30 · Sun closed', price: 'mid',
          desc: 'The platonic Berlin vintage shop: Levi’s walls, cowboy boots, Hawaiian shirts with ' +
            'dragon prints, patterned knits, faux-fur coats and a serious vintage leather-jacket rack. ' +
            'Strong 80s/90s depth without Mitte prices.',
          tip: 'Two branches a 3-minute walk apart stock differently — denim/Americana here, coats and knitwear at Grünberger 50. Do both.',
          status: 'medium-high confidence, 2024–25 evidence'
        },
        {
          id: 'f-henri', name: 'Sir Henri', kind: 'shop', kindLabel: 'Old-school Kiez vintage', gem: true,
          address: 'Grünberger Str. 37, 10245', lat: 52.5113, lng: 13.4560,
          hours: 'Mon–Sat, roughly midday–19:30 · Sun closed',
          hoursNote: 'Sources conflict on opening time — assume afternoon-safe.', price: 'mid, negotiable',
          desc: 'A proper old-school Kiez institution for the 60s–80s: original Adidas and Puma track ' +
            'jackets, velvet blazers, and a leather biker-jacket selection that draws collectors. Far ' +
            'less Instagram-famous than the Warschauer Straße shops — the locals’ menswear secret of ' +
            'the cluster (good women’s racks too).',
          tip: 'The owner is approachable — friendly haggling on multi-piece buys works here in a way it doesn’t at the boutiques.',
          status: 'medium confidence, sources to Feb 2025 — glance through the window first'
        },
        {
          id: 'f-vvg', name: 'V Vintage Fashion (Grünberger Str.)', kind: 'shop', kindLabel: 'Curated vintage',
          address: 'Grünberger Str. 50, 10245', lat: 52.5110, lng: 13.4580,
          hours: 'Mon–Sat ~11:30–19:30 · Sun closed', price: 'mid',
          desc: 'The second V Vintage, one block on — this is the coats-and-knitwear branch, which in ' +
            'December is the one that matters. Faux fur, wool overcoats, retro anoraks.',
          status: 'medium-high confidence, 2024–25 evidence'
        },
        {
          id: 'f-salt', name: 'SALT Berlin', kind: 'resale', kindLabel: 'Curated designer secondhand',
          address: 'Grünberger Str. 87, 10245 (at Boxhagener Platz)', lat: 52.5107, lng: 13.4596,
          hours: 'Tue–Fri 13:00–19:00, Sat 12:00–19:00 · Sun & MON closed', price: 'pricey curated, fair for labels',
          desc: 'Run by Ariane and Patrick, who built a decade-long reputation as “Sometimes ' +
            'Coloured” before rebranding and moving to Boxhagener Platz in 2021. Hand-picked COS, ' +
            'Closed, All Saints and true vintage in immaculate condition — the stop for the one perfect ' +
            'winter coat rather than the kilo dig.',
          tip: 'They run a Berlin flea-market blog — ask them in person where they’d hunt this weekend; they know the scene cold.',
          status: 'high confidence, own site active 2025'
        },
        {
          id: 'f-boxi', name: 'Boxhagener Platz — “Boxi”', kind: 'story', kindLabel: 'Story stop · lunch square',
          address: 'Boxhagener Platz, 10245', lat: 52.5101, lng: 13.4606,
          desc: 'Laid out in the 1900s as the green lung of a dense working-class quarter, Boxi survived ' +
            'war, DDR neglect and gentrification to become the Kiez’s living room — and the title star ' +
            'of the 2010 film <i>Boxhagener Platz</i>, set in 1968 East Berlin.',
          story: 'A grandmother courted between market stalls while the Prague Spring crackles on the ' +
            'radio — the film catches exactly the street-trading tradition the Sunday flea continues. ' +
            'Lunch around the square; on Saturdays it hosts the farmers’ market instead.'
        },
        {
          id: 'f-boxiflea', name: 'Flohmarkt am Boxhagener Platz', kind: 'market', kindLabel: 'Flea market — SUNDAYS only',
          address: 'Boxhagener Platz, 10245', lat: 52.5099, lng: 13.4610,
          hours: 'Sun 10:00–18:00, year-round', hoursNote: 'In December: thinner field, earlier pack-up — arrive by 11:00.',
          price: 'cheap rummage · haggle',
          desc: 'The Kiez’s Sunday ritual since the 90s: private sellers clearing Friedrichshain flats ' +
            'means real finds — 50s leather, DDR household kitsch, vinyl, jewellery — between the ' +
            'professional stands. Wrap hands around a Glühwein from the square’s cafés and circle twice.',
          tip: 'Private (non-professional) stalls have the real bargains and the softest haggling. Cash only, small notes.',
          status: 'high confidence — December operation on record'
        },
        {
          id: 'f-soul', name: 'Soul And Style', kind: 'shop', kindLabel: 'Vintage + yoga studio, genuinely', gem: true,
          address: 'Krossener Str. 24, 10245', lat: 52.5095, lng: 13.4600,
          hours: 'Mon–Fri 12:00–20:00, Sat 11:00–20:00 · Sun closed', price: 'mid',
          desc: 'An only-in-Berlin hybrid: a vintage store fused with a yoga studio — “mindfulness ' +
            'and Mode am Boxi”, as the local press put it. Colourful, well-organized 80s/90s racks ' +
            'with a noticeably calm browsing atmosphere. Solidly a locals’ shop; it almost never ' +
            'appears in English listicles.',
          tip: 'Stock moves between branches and their Etsy shop — if a size is missing, ask.',
          status: 'medium-high confidence, 2024–25 evidence'
        },
        {
          id: 'f-motte', name: 'Kleider-Motte', kind: 'charity', kindLabel: 'Neighbourhood secondhand', gem: true,
          address: 'Krossener Str. 29, 10245', lat: 52.5094, lng: 13.4610,
          hours: 'Mon–Fri 11:00–19:00, Sat only 12:00–16:00 · Sun closed',
          hoursNote: 'Short Saturday window — slot it before lunch.', price: 'cheap rummage',
          desc: 'The anti-boutique: a tiny, jumbled neighbourhood secondhand (women & kids) that the ' +
            'Kiez’s actual residents use. Zero curation theater, occasional genuine vintage hiding ' +
            'between the everyday — five minutes that can pay off.',
          status: 'medium confidence — low stakes, it’s en route'
        },
        {
          id: 'f-trash', name: 'Trash-Schick', kind: 'shop', kindLabel: 'The Kiez institution', gem: true,
          address: 'Wühlischstr. 31, 10245', lat: 52.5087, lng: 13.4610,
          hours: 'Mon–Sat 12:00–20:00 · Sun closed', price: 'cheap–mid, famously fair',
          desc: 'Possibly the best quality-to-price ratio in the whole Kiez: retro jackets, MILITARY AND ' +
            'OFFICER’S COATS, quality leather and shoes, dense racks rewarding patience. The name — ' +
            '“trash chic” — is the manifesto: scruffy frontage, serious stock.',
          tip: 'It’s deeper than it looks — work to the back. December is peak season for their wool/military coat wall.',
          status: 'high confidence, sources to March 2026'
        },
        {
          id: 'f-garderobe', name: 'Ma Garderobe', kind: 'shop', kindLabel: 'Quiet wardrobe shop', gem: true,
          address: 'Wühlischstr. 38, 10245', lat: 52.5086, lng: 13.4620,
          hours: 'Mon–Sat ~11:30–19:30 · Sun closed', price: 'mid',
          desc: 'A small, personal wardrobe-shop — the street’s quiet alternative to the bigger names, ' +
            'good for dresses, knits and accessories with a French-leaning eye. Rarely in any ' +
            'English-language guide.',
          tip: 'Next door at no. 24, In/Rotation (sell-or-trade thrift) may have moved to Neukölln — window-check as you pass.',
          status: 'medium confidence — directory evidence only; you’re walking this street anyway'
        },
        {
          id: 'f-raw', name: 'RAW-Gelände', kind: 'story', kindLabel: 'Story stop · evening atmosphere',
          address: 'Revaler Str. 99, 10245', lat: 52.5077, lng: 13.4530,
          desc: 'Opened 1867 as the Royal Prussian Railway Workshop; in the DDR, “RAW Franz ' +
            'Stenzer”, where up to 1,200 workers repaired locomotives. Bombs flattened 80% of it in ' +
            '1944; Deutsche Bahn walked away in 1994.',
          story: 'Squatted by an arts association in 1999, it became clubs (Astra, Cassiopeia), a skate ' +
            'hall, and a climbing wall inside a WWII bunker. Walk through at dusk when the graffiti halls ' +
            'glow — and come back Sunday: the flea market spreads out where the locomotives rolled in.'
        },
        {
          id: 'f-rawflea', name: 'RAW-Flohmarkt', kind: 'market', kindLabel: 'Flea market — SUNDAYS only',
          address: 'RAW-Gelände, Revaler Str. 99, 10245', lat: 52.5074, lng: 13.4520,
          hours: 'Sun ~09:00–17:00', hoursNote: 'Year-round, but winter Sundays occasionally cancel — check @rawflohmarktberlin that morning; go before 14:00.',
          price: 'cheap rummage · haggling expected',
          desc: 'Grittier and less antiques-y than Boxi: clothes, vintage fashion, lamps, leather, ' +
            'oddities and street food between graffiti-saturated industrial halls. Combine with the ' +
            'Boxi flea — 10 minutes apart, and dealers shuttle between both.',
          status: 'high confidence for the market; medium for any single December Sunday'
        }
      ]
    },

    /* ============ WALK 3 — KREUZBERG ============ */
    {
      id: 'xberg',
      name: 'Kreuzberg: Bergmannkiez → SO36',
      shortName: 'Kreuzberg',
      color: '#6fa8dc',
      distanceKm: '4.5 km (U-Bahn hop possible)',
      timeHint: '~3.5 h + digging',
      start: { station: 'U Mehringdamm (U6/U7)' },
      end: { station: 'U Schlesisches Tor (U1/U3)' },
      summary: 'From the pre-war stucco streets of the Bergmannkiez — where broke 1970s students ' +
        'invented Berlin’s secondhand trade — through the courtyard kilo-loft generations knew as ' +
        'Colours, then east along Oranienstraße: punk’s living room, squat history, and shops that ' +
        'still resist polish. UKO closes 16:00 Saturdays — sequence accordingly.',
      sundayNote: 'Mon–Sat walk; everything closed Sundays. The Bergmannkiez → Kottbusser Tor middle ' +
        'leg (~2 km) can be done by U-Bahn (U7→U1) if feet protest.',
      route: [
        [52.4937, 13.3885], [52.4928, 13.3878], [52.4935, 13.3887], [52.4938, 13.3943],
        [52.4936, 13.3953], [52.4948, 13.3918], [52.4965, 13.3990], [52.4985, 13.4105],
        [52.4990, 13.4180], [52.4996, 13.4195], [52.4995, 13.4222], [52.4993, 13.4235],
        [52.4992, 13.4283], [52.4990, 13.4430], [52.5006, 13.4416]
      ],
      stops: [
        {
          id: 'x-lass', name: 'Love at Second Sight', kind: 'shop', kindLabel: 'Rail-rental resale', gem: true,
          address: 'Mehringdamm 81, 10965', lat: 52.4928, lng: 13.3878,
          hours: 'Tue–Fri ~12:00–19:00, Sat 11:00–18:00 · Sun closed', price: 'mid — set by private sellers',
          desc: 'Opened January 2024: locals rent a clothes rail for up to 14 days and sell their own ' +
            'wardrobes, so the stock is literally Kreuzberg’s closets turned inside out — flea-market ' +
            'roulette indoors, real designer pieces surfacing between the high street. Nothing is ' +
            'curated by a buyer, which is exactly why it doesn’t feel like a tourist shop.',
          tip: 'Stock turns over completely every two weeks — if you see something, buy it; it will not be there tomorrow.',
          status: 'high confidence, 2024–25 sources'
        },
        {
          id: 'x-checkpoint', name: 'Checkpoint & Cinema + Humana', kind: 'shop', kindLabel: 'The Mehringdamm double',
          address: 'Mehringdamm 41 & 35, 10961', lat: 52.4935, lng: 13.3887,
          hours: 'Checkpoint Mon–Sat 11:00–19:00 · Humana Mon–Sat 10:00–20:00 · Sun closed',
          price: 'Checkpoint mid · Humana cheap',
          desc: 'Checkpoint & Cinema is a 30+-year family institution — leather jackets, denim, hats and ' +
            'belts floor to ceiling, where Kreuzberg’s old guard still buys its winter coats. Two doors ' +
            'down, the Humana branch is the unglamorous warm-up act: pure rummage luck, occasionally spectacular.',
          tip: 'Checkpoint runs a webshop with in-store pickup — spot something online before the trip and reserve it.',
          status: 'medium-high / high confidence, 2025 sources'
        },
        {
          id: 'x-pnw', name: 'PicknWeight Loft (the old Colours)', kind: 'kilo', kindLabel: 'Kilo store in a backyard loft',
          address: 'Bergmannstr. 102, 1. OG im Hinterhof, 10961', lat: 52.4938, lng: 13.3943,
          hours: 'Mon–Sat 11:00–19:00 · Sun closed', price: 'cheap–mid (€/kg tiers)',
          desc: 'Walk through the courtyard passage and up the stairs into a 1,000 m² industrial loft ' +
            'that generations of Berliners knew as Colours Kleidermarkt — now run by PicknWeight, racks ' +
            'sorted by colour and era, 70s suede to 90s sportswear. The room itself, factory windows ' +
            'over the Hinterhof, is half the experience. (Listicles still send people to “Colours” — ' +
            'it closed; same courtyard, new operator.)',
          tip: 'The “Garage” outlet rails in the back are the cheapest hunting ground in the Bergmannkiez.',
          status: 'high confidence, sources to May 2026'
        },
        {
          id: 'x-marheineke', name: 'Marheinekehalle & the Bergmannkiez', kind: 'story', kindLabel: 'Story stop · lunch hall',
          address: 'Marheinekeplatz, 10961', lat: 52.4936, lng: 13.3953,
          desc: 'The 1890s market hall anchors a Kiez that survived the war largely intact — which is ' +
            'why Bergmannstraße feels like pre-war Berlin, and why broke students furnishing whole lives ' +
            'from junk shops birthed the city’s secondhand trade here in the 1970s.',
          story: 'Detour two blocks south to Chamissoplatz: cobblestones, working gas lanterns and a ' +
            'fully preserved 19th-century square so cinematic that film crews use it as default ' +
            '“Old Berlin”. The market hall (Mon–Sat) is the lunch stop.'
        },
        {
          id: 'x-fajny', name: 'fajny/fajna', kind: 'kilo', kindLabel: 'One-room kilo shop', gem: true,
          address: 'Nostitzstr. 14, 10961', lat: 52.4948, lng: 13.3918,
          hours: 'Tue/Wed/Fri/Sat 13:00–19:00, Thu 13:00–18:00 · Sun & Mon closed', price: 'cheap rummage by the kilo',
          desc: '“Fajny/fajna” is Polish for “cool”, and this side-street kilo shop a block off ' +
            'Bergmannstraße is what PicknWeight was before kilo shopping got franchised: one room, ' +
            'handpicked Polish and German stock, patches and ceramics by the till. The genuine ' +
            'lesser-known gem of the Bergmannkiez.',
          tip: 'New merchandise lands every Friday — a Saturday-morning visit hits the freshest racks of the week.',
          status: 'medium-high confidence, 2025 sources'
        },
        {
          id: 'x-uko', name: 'UKO Fashion', kind: 'charity', kindLabel: 'Daily-changing cheap secondhand',
          address: 'Oranienstr. 201, 10999', lat: 52.4996, lng: 13.4195,
          hours: 'Mon–Fri 11:00–20:00, Sat 11:00–16:00 (short!) · Sun closed',
          hoursNote: 'On Saturdays make it your FIRST afternoon stop, not your last.', price: 'cheap rummage',
          desc: 'A scruffy, beloved Oranienstraße fixture where new secondhand stock arrives daily and ' +
            'prices stay defiantly un-gentrified; regulars report the occasional Prada slipping through ' +
            'at junk-shop prices. Zero curation, maximum luck — the correct way to shop on a street ' +
            'that still resists polish.',
          status: 'medium confidence, ~2024–25 evidence — confirm hours on arrival'
        },
        {
          id: 'x-so36', name: 'SO36 & Rio-Reiser-Platz', kind: 'story', kindLabel: 'Story stop',
          address: 'Oranienstr. 190, 10999', lat: 52.4995, lng: 13.4222,
          desc: 'West Berlin punk’s living room, opened summer 1978 with painter Martin Kippenberger ' +
            'helping run it: Die Tödliche Doris, Einstürzende Neubauten, Die Ärzte and touring Dead ' +
            'Kennedys played here while Bowie and Iggy hung around the scene. The club still operates.',
          story: 'The look invented on this street — shredded leather, safety pins, DIY-stencilled ' +
            'jackets, army surplus dyed black — is the ancestor of half of what’s on Berlin’s vintage ' +
            'racks today. The square just east was renamed Rio-Reiser-Platz in 2022, after the Ton ' +
            'Steine Scherben singer whose “Rauch-Haus-Song” soundtracked the 1971 squatting of the ' +
            'nearby Bethanien hospital. The rent-free squat era is precisely why secondhand dealers ' +
            'could take root here.'
        },
        {
          id: 'x-cadillac', name: 'Pink Cadillac', kind: 'shop', kindLabel: 'Two-level Kiezladen',
          address: 'Wrangelstr. 55, 10997', lat: 52.4990, lng: 13.4430,
          hours: 'Mon–Sat 12:00–20:00 · Sun closed', price: 'mid',
          desc: 'The Wrangelkiez’s “first address” for fashion since long before the Kiez was cool: ' +
            'upstairs, small Berlin labels and rockabilly-tinged accessories; downstairs, a proper ' +
            'secondhand and vintage department. Survives on neighbourhood loyalty, not Instagram.',
          tip: 'The vintage is in the BASEMENT — don’t be fooled by the new-label ground floor and walk out.',
          status: 'high confidence, sources to Jan 2026'
        }
      ]
    },

    /* ============ WALK 4 — CANAL → NEUKÖLLN ============ */
    {
      id: 'nk',
      name: 'The Canal Crossing → Neukölln',
      shortName: 'Neukölln',
      color: '#c39bd3',
      distanceKm: '4 km',
      timeHint: '~4 h · start ~12:30',
      start: { station: 'U Schönleinstraße (U8)' },
      end: { station: 'U Boddinstraße / S+U Hermannstraße (U8/Ring)' },
      summary: 'Cross the Landwehrkanal from Kreuzberg’s bohemia into Neukölln, down the Weserstraße ' +
        '“vintage parade” to the leading edge on Flughafenstraße — ending at a shop where every ' +
        'garment carries a hand-written biography. Do this walk Thursday–Saturday (two key shops ' +
        'close early-week); FRIDAY is the jackpot: Turkish Market + everything open.',
      sundayNote: 'Thu–Sat walk (NEUZWEI opens Thu–Sat only, VEIST Wed–Sat). Tue/Fri: Turkish Market ' +
        'on the Maybachufer, 11:00–18:30 — do it first, in daylight.',
      route: [
        [52.4932, 13.4222], [52.4946, 13.4156], [52.4930, 13.4165], [52.4938, 13.4235],
        [52.4930, 13.4238], [52.4920, 13.4270], [52.4919, 13.4283], [52.4880, 13.4300],
        [52.4842, 13.4372], [52.4868, 13.4247], [52.4828, 13.4265], [52.4808, 13.4200],
        [52.4798, 13.4255]
      ],
      stops: [
        {
          id: 'n-admiral', name: 'Admiralbrücke & the Canal', kind: 'story', kindLabel: 'Story stop',
          address: 'Fraenkelufer / Admiralstr., 10967', lat: 52.4946, lng: 13.4156,
          desc: 'The wrought-iron Admiralbrücke (1880s, one of Berlin’s oldest surviving bridges) is ' +
            'the Landwehrkanal’s open-air living room — in summer hundreds sit on its cobbles with ' +
            'guitars; in December you get it almost to yourselves, swans included.',
          story: 'Crossing the canal at Kottbusser Brücke is the symbolic border: behind you Kreuzberg, ' +
            'West Berlin’s subsidized bohemia; ahead Neukölln, the working-class district whose ' +
            'post-2008 wave of artists and Swedes built the Weserstraße vintage strip you’re about to walk.'
        },
        {
          id: 'n-hardt', name: 'HARDT', kind: 'resale', kindLabel: 'Designer secondhand', gem: true,
          address: 'Dieffenbachstr. 52, 10967', lat: 52.4930, lng: 13.4165,
          hours: 'Mon–Sat 12:00–19:00 · Sun closed', price: 'pricey curated, fair for the labels',
          desc: 'Sibling-run, quietly elegant shop on a leafy Graefekiez corner: high-quality designer ' +
            'secondhand — wool coats, silk, Margiela-adjacent finds — without the archive-store markup ' +
            'attitude. In 2026 “best of Berlin” lists yet still feels like a neighbourhood secret.',
          tip: 'HARDT has two Berlin locations — ask staff what just came in at the other store; they’ll phone over.',
          status: 'high confidence, sources to Nov 2025'
        },
        {
          id: 'n-haha', name: '#haha.youreugly', kind: 'shop', kindLabel: 'Reworked “ugly-duckling” vintage',
          address: 'Kottbusser Damm 7, 10967', lat: 52.4930, lng: 13.4238,
          hours: 'Mon–Sat 12:00–20:00 · Sun closed', price: 'mid',
          desc: 'The mission is in the name: rescuing the weird, the dated and the “ugly” and ' +
            're-styling it into something covetable — 80s leather, loud knits, reworked oddities. ' +
            'Right on the canal crossing, the perfect first Neukölln-side stop.',
          tip: 'This is the place for statement outerwear — the rails lean into exactly the maximalist coats you’ll want to wear straight out the door.',
          status: 'medium-high confidence, 2026 listings'
        },
        {
          id: 'n-turkish', name: 'Turkish Market am Maybachufer', kind: 'market', kindLabel: 'Canal market — TUE & FRI',
          address: 'Maybachufer, 12047', lat: 52.4920, lng: 13.4270,
          hours: 'Tue & Fri 11:00–18:30, year-round (smaller fabric-focused market Sat ~11:00–17:00)',
          price: 'cheap',
          desc: '~180 stalls along the canal: Turkish produce, olives, gözleme — and crucially for a ' +
            'fashion obsessive, LEGENDARY FABRIC AND HABERDASHERY STALLS: bales of cloth, buttons, trim ' +
            'and notions at prices that make Berlin’s designers and costume departments shop here.',
          tip: 'The flea market on this stretch (Nowkölln Flowmarkt) hibernates in winter — but its “Xmas ' +
            'Flowmarkt” runs one Advent weekend, historically the 2nd. Check nowkoelln.de for the 2026 date.',
          status: 'high confidence, year-round operation verified'
        },
        {
          id: 'n-blackbird', name: 'Sing Blackbird Vintage', kind: 'shop', kindLabel: '90s/Y2K specialist',
          address: 'Sanderstr. 11, 12047', lat: 52.4919, lng: 13.4283,
          hours: 'Mon–Sat ~13:00–19:30 · Sun closed',
          hoursNote: 'Verify on Instagram @singblackbirdvintage before building the route around it — map services disagree about it.',
          price: 'mid–pricey curated',
          desc: 'The cult café-vintage hybrid of the early 2010s shed its café and reinvented itself as ' +
            'a sharply curated 90s–2000s specialist across three whitewashed rooms — slip dresses, ' +
            'designer denim, Y2K originals sourced from Germany and the US. A survivor that listicles ' +
            'alternately bury and resurrect; our evidence says alive.',
          tip: 'Stock skews small sizes and moves fast; their Instagram previews drops and DM holds are reportedly possible.',
          status: 'medium confidence — IG active June 2025, but double-check'
        },
        {
          id: 'n-neuzwei', name: 'NEUZWEI', kind: 'shop', kindLabel: 'Colour-sorted curation', gem: true,
          address: 'Weserstr. 53, 12045', lat: 52.4880, lng: 13.4300,
          hours: 'Thu–Sat 13:00–19:00 ONLY · closed Sun–Wed',
          hoursNote: 'This single shop dictates which days this walk should happen.', price: 'mid–pricey curated',
          desc: 'Barbara Molnar’s shop is the connoisseur’s stop on Weserstraße: everything arranged ' +
            'by colour and fabric — cream cashmere flowing into burgundy silk — with a buyer’s eye for ' +
            'timeless cut over trend. Running since 2016 and still one of the most consistently praised ' +
            'quality-vintage rooms in Neukölln.',
          status: 'medium-high confidence, 2025 sources'
        },
        {
          id: 'n-cake', name: 'Let Them Eat Cake', kind: 'shop', kindLabel: 'Maximalist 70s–00s',
          address: 'Weserstr. 164, 12045', lat: 52.4842, lng: 13.4372,
          hours: 'Mon–Fri 13:00–19:00, Sat 12:30–19:30 · Sun closed',
          hoursNote: 'Opens later than you think — schedule after lunch.', price: 'mid',
          desc: 'Swedish-run, pastel-pink and faintly psychedelic: furry coats, snake-print jeans, ' +
            'noughties denim maxi skirts and one-piece suits, sourced worldwide by founder Karin ' +
            'Hannedahl. The defining shop of Weserstraße’s “vintage parade” — a joy even just to ' +
            'browse under jazz.',
          status: 'high confidence, sources to Nov 2025'
        },
        {
          id: 'n-kryza', name: 'Kryza', kind: 'shop', kindLabel: 'Hidden apartment shop — ring the bell', gem: true,
          address: 'Hermannplatz 8, 1st floor (Hochparterre rechts), 10967', lat: 52.4868, lng: 13.4247,
          hours: 'Tue–Sat ~12:30–19:30 · Sun closed', hoursNote: 'Confirm @kryza.vintage.',
          price: 'mid–pricey curated',
          desc: 'The most lesser-known gem on the whole route: an UNMARKED first-floor flat overlooking ' +
            'the chaos of Hermannplatz, filled with funky dresses, understated slacks and patterned ' +
            'jackets chosen by someone with a genuinely good eye. You have to know it’s there. Now you do.',
          tip: 'Ring the doorbell and walk up the staircase — there is no street-level shopfront; that’s the filter that keeps the tourists out.',
          status: 'medium-high confidence, 2026 listings'
        },
        {
          id: 'n-ironic', name: 'Ironic Gallery + SLINA', kind: 'shop', kindLabel: 'Punk couture + designer resale', gem: true,
          address: 'Flughafenstr. 24 & 32, 12053', lat: 52.4828, lng: 13.4265,
          hours: 'Ironic Mon–Sat ~12:00–19:00 · SLINA Tue–Sat ~12:30–19:00 · Sun closed',
          price: 'mid–pricey curated',
          desc: 'Ironic Gallery is run by Japanese founder Hanako, whose love of 1980s London punk shows ' +
            'in a rack-mix unlike anywhere else in Berlin: 70s wild prints, vintage couture, premium ' +
            'blazers, latex and fetishwear, punk rock on the stereo. SLINA, a few doors down, is the ' +
            'friend-run counterpoint — Margiela and Prada shoes, statement belts, emerging Berlin designers.',
          tip: 'Do these two as one stop. Flughafenstraße in five years will be what Weserstraße is now — this is the leading edge.',
          status: 'medium-high / medium confidence, 2025 sources'
        },
        {
          id: 'n-veist', name: 'VEIST — Kleider und ihre Geschichten', kind: 'resale', kindLabel: 'Clothes and their stories', gem: true,
          address: 'Selchower Str. 32, 12049 (Schillerkiez)', lat: 52.4808, lng: 13.4200,
          hours: 'Wed–Sat 14:00–19:00 · closed Sun–Tue',
          hoursNote: 'Opens 14:00 — ideal as the dusk finale.', price: 'mid–pricey curated',
          desc: 'Since 2011, Sandra Troegl and Anna Velt have sold consigned designer and vintage pieces ' +
            'with one beautiful gimmick: every garment carries a HAND-WRITTEN ANECDOTE of its past life ' +
            'on the tag — sometimes true, sometimes merely plausible. The perfect final stop: you leave ' +
            'with a coat AND its biography.',
          tip: 'From here it’s 5 minutes to U Boddinstraße. Endurance finisher: Humana Karl-Marx-Str. 107 (multi-floor, open to ~20:00).',
          status: 'high confidence, sources to March 2026'
        }
      ]
    },

    /* ============ WALK 5 — SUNDAY MARKETS ============ */
    {
      id: 'sunday',
      name: 'Sunday: The Flea Market Inversion',
      shortName: 'Sunday markets',
      color: '#d4647c',
      distanceKm: '3.5 km (+ tram hop to more)',
      timeHint: '3–5 h · start 10:00 sharp',
      start: { station: 'U Bernauer Str. (U8) / tram M1, M10' },
      end: { station: 'U Eberswalder Str. (U2)' },
      summary: 'On Sundays Berlin inverts: every shop is legally shut (Ladenschluss), and every flea ' +
        'market fires at once — they’re exempt. Winter Sundays are the secret version: half the ' +
        'stalls, a tenth of the tourists, sellers ready to deal in the cold. Start at the connoisseur’s ' +
        'flea on Arkonaplatz, walk the old death strip to Mauerpark, finish warm under the Christmas ' +
        'lights at Kulturbrauerei.',
      sundayNote: 'This walk ONLY works on a Sunday. Ambitious alternative: Boxhagener Platz + RAW fleas ' +
        'in Friedrichshain (see that walk’s map), then tram M10 from Warschauer Str. to Eberswalder ' +
        'Str. to join this walk’s ending.',
      route: [
        [52.5380, 13.3966], [52.5413, 13.4003], [52.5425, 13.4012], [52.5419, 13.4022],
        [52.5418, 13.4030], [52.5414, 13.4048], [52.5404, 13.4112], [52.5390, 13.4135]
      ],
      stops: [
        {
          id: 's-arkona', name: 'Trödelmarkt Arkonaplatz', kind: 'market', kindLabel: 'Flea market — Sundays only', gem: true,
          address: 'Arkonaplatz, 10435', lat: 52.5413, lng: 13.4003,
          hours: 'Sun ~10:00–16:00 in winter', hoursNote: 'Runs every Sunday since 1990, year-round.',
          price: 'cheap–mid · haggling normal',
          desc: 'The connoisseur’s flea: GDR household design, 60s/70s furniture, vinyl, and a reliable ' +
            'seam of vintage clothing without Mauerpark’s crush. This is where the dealers shop. ' +
            'Locals do Arkonaplatz first, then stroll ten minutes to Mauerpark — do exactly that.',
          tip: 'Be there AT opening: winter traders pack up early and the GDR-design dealers’ best pieces go before noon.',
          status: 'high confidence — December operation a confirmed pattern; check flohmarkt-arkonaplatz.de that week'
        },
        {
          id: 's-strip', name: 'Walking the Death Strip', kind: 'story', kindLabel: 'Story stop',
          address: 'Wolliner Str. north into Mauerpark', lat: 52.5425, lng: 13.4012,
          desc: 'The ten-minute walk from Arkonaplatz to Mauerpark crosses what was the border zone ' +
            'between Prenzlauer Berg (East) and Wedding (West).',
          story: 'The park exists because residents physically carved it out of the abandoned border land ' +
            'after 1989. The flea market (since 2004, ~400 stalls in season) sits on the western strip of ' +
            'the former death strip itself. In summer there’s the famous Bearpit karaoke in the stone ' +
            'amphitheatre — started in 2009 by an Irishman with a cargo-bike sound system — but it ' +
            'hibernates from November to March, so enjoy the amphitheatre in rare silence.'
        },
        {
          id: 's-mauer', name: 'Flohmarkt im Mauerpark', kind: 'market', kindLabel: 'Flea market — Sundays only',
          address: 'Bernauer Str. 63–64, 13355 (west edge of Mauerpark)', lat: 52.5419, lng: 13.4022,
          hours: 'Sun ~10:00–18:00, year-round incl. December', hoursNote: 'Winter = fewer stalls; traders thin out as light fades (~16:00).',
          price: 'cheap rummage–mid · haggle',
          desc: 'Berlin’s biggest Sunday institution: vintage rails, fur and shearling (December gold), ' +
            'vinyl, GDR bric-a-brac, young designers, street food. A winter Sunday here is the local ' +
            'version — smaller, cheaper, and the steam off the food stalls does half the atmosphere.',
          tip: 'Hit the clothing rails by 10:30. By early afternoon dealers would rather discount than repack. ' +
            'Haggling is polite and modest here: “Was ist Ihr letzter Preis?”, expect 10–30%, settle quickly, take a “nein” gracefully.',
          status: 'high confidence — winter operation explicitly confirmed by organizers'
        },
        {
          id: 's-oder', name: 'Thaw-Out on Oderberger Straße', kind: 'food', kindLabel: 'Warm-up stop',
          address: 'Oderberger Str., 10435', lat: 52.5413, lng: 13.4055,
          hours: 'Cafés open Sundays (gastronomy is exempt from Ladenschluss)',
          desc: 'Exit Mauerpark straight onto Oderberger Straße — the street that used to dead-end at the ' +
            'Wall — and pick any café window with steam on it. The vintage shops here (Paul’s ' +
            'Boutique, Goo, VEB Orange) are closed today, but the window displays are very good ' +
            'reconnaissance for a weekday return.',
          tip: 'Note down what you see in VEB Orange’s window (no. 29) — it’s the DDR time-capsule shop from the Mitte walk.'
        },
        {
          id: 's-lucia', name: 'Lucia Weihnachtsmarkt at Kulturbrauerei', kind: 'market', kindLabel: 'Christmas market — the warm ending',
          address: 'Schönhauser Allee 36, 10435', lat: 52.5390, lng: 13.4135,
          hours: '2026: Nov 23–Dec 22 · Sat–Sun 13:00–22:00, Mon–Fri 15:00–22:00 · free entry',
          desc: 'The locals’ favourite Christmas market in this part of town: Scandinavian-themed, ~70 ' +
            'red-and-white stalls in the brick courtyards of a 19th-century brewery, 25+ years running. ' +
            'Arrive as the flea market light dies (~15:30) and let the Glühwein do the rest. The ' +
            'transition from death-strip haggling to Nordic fairy lights is the most Berlin afternoon possible.',
          tip: 'Glögg (the Swedish mulled wine) over standard Glühwein — it’s the house specialty.',
          status: '2026 dates verified with organizers’ listings'
        }
      ]
    }
  ],

  /* ----------------------------------------------------------
   * TRANSIT LEGS between clusters (drawn as dashed lines)
   * -------------------------------------------------------- */
  transitLegs: [
    {
      fromCluster: 'mitte', toCluster: 'sunday',
      desc: 'Walks share territory — Eberswalder Str. (U2) serves both',
      line: [[52.5411, 13.4122], [52.5390, 13.4135]]
    },
    {
      fromCluster: 'mitte', toCluster: 'fhain',
      desc: 'Tram M10: Eberswalder Str. → Warschauer Str. (~20 min)',
      line: [[52.5411, 13.4122], [52.5350, 13.4350], [52.5250, 13.4480], [52.5160, 13.4540]]
    },
    {
      fromCluster: 'fhain', toCluster: 'xberg',
      desc: 'U1/U3: Warschauer Str. → Schlesisches Tor → Kottbusser Tor',
      line: [[52.5055, 13.4490], [52.5006, 13.4416], [52.4990, 13.4180]]
    },
    {
      fromCluster: 'xberg', toCluster: 'nk',
      desc: 'U8: Kottbusser Tor → Schönleinstr. (1 stop)',
      line: [[52.4990, 13.4180], [52.4932, 13.4222]]
    }
  ],

  /* ----------------------------------------------------------
   * FIELD GUIDE — the story chapters
   * -------------------------------------------------------- */
  stories: [
    {
      id: 'st-konfektion',
      title: '1. Hausvogteiplatz: the fashion capital the Nazis erased',
      where: 'U2 Hausvogteiplatz — a 20-min epilogue ride from Eberswalder Str.',
      text: 'Before Paris stole the headlines, Berlin dressed Europe. From the 1830s, Jewish ' +
        'entrepreneurs around Hausvogteiplatz invented <i>Konfektion</i> — standardized ready-to-wear ' +
        'in graded sizes, decades ahead of its time. By the 1920s roughly 2,700 fashion houses ' +
        'operated around this one square, exporting coats and dresses across the world. After 1933 ' +
        'the industry was systematically destroyed: within six years some 7,000 Jewish fashion ' +
        'businesses were forced to close or were “Aryanized”, and thousands of their people were ' +
        'murdered. Stand at the memorial: three tilted steel dressing mirrors (Rainer Görß, 2000) — ' +
        'and read the names of the expropriated firms inscribed on the steps of the U-Bahn exit. ' +
        'Every vintage rack you flip through this week descends, in a sense, from this square.'
    },
    {
      id: 'st-ddr',
      title: '2. DDR fashion: Sibylle, Exquisit and the VEB wardrobe',
      where: 'Best read outside VEB Orange, Oderberger Str. 29',
      text: 'East German clothes came from <i>Volkseigene Betriebe</i> — “people-owned enterprises” ' +
        '— and were famously utilitarian, which made the exceptions glow. <i>Sibylle</i> (founded 1956) ' +
        'was the GDR’s fashion magazine, remembered now as “the Vogue of the East”: ad-free, ' +
        'artful, shot in crumbling courtyards, print run ~200,000 and always sold out. Because the ' +
        'clothes pictured were mostly unobtainable, every issue printed sewing patterns — readers ' +
        'couldn’t buy the looks, so they MADE them. The state also ran pricey “Exquisit” ' +
        'boutiques to soak up savings in an economy where a car took 14 years to arrive. Out of that ' +
        'scarcity grew a genuinely subversive DIY scene — 1980s East Berlin staged underground fashion ' +
        'shows in punk and shower-curtain couture, sometimes raided by police. That make-it-yourself ' +
        'instinct is why secondhand runs so deep in this city.'
    },
    {
      id: 'st-jeans',
      title: '3. Nietenhosen: when jeans were politics',
      where: 'Think of this at every denim rack',
      text: 'In the GDR, blue jeans — sneered at officially as <i>Nietenhosen</i>, “rivet trousers” ' +
        '— were ideology you could wear. Banned from some schools and dance halls as American decadence, ' +
        'they were smuggled in by West German relatives or bought at black-market prices. The state ' +
        'fought back with imitations (Wisent, Boxer) that fooled nobody — then capitulated ' +
        'spectacularly: in 1978 the GDR ordered roughly 800,000 pairs of real Levi’s (legend says a ' +
        'million), airlifted into Schönefeld and sold through workplaces — including the Stasi ministry, ' +
        'with no apparent irony. When the Wall fell in 1989, denim was one of the first things East ' +
        'Berliners went shopping for. Remember that when you’re elbow-deep in a Levi’s bin priced by the kilo.'
    },
    {
      id: 'st-punk',
      title: '4. SO36: safety pins, leather and Bowie’s Kreuzberg',
      where: 'Oranienstraße 190, on the Kreuzberg walk',
      text: 'Walled-in West Berlin was subsidized, draft-exempt and dirt cheap — a magnet for dropouts, ' +
        'artists and punks. The scene’s living room was SO36 on Oranienstraße (named for the old ' +
        'postal code), opened in summer 1978 with painter Martin Kippenberger helping run it. David ' +
        'Bowie and Iggy Pop, living in nearby Schöneberg during the <i>Heroes</i> years, were regulars. ' +
        'The look was anti-fashion as identity: ripped and safety-pinned secondhand clothes, studded ' +
        'leather, androgyny and black — assembled from flea markets and army surplus because buying ' +
        'used was both poverty and principle. The club still operates. Walk past it between vintage ' +
        'stops: the building is the argument that Berlin style was never bought new.'
    },
    {
      id: 'st-90s',
      title: '5. The 1990s: empty city, free space',
      where: 'Everywhere east of the old Wall line',
      text: 'When the Wall fell, East Berlin’s center was half-empty — whole blocks had rotted toward ' +
        'demolition, some literally taken off the property register. Into the vacuum moved everyone at ' +
        'once: 120+ squats by 1990, techno kids throwing parties in bank vaults and power stations ' +
        '(Tresor opened in a department-store strongroom in 1991) — and secondhand dealers, because the ' +
        'same economics that made clubs possible made junk commerce possible: near-zero rents, vast ' +
        'spaces, and mountains of discarded goods as East Germans binned their old lives and bought ' +
        'West. By the late 90s that discarded world was being re-valued — <i>Ostalgie</i> turned ' +
        'Trabants and GDR kitchenware into collectibles. Berlin’s kilo stores and flea markets are ' +
        'the direct descendants of this decade.'
    },
    {
      id: 'st-capital',
      title: '6. Why Berlin is Europe’s secondhand capital',
      where: 'Humana Frankfurter Tor — the proof, on the Friedrichshain walk',
      text: 'Three facts anchor the claim. Scale: Humana — the charity chain — runs about 13 shops in ' +
        'Berlin, crowned by the multi-storey Kaufhaus at Frankfurter Tor, billed as Europe’s largest ' +
        'secondhand department store, with a curated top-floor vintage salon. The kilo model: at ' +
        'PicknWeight and the Kleidermärkte you pay by weight, colored tags marking €/kg tiers — shopping ' +
        'as prospecting. Lineage: the Kleidermarkt group’s shops (Garage, Colours, Made in Berlin) ' +
        'have shaped the scene since the 1980s — and the torch still passes: the legendary Garage ' +
        'reopened in August 2025 as “Garage by PicknWeight”. Berlin doesn’t treat secondhand ' +
        'as a niche. It’s infrastructure.'
    },
    {
      id: 'st-troedel',
      title: '7. Trödel: the Sunday ritual',
      where: 'Mauerpark, any Sunday, 10:00',
      text: '<i>Trödel</i> means old stuff — affectionately, junk — and a Trödelmarkt is where Berlin ' +
        'communes with it every Sunday. The cathedral is Mauerpark: ~400 stalls in season on the former ' +
        'death strip, running since 2004, in a park residents carved out of the border land themselves. ' +
        'Haggling etiquette is real but gentle: Germans negotiate at flea markets (never in shops), the ' +
        'register polite and modest. “Was ist Ihr letzter Preis?” — what’s your best price — ' +
        'then maybe 10–30% off, settled quickly, no theatre. Bundle items, carry small notes and coins, ' +
        'accept a “nein” gracefully. In December, the cold is your ally: dealers discount rather ' +
        'than repack frozen stock.'
    }
  ],

  /* ----------------------------------------------------------
   * DAY PLANNER
   * -------------------------------------------------------- */
  dayPlannerIntro: 'Berlin inverts on Sundays: Mon–Sat the shops are open and the flea markets ' +
    'sleep; Sunday the shops are LEGALLY SHUT (Ladenschluss) and every flea market fires at once. ' +
    'Plus: early-December sunset is ~15:50, so do outdoor things 10:00–15:00 and indoor/lit things ' +
    'after. Match your days to this grid.',
  dayPlanner: [
    {
      day: 'Sunday', headline: 'THE flea market day — shops closed, markets everywhere.',
      items: [
        'Do the <b>Sunday Markets walk</b>: Arkonaplatz at 10:00 sharp → death-strip walk → Mauerpark → Lucia Christmas market from 13:00.',
        'Ambitious alternative: <b>Boxhagener Platz + RAW fleas</b> in Friedrichshain (5 min apart, both on that walk’s map), then tram M10 to Eberswalder for Lucia.',
        'Exception: Advent Sundays sometimes have legally-designated shopping (13:00–20:00) — check berlin.de “verkaufsoffene Sonntage” for Dec 2026.',
        'No Bearpit karaoke in winter — it runs April–October.'
      ]
    },
    {
      day: 'Monday–Wednesday', headline: 'Quiet shop days. Small shops open late (~12:00).',
      items: [
        'Best for the <b>Mitte → Prenzlauer Berg walk</b> (boutiques are calm midweek).',
        '<b>Tuesday double bonus:</b> 20% off 12:00–15:00 at Made in Berlin AND PicknWeight Alte Schönhauser — and the Turkish Market runs at Maybachufer.',
        'Note: NEUZWEI and VEIST (Neukölln walk) are CLOSED early-week — save that walk for Thu–Sat.',
        'End any day at Lucia, Kulturbrauerei (opens 15:00 weekdays) — arrive at dusk.'
      ]
    },
    {
      day: 'Thursday–Friday', headline: 'The Neukölln window opens. Friday is the jackpot.',
      items: [
        'Do the <b>Canal → Neukölln walk</b>: NEUZWEI (Thu–Sat only) and VEIST (Wed–Sat, from 14:00) are open.',
        '<b>Friday:</b> Turkish Market at Maybachufer 11:00–18:30 — do it first in daylight, fabric stalls and gözleme, then shops as it darkens.',
        'Or the <b>Kreuzberg walk</b> — UKO is open to 20:00 on weekdays (vs 16:00 Sat).'
      ]
    },
    {
      day: 'Saturday', headline: 'Biggest shopping day — everything open, kilo stores busiest.',
      items: [
        'Best for the <b>Friedrichshain walk</b>: Humana Kaufhaus at 10:00 fresh, then the Boxi shop-streets at full energy.',
        'Mind the short Saturday closers: Kleider-Motte 16:00, UKO 16:00.',
        'fajny/fajna restocks Fridays — Saturday morning hits the freshest kilo racks of the week.',
        'Save market energy for Sunday; today the squares host farmers’ markets instead.'
      ]
    },
    {
      day: 'Every day in December', headline: 'Plan around the light: sunset ~15:51.',
      items: [
        'Outdoors 10:00–15:00, indoors after. Highs ~4°C, damp — build in a warm-up stop every 60–90 min.',
        'Shop interiors (the 5-floor Humana, kilo stores) are your afternoon refuges.',
        'Christmas markets switch on at dusk — always end a walk at one. Lucia (Kulturbrauerei) runs Nov 23–Dec 22.'
      ]
    }
  ],

  /* ----------------------------------------------------------
   * PRACTICAL TIPS (Offline tab)
   * -------------------------------------------------------- */
  practicalTips: [
    {
      title: 'Getting between the walks (BVG)',
      text: 'All walks are in fare zone AB. Single ticket €4.00 (2h, one direction), short-trip ' +
        '<i>Kurzstrecke</i> €2.80 (3 U/S-Bahn stops), 4-trip ticket €12.40, 24-hour ticket ~€11.20 — ' +
        'the 24h ticket wins on any 3-ride day. Buy in the BVG app or machines (cards accepted). ' +
        'Key lines: U1/U3 Kreuzberg↔Friedrichshain, U8 Neukölln↔Mitte, U2 Mitte↔Prenzlauer Berg, ' +
        'M10 tram Friedrichshain↔Mauerpark (links two walks directly).'
    },
    {
      title: 'Money & haggling',
      text: 'Carry CASH: flea markets are cash-only, several shops (VEB Orange) too, and small notes ' +
        'make haggling credible. Haggle at markets only, never in shops; 10–30% politely, settle fast.'
    },
    {
      title: 'Hours honesty',
      text: 'Hours in this guide are approximate by design — Berlin vintage shops change hours on ' +
        'Instagram whim, especially in winter. The pattern: small shops ~12:00–19:00 Mon–Sat, chains ' +
        '10:00–20:00, EVERYTHING closed Sunday except markets and cafés. Re-check your two or three ' +
        'must-visits the week of the trip.'
    },
    {
      title: 'December kit',
      text: 'Gloves you can flip hangers in, a packable tote that swallows a shearling coat, and a ' +
        'phone power bank (cold kills batteries; this app is your map). Layers — shops are heated ' +
        'saunas, streets are 0°C.'
    },
    {
      title: 'Re-verify before you fly',
      text: 'Things to check the week of the trip: (1) hours of your must-visit shops on Google/' +
        'Instagram — especially MANKii, Sir Henri and Sing Blackbird, which had the weakest recent ' +
        'evidence; (2) rawflohmarkt.de for the RAW winter flea; (3) berlin.de for Advent shopping ' +
        'Sundays; (4) nowkoelln.de for the Xmas Flowmarkt date (historically 2nd Advent weekend at ' +
        'Maybachufer).'
    }
  ]
};
