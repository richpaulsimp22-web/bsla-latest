import { useState } from 'react';
import { pictureFor } from '../../data/wordPictures';

export default function SegmentingBoard({ section }) {
  const [index, setIndex] = useState(0);
  const [counters, setCounters] = useState(0);
  const [blended, setBlended] = useState(false);
  const word = section.words[index];

  function selectWord(i) {
    setIndex(i);
    setCounters(0);
    setBlended(false);
  }

  return (
    <div className="stage-inner">
      <div className="section-kicker">Class Segmentation Board</div>
      <h2 className="section-title">{section.title}</h2>

      <div className="item-picker">
        {section.words.map((w, i) => (
          <button key={w.word} className={i === index ? 'active' : ''} onClick={() => selectWord(i)}>
            {pictureFor(w.word)} {w.word}
          </button>
        ))}
      </div>

      <p className="center-text muted">Place a counter on a square for each phoneme, then blend to read the word.</p>

      <div className="phoneme-boxes">
        {word.phonemes.map((p, i) => (
          <div key={i} className="phoneme-box" onClick={() => setCounters(i + 1)}>
            {i < counters ? '●' : ''}
          </div>
        ))}
      </div>

      <div className="word-reveal-target">
        {blended ? word.word : (counters > 0 ? word.phonemes.slice(0, counters).join('-') : '\u00A0')}
      </div>

      <div className="center-controls">
        <button className="pill-btn" onClick={() => setCounters(Math.min(counters + 1, word.phonemes.length))}>
          Add Counter
        </button>
        <button className="pill-btn filled" onClick={() => setBlended(true)} disabled={counters < word.phonemes.length}>
          Blend &amp; Read Word
        </button>
        <button className="pill-btn" onClick={() => { setCounters(0); setBlended(false); }}>
          Reset
        </button>
      </div>
    </div>
  );
}
