import { useState } from 'react';
import { pictureFor } from '../../data/wordPictures';

export default function SoundSort({ section }) {
  const [placed, setPlaced] = useState({}); // word -> { column, correct }
  const [dragWord, setDragWord] = useState(null);
  const [dragOverCol, setDragOverCol] = useState(null);

  const remaining = section.words.filter((w) => !placed[w.word]);

  function place(word, column) {
    const wordObj = section.words.find((w) => w.word === word);
    const correctColumn = wordObj.isTarget ? section.targetPhoneme : section.distractorPhoneme;
    setPlaced((p) => ({ ...p, [word]: { column, correct: column === correctColumn } }));
    setDragOverCol(null);
  }

  function handleTapPlace(word, column) {
    place(word, column);
  }

  const columns = [section.targetPhoneme, section.distractorPhoneme];

  return (
    <div className="stage-inner">
      <div className="section-kicker">Phonological Awareness</div>
      <h2 className="section-title">{section.title}</h2>

      <p className="center-text muted">
        Drag each word (or tap it, then tap a column) to sort by its first sound.
      </p>

      <div className="sort-pool">
        {remaining.map((w) => (
          <div
            key={w.word}
            className="sort-chip"
            draggable
            onDragStart={() => setDragWord(w.word)}
            onClick={() => setDragWord(dragWord === w.word ? null : w.word)}
            style={dragWord === w.word ? { outline: '3px solid #b8894f' } : undefined}
          >
            {pictureFor(w.word)} {w.word}
          </div>
        ))}
        {remaining.length === 0 && <span className="muted">All words sorted! 🎉</span>}
      </div>

      <div className="sort-columns">
        {columns.map((col) => (
          <div
            key={col}
            className={`sort-column ${dragOverCol === col ? 'drag-over' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragOverCol(col); }}
            onDragLeave={() => setDragOverCol(null)}
            onDrop={(e) => { e.preventDefault(); if (dragWord) place(dragWord, col); setDragWord(null); }}
            onClick={() => { if (dragWord) { handleTapPlace(dragWord, col); setDragWord(null); } }}
          >
            <h3>/{col}/</h3>
            <div>
              {Object.entries(placed)
                .filter(([, v]) => v.column === col)
                .map(([word, v]) => (
                  <span key={word} className={`dropped-chip ${v.correct ? 'correct' : 'incorrect'}`}>
                    {pictureFor(word)} {word}
                  </span>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
