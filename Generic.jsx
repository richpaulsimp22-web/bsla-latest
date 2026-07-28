import { useState } from 'react';
import { pictureFor } from '../../data/wordPictures';

export default function PhonemeIntro({ section }) {
  const [revealed, setRevealed] = useState({});

  const toggle = (word) => setRevealed((r) => ({ ...r, [word]: !r[word] }));

  return (
    <div className="stage-inner">
      <div className="section-kicker">Phoneme–Grapheme Teaching</div>
      <h2 className="section-title">{section.title}</h2>

      <div className="grapheme-hero">
        <div className="grapheme-card">{section.grapheme}</div>
        <div className="phoneme-tag">{section.phoneme}</div>
      </div>

      <p className="center-text muted" style={{ marginBottom: '1.5rem' }}>
        Tap each picture to reveal the word.
      </p>

      <div className="word-grid">
        {section.targetWords?.map((tw) => (
          <div
            key={tw.word}
            className={`word-tile ${revealed[tw.word] ? 'revealed' : ''}`}
            onClick={() => toggle(tw.word)}
          >
            <span className="picture-emoji">{pictureFor(tw.word)}</span>
            {revealed[tw.word] ? tw.word : '?'}
            {revealed[tw.word] && <div className="sentence">{tw.sentence}</div>}
          </div>
        ))}
      </div>

      {section.teReoWords?.length > 0 && (
        <>
          <p className="center-text muted" style={{ margin: '2rem 0 1rem' }}>
            Te reo Māori kupu
          </p>
          <div className="word-grid">
            {section.teReoWords.map((tw) => (
              <div
                key={tw.word}
                className={`word-tile ${revealed[tw.word] ? 'revealed' : ''}`}
                onClick={() => toggle(tw.word)}
              >
                <span className="picture-emoji">{pictureFor(tw.word)}</span>
                {revealed[tw.word] ? tw.word : '?'}
                {revealed[tw.word] && <div className="sentence">{tw.meaning}</div>}
                <div className="te-reo-badge">Te Reo</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
