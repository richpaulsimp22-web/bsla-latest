import { iconFor, shorten } from '../data/teacherPanelHelpers';

export default function TeacherPanel({ section, lesson, onClose }) {
  return (
    <aside className="teacher-panel">
      <div className="teacher-panel-header">
        <span>Teacher Panel</span>
        <button className="icon-btn" onClick={onClose} title="Hide panel (T)" aria-label="Hide teacher panel">
          ✕
        </button>
      </div>
      <div className="teacher-panel-body">
        {lesson?.day && (
          <div className="teacher-block">
            <h4>Day</h4>
            <div className="teacher-line">
              <span className="teacher-line-icon">📅</span>
              <span className="teacher-line-text">{lesson.day} · {shorten(lesson.teachingSummary || '')}</span>
            </div>
          </div>
        )}

        {section.objective && (
          <div className="teacher-block">
            <h4>Objective</h4>
            <div className="teacher-objective">
              <span className="teacher-line-icon">🎯</span> {shorten(section.objective)}
            </div>
          </div>
        )}

        {section.teacherScript?.length > 0 && (
          <div className="teacher-block">
            <h4>Teacher Script &amp; Prompts</h4>
            {section.teacherScript.map((line, i) => (
              <div className="teacher-line" key={i}>
                <span className="teacher-line-icon">{iconFor(line)}</span>
                <span className="teacher-line-text">{shorten(line)}</span>
              </div>
            ))}
          </div>
        )}

        {section.extension && (
          <div className="teacher-block">
            <h4>Extension</h4>
            <div className="teacher-extension">
              <span className="teacher-line-icon">⭐</span> {shorten(section.extension)}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
