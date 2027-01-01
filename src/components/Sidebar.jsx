import React, { useMemo, useState } from 'react';
import { CHAPTERS, getAllTrackableIds, getChapterItemIds } from '../data/chapters/index.js';

const SUB_SECTIONS = [
  { key: 'guide', label: 'Simplified Guide', icon: '📖' },
  { key: 'lab', label: 'Interactive Lab', icon: '🧪' },
  { key: 'code', label: 'Code Challenges', icon: '⌨' },
  { key: 'quiz', label: 'Bug Hunter & Quiz', icon: '✓' },
];

export default function Sidebar({
  view,
  examMode,
  activeChapterId,
  activeSubTab,
  expandedIds,
  completedIds,
  streak,
  theme,
  mobileOpen,
  onToggleMobile,
  onToggleExpand,
  onSetAllExpanded,
  onSelectOverview,
  onSelectChapter,
  onJumpToSection,
  onSelectExam,
  onToggleTheme,
  onResetProgress,
}) {
  const [query, setQuery] = useState('');

  const allIds = getAllTrackableIds();
  const doneTotal = allIds.filter((id) => completedIds.includes(id)).length;
  const pct = allIds.length ? Math.round((doneTotal / allIds.length) * 100) : 0;

  const trimmedQuery = query.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!trimmedQuery) {
      return CHAPTERS.map((ch) => ({ ch, matchedSections: ch.sections }));
    }
    return CHAPTERS.map((ch) => {
      const chMatches =
        ch.title.toLowerCase().includes(trimmedQuery) ||
        ch.shortTitle.toLowerCase().includes(trimmedQuery) ||
        ch.subtitle.toLowerCase().includes(trimmedQuery) ||
        `ch ${ch.number}`.includes(trimmedQuery) ||
        `chapter ${ch.number}`.includes(trimmedQuery);

      const matchedSections = ch.sections.filter((sec) => {
        const hay = [
          sec.title,
          sec.summary,
          ...(sec.bullets || []),
          sec.trap?.title || '',
          sec.trap?.body || '',
          sec.tip?.title || '',
          sec.tip?.body || '',
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(trimmedQuery);
      });

      if (!chMatches && matchedSections.length === 0) return null;
      return {
        ch,
        matchedSections: matchedSections.length > 0 ? matchedSections : ch.sections,
      };
    }).filter(Boolean);
  }, [trimmedQuery]);

  const allExpanded = CHAPTERS.every((ch) => expandedIds.includes(ch.id));

  const activeIdx = CHAPTERS.findIndex((c) => c.id === activeChapterId);
  const prevChapter = activeIdx > 0 ? CHAPTERS[activeIdx - 1] : null;
  const nextChapter = activeIdx >= 0 && activeIdx < CHAPTERS.length - 1 ? CHAPTERS[activeIdx + 1] : null;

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
        <a
          href="https://hadihaidar.tech"
          className="sidebar-home-link"
          aria-label="Return to hadihaidar.tech home"
        >
          <span aria-hidden="true">←</span>
          <span>Back to hadihaidar.tech</span>
        </a>

        <div className="sidebar-header">
          <div className="brand-mark">{'{ }'}</div>
          <div>
            <div className="brand-title">CSC 125 · OOP I</div>
            <div className="brand-sub">Java Study Studio · Ch 1–11</div>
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

        <div className="sidebar-search">
          <svg className="sidebar-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="text"
            className="sidebar-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter chapters & topics..."
            aria-label="Filter chapters and topics"
          />
          {query && (
            <button
              type="button"
              className="sidebar-search-clear"
              aria-label="Clear filter"
              onClick={() => setQuery('')}
            >
              ×
            </button>
          )}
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

          <div className="nav-section-row">
            <span className="nav-section-label">Chapters (1–11)</span>
            {!trimmedQuery && (
              <button
                type="button"
                className="nav-expand-all"
                onClick={() => onSetAllExpanded(!allExpanded)}
              >
                {allExpanded ? 'Collapse all' : 'Expand all'}
              </button>
            )}
          </div>

          {filteredChapters.length === 0 && (
            <div className="sidebar-empty">
              No chapters match "{query}".
            </div>
          )}

          {filteredChapters.map(({ ch, matchedSections }) => {
            const ids = getChapterItemIds(ch);
            const done = ids.filter((id) => completedIds.includes(id)).length;
            const chPct = ids.length ? Math.round((done / ids.length) * 100) : 0;
            const isComplete = done === ids.length && ids.length > 0;
            const isActiveChapter = view === 'chapter' && activeChapterId === ch.id;
            const isExpanded = trimmedQuery ? true : expandedIds.includes(ch.id);

            return (
              <div key={ch.id} className="chapter-group">
                <div className={`chapter-nav-row ${isActiveChapter ? 'active' : ''}`}>
                  <button
                    type="button"
                    className="chapter-nav-main"
                    onClick={() => onSelectChapter(ch.id, 'guide')}
                  >
                    <span
                      className="ch-accent-dot"
                      style={{ background: ch.accent }}
                      aria-hidden="true"
                    />
                    <span className={`ch-num ${isComplete ? 'done' : ''}`}>
                      {isComplete ? '✓' : String(ch.number).padStart(2, '0')}
                    </span>
                    <span className="nav-item-label">{ch.shortTitle}</span>
                    <span className={`nav-badge ${isComplete ? 'complete' : ''}`}>
                      {done}/{ids.length}
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`chapter-chevron ${isExpanded ? 'open' : ''}`}
                    aria-label={`${isExpanded ? 'Collapse' : 'Expand'} Chapter ${ch.number}`}
                    aria-expanded={isExpanded}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleExpand(ch.id);
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="m9 6 6 6-6 6" />
                    </svg>
                  </button>
                  <div className="chapter-mini-bar" aria-hidden="true">
                    <div
                      className="chapter-mini-fill"
                      style={{
                        width: `${chPct}%`,
                        background: isComplete ? 'var(--success)' : ch.accent,
                      }}
                    />
                  </div>
                </div>

                {isExpanded && (
                  <div className="subnav-list" style={{ borderLeftColor: `${ch.accent}66` }}>
                    {SUB_SECTIONS.map((sub) => {
                      const stats = getSubCount(ch, sub.key);
                      const isSubDone = stats && stats.done === stats.total && stats.total > 0;
                      const isSubActive = isActiveChapter && activeSubTab === sub.key;
                      const showAnchors =
                        sub.key === 'guide' &&
                        ((isActiveChapter && activeSubTab === 'guide') || Boolean(trimmedQuery));

                      return (
                        <div key={sub.key}>
                          <button
                            type="button"
                            className={`subnav-item ${isSubActive ? 'active' : ''}`}
                            onClick={() => onSelectChapter(ch.id, sub.key)}
                          >
                            <span className="subnav-left">
                              <span className="subnav-icon" aria-hidden="true">{sub.icon}</span>
                              <span>{sub.label}</span>
                            </span>
                            {stats && (
                              <span className={`subnav-count ${isSubDone ? 'complete' : ''}`}>
                                {stats.done}/{stats.total}
                              </span>
                            )}
                          </button>

                          {showAnchors && matchedSections.length > 0 && (
                            <div className="anchor-list">
                              {matchedSections.map((sec) => (
                                <button
                                  key={sec.id}
                                  type="button"
                                  className="anchor-item"
                                  title={sec.title}
                                  onClick={() => onJumpToSection(ch.id, sec.id)}
                                >
                                  {sec.title}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <div className="nav-section-label">Review & Exams</div>
          <button
            type="button"
            className={`nav-item ${view === 'exam' && examMode === 'midterm' ? 'active' : ''}`}
            onClick={() => onSelectExam('midterm')}
          >
            <span className="ch-num">★</span>
            <span className="nav-item-label">Midterm Mock</span>
            <span className="nav-badge">20 pts</span>
          </button>
          <button
            type="button"
            className={`nav-item ${view === 'exam' && examMode === 'final' ? 'active' : ''}`}
            onClick={() => onSelectExam('final')}
          >
            <span className="ch-num">◆</span>
            <span className="nav-item-label">Final Exam Mock</span>
            <span className="nav-badge">30 pts</span>
          </button>
          <button
            type="button"
            className={`nav-item ${view === 'exam' && examMode === 'custom' ? 'active' : ''}`}
            onClick={() => onSelectExam('custom')}
          >
            <span className="ch-num">↻</span>
            <span className="nav-item-label">Custom Practice</span>
          </button>
        </nav>

        {view === 'chapter' && (
          <div className="sidebar-stepper" aria-label="Quick chapter navigation">
            <button
              type="button"
              className="stepper-btn"
              disabled={!prevChapter}
              title={prevChapter ? `Chapter ${prevChapter.number}: ${prevChapter.shortTitle} (Alt+↑)` : 'First chapter'}
              onClick={() => prevChapter && onSelectChapter(prevChapter.id, activeSubTab)}
            >
              ← {prevChapter ? `Ch ${prevChapter.number}` : 'Start'}
            </button>
            <span className="stepper-pos">Ch {activeIdx + 1} / {CHAPTERS.length}</span>
            <button
              type="button"
              className="stepper-btn"
              disabled={!nextChapter}
              title={nextChapter ? `Chapter ${nextChapter.number}: ${nextChapter.shortTitle} (Alt+↓)` : 'Last chapter'}
              onClick={() => nextChapter && onSelectChapter(nextChapter.id, activeSubTab)}
            >
              {nextChapter ? `Ch ${nextChapter.number}` : 'End'} →
            </button>
          </div>
        )}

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
