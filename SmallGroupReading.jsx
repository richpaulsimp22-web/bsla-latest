import { useMemo, useState } from 'react';

function diffHighlight(prev, curr) {
  // Returns curr's letters as an array of {char, changed} by aligning from both ends.
  if (!prev) return curr.split('').map((c) => ({ char: c, changed: false }));
  const a = prev.split('');
  const b = curr.split('');
  const result = b.map((c) => ({ char: c, changed: true }));
  // mark matching prefix
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) {
    result[i].changed = false;
    i++;
  }
  // mark matching suffix
  let j = 0;
  while (
    j < a.length - i &&
    j < b.length - i &&
    a[a.length - 1 - j] === b[b.length - 1 - j]
  ) {
    result[b.length - 1 - j].changed = false;
    j++;
  }
  return result;
}

export default function WordChain({ section }) {
  const [chainIndex, setChainIndex] = useState(0);
  const [step, setStep] = useState(0);
  const chain = section.chains[chainIndex];

  const letters = useMemo(
    () => diffHighlight(step > 0 ? chain[step - 1] : null, chain[step]),
    [chain, step]
  );

  function next() {
    setStep((s) => Math.min(s + 1, chain.length - 1));
  }
  function selectChain(i) {
    setChainIndex(i);
    setStep(0);
  }

  return (
    <div className="stage-inner">
      <div className="section-kicker">Phoneme Manipulation</div>
      <h2 className="section-title">Word Chain</h2>

      {section.chains.length > 1 && (
        <div className="item-picker">
          {section.chains.map((c, i) => (
            <button key={i} className={i === chainIndex ? 'active' : ''} onClick={() => selectChain(i)}>
              Chain {i + 1}
            </button>
          ))}
        </div>
      )}

      <p className="center-text muted" style={{ marginBottom: '1.5rem' }}>
        Change one sound at a time. Click "Next Word" to reveal the next step in the chain
        — the changed letters light up.
      </p>

      <div className="phoneme-boxes" style={{ minHeight: 100 }}>
        {letters.map((l, i) => (
          <div key={i} className={`phoneme-box ${l.changed ? 'lit' : ''}`} style={{ width: 64, height: 64, fontSize: '1.5rem' }}>
            {l.char}
          </div>
        ))}
      </div>

      <div className="word-reveal-target" style={{ fontSize: '1.6rem' }}>
        Step {step + 1} of {chain.length}
      </div>

      <div className="center-controls">
        <button className="pill-btn" onClick={() => setStep((s) => Math.max(s - 1, 0))} disabled={step === 0}>
          ← Previous Word
        </button>
        <button className="pill-btn filled" onClick={next} disabled={step === chain.length - 1}>
          Next Word →
        </button>
        <button className="pill-btn" onClick={() => setStep(0)}>Restart Chain</button>
      </div>
    </div>
  );
}
