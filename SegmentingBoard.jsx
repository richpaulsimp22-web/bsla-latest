import { useState } from 'react';
import { pictureFor } from '../../data/wordPictures';

export default function Blending({ section }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [litCount, setLitCount] = useState(0);
  const word = section.words[index];

  function selectWord(i) {
    setIndex(i);
    setRevealed(false);
    setLitCount(0);
  }

  return (
    <div className="stage-inner">
      <div className="section-kicker">Blending</div>
      <h2 className="section-title">{section.title}</h2>

      <div className="item-picker">
        {section.words.map((w, i) => (
          <button key={w.word} className={i === index ? 'active' : ''} onClick={() => selectWord(i)}>
            Word {i + 1}
          </button>
        ))}
      </div>

      <p className="center-text muted">
        Say each sound slowly, lighting up the boxes. Let students guess the word before revealing.
      </p>

      <div className="phoneme-boxes">
        {word.phonemes.map((p, i) => (
          <div key={i} className={`phoneme-box ${i < litCount ? 'lit' : ''}`} onClick={() => setLitCount(i + 1)}>
            {i < litCount ? p : ''}
          </div>
        ))}
      </div>

      <div className="word-reveal-target">
        {revealed ? (
          <>
            {pictureFor(word.word)} {word.word}
          </>
        ) : '\u00A0'}
      </div>

      <div className="center-controls">
        <button className="pill-btn" onClick={() => setLitCount(Math.min(litCount + 1, word.phonemes.length))}>
          Say Next Sound
        </button>
        <button className="pill-btn filled" onClick={() => { setLitCount(word.phonemes.length); setRevealed(true); }}>
          Reveal Word
        </button>
        <button className="pill-btn" onClick={() => { setLitCount(0); setRevealed(false); }}>
          Reset
        </button>
      </div>
    </div>
  );
}
