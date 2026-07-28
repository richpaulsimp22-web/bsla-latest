import { useCallback, useState } from 'react';
import { getLesson, getWeek } from '../data';
import ActivityRenderer from './ActivityRenderer';
import TeacherPanel from './TeacherPanel';
import { useFullscreen } from '../hooks/useFullscreen';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';

const TAUMATA_LABELS = {
  taumata1: 'Taumata 1', taumata2: 'Taumata 2', taumata3: 'Taumata 3',
  taumata4: 'Taumata 4', taumata5: 'Taumata 5', taumata6: 'Taumata 6', tier2: 'Tier 2',
};

export default function LessonPlayer({ selection, onHome }) {
  const lesson = getLesson(selection.taumataId, selection.week, selection.lessonNumber);
  const week = getWeek(selection.taumataId, selection.week);
  const [stepIndex, setStepIndex] = useState(0);
  const [teacherPanelOpen, setTeacherPanelOpen] = useState(true);
  const [presentationMode, setPresentationMode] = useState(false);
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  const sections = lesson?.sections || [];
  const total = sections.length;
  const currentSection = sections[stepIndex];

  const goNext = useCallback(() => setStepIndex((i) => Math.min(i + 1, total - 1)), [total]);
  const goPrev = useCallback(() => setStepIndex((i) => Math.max(i - 1, 0)), []);

  useKeyboardShortcuts({
    onNext: goNext,
    onPrevious: goPrev,
    onFullscreen: toggleFullscreen,
    onEscape: () => { if (isFullscreen) toggleFullscreen(); },
    onToggleTeacherPanel: () => setTeacherPanelOpen((v) => !v),
    onTogglePresentation: () => setPresentationMode((v) => !v),
  });

  if (!lesson) {
    return (
      <div className="lesson-shell">
        <div className="stage">
          <div className="stage-inner center-text">
            <h2>Lesson not found</h2>
            <button className="nav-btn primary" onClick={onHome}>Back Home</button>
          </div>
        </div>
      </div>
    );
  }

  const progressPct = total ? ((stepIndex + 1) / total) * 100 : 0;

  return (
    <div className={`lesson-shell ${presentationMode ? 'presentation' : ''}`}>
      <div className="lesson-topbar">
        <div className="topbar-left">
          <button className="logo-home-btn" onClick={onHome} title="Back to Home">
            <span className="logo-mark">B</span>
            <span className="logo-word meta-hide">BSLA</span>
          </button>
          <div className="lesson-meta meta-hide">
            <span className="taumata">{TAUMATA_LABELS[selection.taumataId]} · {week?.weekLabel || `Week ${selection.week}`}</span>
            <span className="title">Lesson {lesson.lessonNumber} — {lesson.title}</span>
          </div>
        </div>
        <div className="topbar-controls">
          <button
            className={`icon-btn meta-hide ${teacherPanelOpen ? 'active' : ''}`}
            onClick={() => setTeacherPanelOpen((v) => !v)}
            title="Toggle Teacher Panel (T)"
          >
            📋
          </button>
          <button
            className={`icon-btn ${presentationMode ? 'active' : ''}`}
            onClick={() => setPresentationMode((v) => !v)}
            title="Presentation Mode (P)"
          >
            🖥️
          </button>
          <button className="icon-btn" onClick={toggleFullscreen} title="Fullscreen (F)">
            {isFullscreen ? '⤢' : '⛶'}
          </button>
        </div>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <div className="lesson-body">
        <div className="stage">
          {currentSection && <ActivityRenderer section={currentSection} />}
        </div>
        {teacherPanelOpen && (
          <TeacherPanel section={currentSection} lesson={lesson} onClose={() => setTeacherPanelOpen(false)} />
        )}
      </div>

      <div className="lesson-nav">
        <button className="nav-btn" onClick={goPrev} disabled={stepIndex === 0}>← Previous</button>

        <div className="nav-center">
          <button className="nav-btn ghost meta-hide" onClick={() => setStepIndex(0)} disabled={stepIndex === 0} title="Reset to the first activity">
            ⟲ Start of Lesson
          </button>
          <div className="step-dots">
            {sections.map((s, i) => (
              <button
                key={i}
                className={`step-dot ${i === stepIndex ? 'current' : i < stepIndex ? 'done' : ''}`}
                onClick={() => setStepIndex(i)}
                title={s.title}
              />
            ))}
          </div>
        </div>

        <button className="nav-btn primary" onClick={goNext} disabled={stepIndex === total - 1}>Next →</button>
      </div>
    </div>
  );
}
