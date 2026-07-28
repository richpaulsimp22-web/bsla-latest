import { useState } from 'react';
import { pictureFor } from '../../data/wordPictures';

export default function OldMacDonald({ section }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const word = section.words[index];

  function next() {
    setRevealed(false);
    setIndex((index + 1) % section.words.length);
  }

  return (
    <div className="stage-inner">
      <div className="section-kicker">Singing Game</div>
      <h2 className="section-title">{section.title}</h2>

      <p className="center-text" style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
        🎵 "Old MacDonald had a farm, ei-ei-o, and on his farm he had a..." 🎵
      </p>

      <div className="phoneme-boxes">
        {word.phonemes.map((p, i) => (
          <div key={i} className="phoneme-box lit">{p}</div>
        ))}
      </div>

      <div className="word-reveal-target">
        {revealed ? <>{pictureFor(word.word)} {word.word}!</> : 'What animal is it?'}
      </div>

      <div className="center-controls">
        <button className="pill-btn filled" onClick={() => setRevealed(true)}>Reveal Animal</button>
        <button className="pill-btn" onClick={next}>Next Animal</button>
      </div>
    </div>
  );
}
