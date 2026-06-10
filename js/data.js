/* PLACEHOLDER data — replaced by researched content */
window.WALK_DATA = {
  meta: { version: '0.0-dev', updated: 'June 2026', about: 'Placeholder.' },
  guideIntro: { title: 'Test', text: 'Test intro.' },
  clusters: [
    {
      id: 'test', name: 'Test Cluster', shortName: 'Test', color: '#e8b04b',
      distanceKm: '3.0', timeHint: '2–3 h',
      start: { station: 'Frankfurter Tor (U5)' }, end: { station: 'Warschauer Str (S+U)' },
      summary: 'A test cluster.', sundayNote: 'Closed Sundays.',
      route: [[52.5155, 13.4540], [52.5095, 13.4600]],
      stops: [
        { id: 't1', name: 'Test Shop', kind: 'shop', kindLabel: 'Curated vintage', address: 'Wühlischstraße 1, 10245',
          lat: 52.5110, lng: 13.4590, hours: 'Mon–Sat 12–19', price: 'mid', desc: 'A test shop.', tip: 'Test tip.', status: 'test' },
        { id: 't2', name: 'Test Story', kind: 'story', kindLabel: 'Story stop', address: 'Boxhagener Platz',
          lat: 52.5101, lng: 13.4607, desc: 'A story.', story: 'Once upon a time.' }
      ]
    }
  ],
  transitLegs: [],
  stories: [{ id: 's1', title: 'Test Story', text: 'Story text.', where: 'Everywhere' }],
  dayPlannerIntro: 'Test intro.',
  dayPlanner: [{ day: 'Sunday', headline: 'Markets day', items: ['Go to Mauerpark.'] }],
  practicalTips: [{ title: 'Tickets', text: 'Buy an AB ticket.' }]
};
