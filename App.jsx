import { useState } from 'react';
import { pictureFor } from '../../data/wordPictures';

export default function Segmenting({ section }) {
  const [index, setIndex] = useState(0);
  const [litCount, setLitCount] = useState(0);
  const [wordRevealed, setWordRevealed] = useState(false);
  const word = section.words[index];

  function selectWord(i) {
    setIndex(i);
    setLitCount(0);
    setWordRevealed(false);
  }

  function litNext() {
    if (litCount < word.phonemes.length) setLitCount(litCount + 1);
  }

  return (
    <div className="stage-inner">
      <div className="section-kicker">Segmenting</div>
      <h2 className="section-title">{section.title}</h2>

      <div className="item-picker">
        {section.words.map((w, i) => (
          <button key={w.word} className={i === index ? 'active' : ''} onClick={() => selectWord(i)}>
            {pictureFor(w.word)} {w.word}
          </button>
        ))}
      </div>

      <p className="center-text muted">
        Click each box (or click "Next Sound") as you say a phoneme with the class.
      </p>

      <div className="phoneme-boxes">
        {word.phonemes.map((p, i) => (
          <div
            key={i}
            className={`phoneme-box ${i < litCount ? 'lit' : ''}`}
            onClick={() => setLitCount(i + 1)}
          >
            {i < litCount ? p : ''}
          </div>
        ))}
      </div>

      <div className="word-reveal-target">
        {wordRevealed ? word.word : '\u00A0'}
      </div>

      <div className="center-controls">
        <button className="pill-btn" onClick={litNext} disabled={litCount >= word.phonemes.length}>
          Next Sound
        </button>
        <button className="pill-btn filled" onClick={() => setWordRevealed(true)}>
          Reveal Word
        </button>
        <button className="pill-btn" onClick={() => { setLitCount(0); setWordRevealed(false); }}>
          Reset
        </button>
      </div>
    </div>
  );
}
