// Central registry of available Taumata/Weeks/Lessons.
//
// Every JSON file under src/data/lessons/ is loaded automatically via Vite's
// import.meta.glob - to add a new week, just drop a JSON file (following the
// schema in README.md) into that folder. Nothing here needs to change.

const modules = import.meta.glob('./lessons/*.json', { eager: true });

const TAUMATA_LABELS = {
  taumata1: 'Taumata 1',
  taumata2: 'Taumata 2',
  taumata3: 'Taumata 3',
  taumata4: 'Taumata 4',
  taumata5: 'Taumata 5',
  taumata6: 'Taumata 6',
  tier2: 'Tier 2',
};

const TAUMATA_ORDER = ['taumata1', 'taumata2', 'taumata3', 'taumata4', 'taumata5', 'taumata6', 'tier2'];

function weekSortKey(weekValue) {
  const match = String(weekValue).match(/(\d+)([A-Za-z]*)/);
  if (!match) return [999, weekValue];
  return [Number(match[1]), match[2] || ''];
}

const weeksByTaumata = {};

for (const path in modules) {
  const week = modules[path].default || modules[path];
  if (!week?.lessons || week.lessons.length === 0) continue; // skip weeks that failed to parse cleanly
  const id = week.taumataId;
  if (!weeksByTaumata[id]) weeksByTaumata[id] = [];
  weeksByTaumata[id].push(week);
}

for (const id in weeksByTaumata) {
  weeksByTaumata[id].sort((a, b) => {
    const [an, as_] = weekSortKey(a.week);
    const [bn, bs] = weekSortKey(b.week);
    if (an !== bn) return an - bn;
    return as_.localeCompare(bs);
  });
}

export const TAUMATA_LIST = TAUMATA_ORDER.map((id) => ({
  id,
  label: TAUMATA_LABELS[id],
  available: !!weeksByTaumata[id]?.length,
}));

export function getWeeksForTaumata(taumataId) {
  return weeksByTaumata[taumataId] || [];
}

export function getWeek(taumataId, weekKey) {
  const weeks = getWeeksForTaumata(taumataId);
  return weeks.find((w) => String(w.week) === String(weekKey)) || null;
}

export function getLesson(taumataId, weekKey, lessonNumber) {
  const weeks = getWeeksForTaumata(taumataId);
  const week = weeks.find((w) => String(w.week) === String(weekKey));
  if (!week) return null;
  return week.lessons.find((l) => l.lessonNumber === lessonNumber) || null;
}
