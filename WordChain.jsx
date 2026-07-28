import { useMemo, useState, useEffect } from 'react';
import { TAUMATA_LIST, getWeeksForTaumata } from '../data';

export default function HomeScreen({ onBegin }) {
  const firstAvailable = TAUMATA_LIST.find((t) => t.available)?.id || 'taumata1';
  const [taumataId, setTaumataId] = useState(firstAvailable);

  const weeks = useMemo(() => getWeeksForTaumata(taumataId), [taumataId]);
  const [weekKey, setWeekKey] = useState(weeks[0]?.week);
  const week = weeks.find((w) => w.week === weekKey) || weeks[0];
  const lessons = week?.lessons || [];
  const [lessonNumber, setLessonNumber] = useState(lessons[0]?.lessonNumber);

  useEffect(() => {
    const w = getWeeksForTaumata(taumataId);
    setWeekKey(w[0]?.week);
  }, [taumataId]);

  useEffect(() => {
    setLessonNumber(week?.lessons?.[0]?.lessonNumber);
  }, [weekKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const canBegin = !!week && lessons.length > 0 && lessonNumber != null;

  return (
    <div className="home">
      <h1 className="home-title">BSLA</h1>
      <p className="home-subtitle">Select your lesson.</p>

      <div className="home-form">
        <div className="select-field">
          <select value={taumataId} onChange={(e) => setTaumataId(e.target.value)}>
            {TAUMATA_LIST.map((t) => (
              <option key={t.id} value={t.id} disabled={!t.available}>
                {t.label}{!t.available ? ' (coming soon)' : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="select-field">
          <select value={weekKey || ''} onChange={(e) => setWeekKey(e.target.value)} disabled={weeks.length === 0}>
            {weeks.length === 0 && <option>No weeks available yet</option>}
            {weeks.map((w) => (
              <option key={w.week} value={w.week}>{w.weekLabel || `Week ${w.week}`}</option>
            ))}
          </select>
        </div>

        <div className="select-field">
          <select
            value={lessonNumber ?? ''}
            onChange={(e) => setLessonNumber(Number(e.target.value))}
            disabled={lessons.length === 0}
          >
            {lessons.length === 0 && <option>—</option>}
            {lessons.map((l) => (
              <option key={l.lessonNumber} value={l.lessonNumber}>
                Lesson {l.lessonNumber}{l.title ? ` — ${l.title}` : ''}
              </option>
            ))}
          </select>
        </div>

        <button
          className="begin-btn"
          disabled={!canBegin}
          onClick={() => onBegin({ taumataId, week: week.week, lessonNumber })}
        >
          Begin Lesson
        </button>
      </div>

      <p className="home-footnote">
        Every Taumata (1–6) is loaded from the official BSLA lesson plans. Taumata 1 Week 1 is fully
        interactive; other weeks present the same authentic teacher scripts and activities in a clean,
        step-through reading format. See README for how to add or refine a week.
      </p>
    </div>
  );
}
