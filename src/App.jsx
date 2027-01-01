import React, { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Overview from './components/Overview.jsx';
import LessonView from './components/LessonView.jsx';
import CodeChallengesView from './components/CodeChallengesView.jsx';
import BugHunterQuizView from './components/BugHunterQuizView.jsx';
import ExamSimulator from './components/ExamSimulator.jsx';
import Ch1Visualizer from './components/visualizers/Ch1Visualizer.jsx';
import Ch2Visualizer from './components/visualizers/Ch2Visualizer.jsx';
import Ch3Visualizer from './components/visualizers/Ch3Visualizer.jsx';
import Ch4Visualizer from './components/visualizers/Ch4Visualizer.jsx';
import Ch5Visualizer from './components/visualizers/Ch5Visualizer.jsx';
import Ch6Visualizer from './components/visualizers/Ch6Visualizer.jsx';
import Ch7Visualizer from './components/visualizers/Ch7Visualizer.jsx';
import Ch8Visualizer from './components/visualizers/Ch8Visualizer.jsx';
import Ch9Visualizer from './components/visualizers/Ch9Visualizer.jsx';
import Ch10Visualizer from './components/visualizers/Ch10Visualizer.jsx';
import Ch11Visualizer from './components/visualizers/Ch11Visualizer.jsx';
import { CHAPTERS, getChapterById } from './data/chapters/index.js';

const STORAGE_KEY = 'csc125_study_v1';

const VISUALIZERS = {
  ch1: Ch1Visualizer,
  ch2: Ch2Visualizer,
  ch3: Ch3Visualizer,
  ch4: Ch4Visualizer,
  ch5: Ch5Visualizer,
  ch6: Ch6Visualizer,
  ch7: Ch7Visualizer,
  ch8: Ch8Visualizer,
  ch9: Ch9Visualizer,
  ch10: Ch10Visualizer,
  ch11: Ch11Visualizer,
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedIds: [], streak: 0, theme: 'dark' };
    const parsed = JSON.parse(raw);
    return {
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
      theme: parsed.theme === 'light' ? 'light' : 'dark',
    };
  } catch {
    return { completedIds: [], streak: 0, theme: 'dark' };
  }
}

