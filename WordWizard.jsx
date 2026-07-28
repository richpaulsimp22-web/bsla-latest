export default function SmallGroupReading({ section }) {
  return (
    <div className="stage-inner">
      <div className="section-kicker">Wrap Up</div>
      <h2 className="section-title">{section.title}</h2>
      <div className="reading-note">
        {section.teacherScript.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </div>
  );
}
