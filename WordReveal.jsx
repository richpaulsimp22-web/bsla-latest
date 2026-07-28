export default function Generic({ section }) {
  return (
    <div className="stage-inner">
      <div className="section-kicker">Teaching Activity</div>
      <h2 className="section-title">{section.title}</h2>
      <div className="card">
        {section.objective && <p className="teacher-objective center-text">{section.objective}</p>}
        <div className="narrative-lines">
          {section.teacherScript?.map((line, i) => (
            <p className="narrative-line" key={i}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
