export default function OralNarrative({ section }) {
  return (
    <div className="stage-inner">
      <div className="section-kicker">Oral Narrative &amp; Vocabulary</div>
      <h2 className="section-title">Read &amp; Talk About the Book</h2>
      <div className="card">
        <div className="narrative-lines">
          {section.teacherScript.map((line, i) => (
            <p className="narrative-line" key={i}>{line}</p>
          ))}
        </div>
      </div>
      <p className="kbd-hint">Open your selected story book now — this activity is guided by you, the teacher.</p>
    </div>
  );
}