export default function App() {
  const initial = loadInitialState();
  const [view, setView] = useState('overview');
  const [examMode, setExamMode] = useState('midterm');
  const [activeChapterId, setActiveChapterId] = useState('ch1');
  const [activeSubTab, setActiveSubTab] = useState('guide');
  const [expandedIds, setExpandedIds] = useState(['ch1']);
  const [pendingSectionId, setPendingSectionId] = useState(null);
  const [completedIds, setCompletedIds] = useState(initial.completedIds);
  const [streak, setStreak] = useState(initial.streak);
  const [theme, setTheme] = useState(initial.theme);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ completedIds, streak, theme })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds, streak, theme]);

  useEffect(() => {
    if (!pendingSectionId || view !== 'chapter' || activeSubTab !== 'guide') return undefined;
    const timer = setTimeout(() => {
      const el = document.getElementById(pendingSectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setPendingSectionId(null);
    }, 60);
    return () => clearTimeout(timer);
  }, [pendingSectionId, view, activeChapterId, activeSubTab]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (view !== 'chapter') return;
      const idx = CHAPTERS.findIndex((c) => c.id === activeChapterId);
      const nextIdx = e.key === 'ArrowDown' ? idx + 1 : idx - 1;
      if (nextIdx >= 0 && nextIdx < CHAPTERS.length) {
        e.preventDefault();
        const target = CHAPTERS[nextIdx];
        setActiveChapterId(target.id);
        setExpandedIds((prev) => (prev.includes(target.id) ? prev : [...prev, target.id]));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, activeChapterId]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleExpand = (chapterId) => {
    setExpandedIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const handleSetAllExpanded = (expandAll) => {
    setExpandedIds(expandAll ? CHAPTERS.map((c) => c.id) : [activeChapterId]);
  };

  const handleSelectOverview = () => {
    setView('overview');
    setMobileOpen(false);
    scrollToTop();
  };

  const handleSelectChapter = (chapterId, subTab = 'guide') => {
    setView('chapter');
    setActiveChapterId(chapterId);
    setActiveSubTab(subTab);
    setExpandedIds((prev) => (prev.includes(chapterId) ? prev : [...prev, chapterId]));
    setMobileOpen(false);
    scrollToTop();
  };

  const handleJumpToSection = (chapterId, sectionId) => {
    setView('chapter');
    setActiveChapterId(chapterId);
    setActiveSubTab('guide');
    setExpandedIds((prev) => (prev.includes(chapterId) ? prev : [...prev, chapterId]));
    setPendingSectionId(sectionId);
    setMobileOpen(false);
  };

  const handleSelectExam = (mode = 'midterm') => {
    setExamMode(mode);
    setView('exam');
    setMobileOpen(false);
    scrollToTop();
  };

  const handleResult = (itemId, isCorrect) => {
    if (isCorrect) {
      setStreak((s) => s + 1);
      setCompletedIds((prev) => (prev.includes(itemId) ? prev : [...prev, itemId]));
    } else {
      setStreak(0);
    }
  };

  const handleResetProgress = () => {
    if (window.confirm('Reset all mastery progress and streak back to 0?')) {
      setCompletedIds([]);
      setStreak(0);
    }
  };

  const activeChapter = getChapterById(activeChapterId);
  const activeIdx = CHAPTERS.findIndex((c) => c.id === activeChapter.id);
  const nextChapter = activeIdx < CHAPTERS.length - 1 ? CHAPTERS[activeIdx + 1] : null;
  const Visualizer = VISUALIZERS[activeChapter.id];

  const subLabels = {
    guide: 'Simplified Guide',
    lab: 'Interactive Lab',
    code: 'Code Challenges',
    quiz: 'Bug Hunter & Quiz',
  };

  return (
    <div className="app-shell">
      <a
        href="https://hadihaidar.tech"
        className="mobile-home-link"
        aria-label="Visit owner website (hadihaidar.tech)"
      >
        <span aria-hidden="true">←</span>
        <span>Owner website</span>
      </a>

      <Sidebar
        view={view}
        examMode={examMode}
        activeChapterId={activeChapterId}
        activeSubTab={activeSubTab}
        expandedIds={expandedIds}
        completedIds={completedIds}
        streak={streak}
        theme={theme}
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen((o) => !o)}
        onToggleExpand={handleToggleExpand}
        onSetAllExpanded={handleSetAllExpanded}
        onSelectOverview={handleSelectOverview}
        onSelectChapter={handleSelectChapter}
        onJumpToSection={handleJumpToSection}
        onSelectExam={handleSelectExam}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onResetProgress={handleResetProgress}
      />

      <main className="main-content">
        <div className="content-container">
          {view === 'overview' && (
            <Overview
              completedIds={completedIds}
              streak={streak}
              onSelectChapter={handleSelectChapter}
              onSelectExam={() => handleSelectExam('midterm')}
            />
          )}

          {view === 'exam' && (
            <ExamSimulator
              key={examMode}
              initialMode={examMode}
              onRecordResult={handleResult}
            />
          )}

          {view === 'chapter' && (
            <div>
              <div className="page-header">
                <div className="eyebrow">
                  Chapter {activeChapter.number} · {subLabels[activeSubTab]}
                </div>
                <h1 className="page-title">{activeChapter.title}</h1>
                <p className="page-subtitle">{activeChapter.subtitle}</p>
              </div>

              {activeSubTab === 'guide' && (
                <LessonView
                  chapter={activeChapter}
                  onNext={() => handleSelectChapter(activeChapter.id, 'lab')}
                />
              )}

              {activeSubTab === 'lab' && (
                <div>
                  <Visualizer />
                  <div className="next-step-bar">
                    <div>
                      <strong>Ready to test your coding?</strong>
                      <div className="small muted">Edit real Java snippets and get instant visual ✓/✗ checks.</div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleSelectChapter(activeChapter.id, 'code')}
                    >
                      Next: Code Challenges →
                    </button>
                  </div>
                </div>
              )}

              {activeSubTab === 'code' && (
                <CodeChallengesView
                  chapter={activeChapter}
                  completedIds={completedIds}
                  onResult={handleResult}
                  onNext={() => handleSelectChapter(activeChapter.id, 'quiz')}
                />
              )}

              {activeSubTab === 'quiz' && (
                <BugHunterQuizView
                  chapter={activeChapter}
                  completedIds={completedIds}
                  onResult={handleResult}
                  nextChapterLabel={
                    nextChapter
                      ? `Continue to Ch ${nextChapter.number}: ${nextChapter.shortTitle} →`
                      : 'Take the Final Exam Mock (30 pts) →'
                  }
                  onNextChapter={() =>
                    nextChapter
                      ? handleSelectChapter(nextChapter.id, 'guide')
                      : handleSelectExam('final')
                  }
                />
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
