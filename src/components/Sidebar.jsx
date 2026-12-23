import React from 'react';
import { CHAPTERS, getAllTrackableIds, getChapterItemIds } from '../data/chapters/index.js';

const SUB_SECTIONS = [
  { key: 'guide', label: 'Simplified Guide' },
  { key: 'lab', label: 'Interactive Lab' },
  { key: 'code', label: 'Code Challenges' },
  { key: 'quiz', label: 'Bug Hunter & Quiz' },
];

export default function Sidebar({
  view,
  activeChapterId,
  activeSubTab,
  completedIds,
  streak,
  theme,
  mobileOpen,
  onToggleMobile,
  onSelectOverview,
  onSelectChapter,
  onSelectExam,
  onToggleTheme,
  onResetProgress,
}) {
  const allIds = getAllTrackableIds();
  const doneTotal = allIds.filter((id) => completedIds.includes(id)).length;
  const pct = allIds.length ? Math.round((doneTotal / allIds.length) * 100) : 0;

  const getSubCount = (ch, key) => {
    if (key === 'code') {
      const ids = [...ch.codeLabs, ...ch.predictOutputs].map((i) => i.id);
      return { done: ids.filter((id) => completedIds.includes(id)).length, total: ids.length };
    }
    if (key === 'quiz') {
      const ids = [...ch.bugHunters, ...ch.quickChecks].map((i) => i.id);
      return { done: ids.filter((id) => completedIds.includes(id)).length, total: ids.length };
    }
    return null;
  };

  return (
    <>
      <button
        type="button"
        className="mobile-toggle"
        aria-label="Toggle navigation menu"
        onClick={onToggleMobile}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          {mobileOpen ? (
            <path d="M18 6L6 18M6 6l12 12" />
          ) : (
            <path d="M3 6h18M3 12h18M3 18h18" />
          )}
        </svg>
      </button>

      <div
        className={`sidebar-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={onToggleMobile}
      />

      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Left vertical navigation">
        <div className="sidebar-header">
          <div className="brand-mark">{'{ }'}</div>
          <div>
            <div className="brand-title">CSC 125 · OOP I</div>
            <div className="brand-sub">Java Study Studio · Ch 1–5</div>
          </div>
        </div>

        <div className="sidebar-progress">
          <div className="sidebar-progress-row">
            <span>Mastery Progress</span>
            <span className="streak-pill">🔥 {streak}</span>
          </div>
          <div className="progress-track">
            <div
              className={`progress-fill ${pct === 100 ? 'success' : ''}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="progress-meta">
            <span>{doneTotal} / {allIds.length} checks</span>
            <span>{pct}%</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button
            type="button"
            className={`nav-item ${view === 'overview' ? 'active' : ''}`}
            onClick={onSelectOverview}
          >
            <span className="ch-num">◎</span>
            <span className="nav-item-label">Study Roadmap</span>
          </button>

          <div className="nav-section-label">Chapters (1–5)</div>

          {CHAPTERS.map((ch) => {
            const ids = getChapterItemIds(ch);
            const done = ids.filter((id) => completedIds.includes(id)).length;
            const isComplete = done === ids.length && ids.length > 0;
            const isActiveChapter = view === 'chapter' && activeChapterId === ch.id;

            return (
              <div key={ch.id}>
                <button
                  type="button"
                  className={`nav-item ${isActiveChapter ? 'active' : ''}`}
                  onClick={() => onSelectChapter(ch.id, 'guide')}
                >
                  <span className={`ch-num ${isComplete ? 'done' : ''}`}>
                    {isComplete ? '✓' : `0${ch.number}`}
                  </span>
                  <span className="nav-item-label">{ch.shortTitle}</span>
                  <span className={`nav-badge ${isComplete ? 'complete' : ''}`}>
                    {done}/{ids.length}
                  </span>
                </button>

                {isActiveChapter && (
                  <div className="subnav-list">
                    {SUB_SECTIONS.map((sub) => {
                      const stats = getSubCount(ch, sub.key);
                      const isSubDone = stats && stats.done === stats.total && stats.total > 0;
                      return (
                        <button
                          key={sub.key}
                          type="button"
                          className={`subnav-item ${activeSubTab === sub.key ? 'active' : ''}`}
                          onClick={() => onSelectChapter(ch.id, sub.key)}
                        >
                          <span>{sub.label}</span>
                          {stats && (
                            <span className={`subnav-count ${isSubDone ? 'complete' : ''}`}>
                              {stats.done}/{stats.total}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <div className="nav-section-label">Review</div>
          <button
            type="button"
            className={`nav-item ${view === 'exam' ? 'active' : ''}`}
            onClick={onSelectExam}
          >
            <span className="ch-num">★</span>
            <span className="nav-item-label">Exam Simulator</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <button type="button" className="footer-btn" onClick={onToggleTheme}>
            <span>Theme</span>
            <strong>{theme === 'dark' ? '🌙 Dark' : '☀️ Light'}</strong>
          </button>
          <button type="button" className="footer-btn danger" onClick={onResetProgress}>
            <span>Reset Progress</span>
            <span>↺</span>
          </button>
        </div>
      </aside>
    </>
  );
}
