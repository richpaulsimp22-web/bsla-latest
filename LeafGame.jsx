import { useState } from 'react';
import { pictureFor } from '../../data/wordPictures';

export default function WordWizard({ section }) {
  const [shown, setShown] = useState({});

  const toggle = (key) => setShown((s) => ({ ...s, [key]: !s[key] }));

  return (
    <div className="stage-inner">
      <div className="section-kicker">Word Wizard</div>
      <h2 className="section-title">{section.title}</h2>
      <p className="center-text muted" style={{ marginBottom: '1.5rem' }}>
        Ask "Who can think of words that start with this sound?" — tap an example to reveal it if children need a prompt.
      </p>

      <div className="wizard-columns">
        {section.prompts.map((p) => (
          <div className="wizard-col" key={p.grapheme}>
            <div className="letter">{p.grapheme}</div>
            <div>
              {p.examples.map((ex) => {
                const key = `${p.grapheme}-${ex}`;
                return (
                  <span key={key} className="wizard-example" onClick={() => toggle(key)}>
                    {shown[key] ? `${pictureFor(ex)} ${ex}` : '?'}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
