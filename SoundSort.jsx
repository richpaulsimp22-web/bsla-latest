import { useState } from 'react';

export default function FindTargetWord({ section }) {
  const [pairIndex, setPairIndex] = useState(0);
  const [shuffled, setShuffled] = useState(false);
  const [choice, setChoice] = useState(null);
  const [askingFor, setAskingFor] = useState('target');
  const pair = section.wordPairs[pairIndex];

  const displayWords = shuffled ? [pair.distractor, pair.target] : [pair.target, pair.distractor];

  function choose(word) {
    const correctWord = askingFor === 'target' ? pair.target : pair.distractor;
    setChoice({ word, correct: word === correctWord });
  }

  function shuffle() {
    setShuffled((s) => !s);
    setChoice(null);
  }

  function nextPair() {
    setPairIndex((pairIndex + 1) % section.wordPairs.length);
    setChoice(null);
    setShuffled(false);
    setAskingFor(Math.random() > 0.5 ? 'target' : 'distractor');
  }

  const askWord = askingFor === 'target' ? pair.target : pair.distractor;

  return (
    <div className="stage-inner">
      <div className="section-kicker">Link to Reading &amp; Writing</div>
      <h2 className="section-title">{section.title}</h2>

      <p className="center-text" style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>
        Which word says <strong>"{askWord}"</strong>?
      </p>

      <div className="target-word-stage">
        {displayWords.map((w) => (
          <div
            key={w}
            className={
              'target-word-card ' +
              (choice?.word === w ? (choice.correct ? 'chosen-correct' : 'chosen-wrong') : '')
            }
            onClick={() => choose(w)}
          >
            {w}
          </div>
        ))}
      </div>

      <div className="center-controls">
        <button className="pill-btn" onClick={shuffle}>Shuffle Cards</button>
        <button className="pill-btn filled" onClick={nextPair}>Next Pair</button>
      </div>
    </div>
  );
}
