import React from 'react';
import { CHAPTERS, getAllTrackableIds, getChapterItemIds } from '../data/chapters/index.js';

export default function Overview({ completedIds, streak, onSelectChapter, onSelectExam }) {
  const allIds = getAllTrackableIds();
  const totalDone = allIds.filter((id) => completedIds.includes(id)).length;
  const pct = allIds.length ? Math.round((totalDone / allIds.length) * 100) : 0;

  const nextChapter =
    CHAPTERS.find((ch) => getChapterItemIds(ch).some((id) => !completedIds.includes(id))) ||
    CHAPTERS[0];

  return (
    <div>
      <div className="page-header">
        <div className="eyebrow">CSC 125 · Fall 2026 · Interactive Java Study Studio</div>
        <h1 className="page-title">Master Chapters 1–11 the Visual Way</h1>
        <p className="page-subtitle">
          Every chapter is simplified into bite-sized concepts, an interactive lab, live code checks that flash{' '}
          <strong style={{ color: 'var(--success-text)' }}>✓ CORRECT</strong> or{' '}
          <strong style={{ color: 'var(--error-text)' }}>✗ NOT QUITE</strong>, and bug-hunting practice pulled directly from your slides.
        </p>
      </div>

      <div className="hero-card">
        <div style={{ flex: 1, minWidth: 240 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>
            Recommended Next Step: Chapter {nextChapter.number} — {nextChapter.shortTitle}
          </div>
          <p className="muted small" style={{ margin: '0 0 14px' }}>
            Learn cleanly from top to bottom using the left sidebar: Guide → Interactive Lab → Code Challenges → Bug Hunter & Quiz.
          </p>
          <div className="btn-row">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onSelectChapter(nextChapter.id, 'guide')}
            >
              Start / Continue Ch {nextChapter.number} →
            </button>
            <button type="button" className="btn" onClick={onSelectExam}>
              Launch Exam Simulator
            </button>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat-chip">
            <div className="stat-value" style={{ color: 'var(--accent)' }}>{pct}%</div>
            <div className="stat-label">Mastered</div>
          </div>
          <div className="stat-chip">
            <div className="stat-value" style={{ color: 'var(--success-text)' }}>{totalDone}/{allIds.length}</div>
            <div className="stat-label">Checks Passed</div>
          </div>
          <div className="stat-chip">
            <div className="stat-value" style={{ color: 'var(--warning-text)' }}>🔥 {streak}</div>
            <div className="stat-label">Current Streak</div>
          </div>
        </div>
      </div>

      <div className="section-heading-row">
        <h2>Your 11-Chapter Roadmap</h2>
        <span className="small muted">Complete CSC 125 curriculum — Ch 1–11</span>
      </div>

      <div className="grid-5">
        {CHAPTERS.map((ch) => {
          const ids = getChapterItemIds(ch);
          const done = ids.filter((id) => completedIds.includes(id)).length;
          const chPct = ids.length ? Math.round((done / ids.length) * 100) : 0;
          const isComplete = done === ids.length && ids.length > 0;

          return (
            <div key={ch.id} className="chapter-card">
              <div className="chapter-card-top">
                <span className={`ch-pill ${isComplete ? 'done' : ''}`}>
                  {isComplete ? `✓ CH ${ch.number} DONE` : `CHAPTER ${ch.number}`}
                </span>
                <span className="small muted">~{ch.estimatedMinutes}m</span>
              </div>

              <div>
                <h3 style={{ margin: '0 0 4px', fontSize: 16.5, fontWeight: 700 }}>{ch.title}</h3>
                <p className="small muted" style={{ margin: 0 }}>{ch.subtitle}</p>
              </div>

              <div>
                <div className="progress-track">
                  <div
                    className={`progress-fill ${isComplete ? 'success' : ''}`}
                    style={{ width: `${chPct}%` }}
                  />
                </div>
                <div className="progress-meta">
                  <span>{done} / {ids.length} mastered</span>
                  <span>{chPct}%</span>
                </div>
              </div>

              <div className="chapter-card-actions">
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => onSelectChapter(ch.id, 'guide')}
                >
                  Guide
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onSelectChapter(ch.id, 'lab')}
                >
                  Lab
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onSelectChapter(ch.id, 'code')}
                >
                  Code ({ch.codeLabs.length + ch.predictOutputs.length})
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onSelectChapter(ch.id, 'quiz')}
                >
                  Quiz ({ch.bugHunters.length + ch.quickChecks.length})
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
