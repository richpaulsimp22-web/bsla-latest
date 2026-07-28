import { useState } from 'react';
import { pictureFor } from '../../data/wordPictures';

export default function WordReveal({ section }) {
  const [revealed, setRevealed] = useState({});

  const toggle = (word) => setRevealed((r) => ({ ...r, [word]: !r[word] }));
  const revealAll = () => {
    const all = {};
    section.words.forEach((w) => { all[w] = true; });
    setRevealed(all);
  };
  const hideAll = () => setRevealed({});

  return (
    <div className="stage-inner">
      <div className="section-kicker">Target Words</div>
      <h2 className="section-title">{section.title.replace(/^.*—\s*/, '')}</h2>

      <p className="center-text muted" style={{ marginBottom: '1.5rem' }}>
        Tap each card to reveal the word — read it together, then use it in a sentence.
      </p>

      <div className="word-grid">
        {section.words.map((w) => (
          <div key={w} className={`word-tile ${revealed[w] ? 'revealed' : ''}`} onClick={() => toggle(w)}>
            <span className="picture-emoji">{pictureFor(w)}</span>
            {revealed[w] ? w : '?'}
          </div>
        ))}
      </div>

      <div className="center-controls">
        <button className="pill-btn" onClick={revealAll}>Reveal All</button>
        <button className="pill-btn" onClick={hideAll}>Hide All</button>
      </div>
    </div>
  );
}
