import React, { useState } from 'react';
import { CHAPTERS, getExamPool, getFinalExam, getMidtermExam } from '../data/chapters/index.js';
import { ClickableJavaCode, JavaCode } from '../utils/javaHighlight.jsx';
import { checkPredictedOutput, evaluateCodeLab } from '../utils/codeValidator.js';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function ExamSimulator({ initialMode = 'midterm', onRecordResult }) {
  const [mode, setMode] = useState(initialMode);
  const [selectedChapters, setSelectedChapters] = useState(CHAPTERS.map((c) => c.id));
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [outputDrafts, setOutputDrafts] = useState({});
  const [codeDrafts, setCodeDrafts] = useState({});
  const [flags, setFlags] = useState({});
  const [showSolutions, setShowSolutions] = useState({});
  const [started, setStarted] = useState(false);

  const toggleChapter = (id) => {
    setSelectedChapters((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id]
    );
  };

  const toggleFlag = (id) => {
    setFlags((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const startMidterm = () => {
    const qs = getMidtermExam();
    const initialDrafts = {};
    qs.forEach((q) => {
      if (q.type === 'codelab') initialDrafts[q.id] = q.lab.starterCode;
    });
    setMode('midterm');
    setQuestions(qs);
    setAnswers({});
    setOutputDrafts({});
    setCodeDrafts(initialDrafts);
    setFlags({});
    setShowSolutions({});
    setStarted(true);
  };

  const startFinal = () => {
    const qs = getFinalExam();
    const initialDrafts = {};
    qs.forEach((q) => {
      if (q.type === 'codelab') initialDrafts[q.id] = q.lab.starterCode;
    });
    setMode('final');
    setQuestions(qs);
    setAnswers({});
    setOutputDrafts({});
    setCodeDrafts(initialDrafts);
    setFlags({});
    setShowSolutions({});
    setStarted(true);
  };

  const startCustom = () => {
    const pool = getExamPool(selectedChapters);
    setMode('custom');
    setQuestions(shuffle(pool).slice(0, 15));
    setAnswers({});
    setOutputDrafts({});
    setCodeDrafts({});
    setFlags({});
    setShowSolutions({});
    setStarted(true);
  };

  const totalPossiblePoints = questions.reduce((acc, q) => acc + (q.points || 1), 0);
  const earnedPoints = questions.reduce((acc, q) => acc + (answers[q.id]?.earned || 0), 0);
  const answeredCount = Object.keys(answers).length;
  const finished = started && questions.length > 0 && answeredCount === questions.length;

  const chapterBreakdown = CHAPTERS.map((ch) => {
    const chQs = questions.filter((q) => q.chapterId === ch.id);
    if (chQs.length === 0) return null;
    const possible = chQs.reduce((a, q) => a + (q.points || 1), 0);
    const earned = chQs.reduce((a, q) => a + (answers[q.id]?.earned || 0), 0);
    return { ch, possible, earned, count: chQs.length };
  }).filter(Boolean);

  if (!started) {
    return (
      <div>
        <div className="page-header">
          <div className="eyebrow">Assessment · Ch 1–11</div>
          <h1 className="page-title">
            {mode === 'midterm'
              ? 'CSC 125 Midterm Mock (20 Marks)'
              : mode === 'final'
              ? 'CSC 125 Final Exam Mock (30 Marks)'
              : 'Custom Mixed Practice'}
          </h1>
          <p className="page-subtitle">
            {mode === 'midterm'
              ? 'Built directly from your professor’s Moodle midterm format (Ch 1–6): 4 True/False, 8 Code MCQs, 2 Short-Answer Outputs, and 1 Full Program Writing rubric.'
              : mode === 'final'
              ? 'Full cumulative Ch 1–11 Final Exam Mock: 6 True/False, 10 Code & Concept MCQs (including OO Thinking, Inheritance & ArrayList), 3 Short-Answer Outputs, and 2 Full Writing Rubrics (Student + Car extends Vehicle).'
              : 'Pick any chapters to generate a randomized 15-question drill mixing MCQs, Output Traces, and Spot-the-Bug challenges.'}
          </p>
        </div>

        <div className="vis-tabs" style={{ marginBottom: 16 }}>
          <button
            type="button"
            className={`vis-tab ${mode === 'midterm' ? 'active' : ''}`}
            onClick={() => setMode('midterm')}
          >
            ★ Midterm Mock (20 Marks)
          </button>
          <button
            type="button"
            className={`vis-tab ${mode === 'final' ? 'active' : ''}`}
            onClick={() => setMode('final')}
          >
            ◆ Final Exam Mock (30 Marks)
          </button>
          <button
            type="button"
            className={`vis-tab ${mode === 'custom' ? 'active' : ''}`}
            onClick={() => setMode('custom')}
          >
            ↻ Custom Mixed Practice
          </button>
        </div>

        {mode === 'final' ? (
          <div className="card">
            <h3 className="card-title">Final Exam Blueprint (21 Questions · 30.00 Marks)</h3>
            <div className="grid-2" style={{ margin: '12px 0 18px' }}>
              <div className="check-row pass">
                <span className="check-icon">6</span>
                <div>
                  <strong>True / False Questions</strong>
                  <div className="small muted">Fundamentals, Arrays, OOP, OO Thinking & Inheritance (6.00 pts)</div>
                </div>
              </div>
              <div className="check-row pass">
                <span className="check-icon">10</span>
                <div>
                  <strong>Code & Logic MCQs</strong>
                  <div className="small muted">Loops, Binary Search, 2D, Wrappers, Override & ArrayList (10.00 pts)</div>
                </div>
              </div>
              <div className="check-row pass">
                <span className="check-icon">3</span>
                <div>
                  <strong>Short-Answer Output</strong>
                  <div className="small muted">Ch 7 char sort, Ch 10 split & Ch 11 constructor chaining (6.00 pts)</div>
                </div>
              </div>
              <div className="check-row pass">
                <span className="check-icon">2</span>
                <div>
                  <strong>Exam Coding Rubrics</strong>
                  <div className="small muted">Student OOP class + Car extends Vehicle (8.00 pts)</div>
                </div>
              </div>
            </div>
            <button type="button" className="btn btn-primary" onClick={startFinal}>
              Start 30-Mark Final Exam Mock →
            </button>
          </div>
        ) : mode === 'midterm' ? (
          <div className="card">
            <h3 className="card-title">Midterm Blueprint (15 Questions · 20.00 Marks)</h3>
            <div className="grid-2" style={{ margin: '12px 0 18px' }}>
              <div className="check-row pass">
                <span className="check-icon">4</span>
                <div>
                  <strong>True / False Questions</strong>
                  <div className="small muted">1.00 mark each (4.00 pts)</div>
                </div>
              </div>
              <div className="check-row pass">
                <span className="check-icon">8</span>
                <div>
                  <strong>Code & Logic MCQs</strong>
                  <div className="small muted">Fill-in-Blank, Trace, What is Wrong?, Loop Count (8.00 pts)</div>
                </div>
              </div>
              <div className="check-row pass">
                <span className="check-icon">2</span>
                <div>
                  <strong>Short-Answer Output</strong>
                  <div className="small muted">2.00 marks each (4.00 pts)</div>
                </div>
              </div>
              <div className="check-row pass">
                <span className="check-icon">1</span>
                <div>
                  <strong>Full Java Program Writing</strong>
                  <div className="small muted">Numbered rubric (CheckCharacter or do-while) · 4.00 pts</div>
                </div>
              </div>
            </div>
            <button type="button" className="btn btn-primary" onClick={startMidterm}>
              Start 20-Mark Midterm Mock →
            </button>
          </div>
        ) : (
          <div className="card">
            <h3 className="card-title">Select Chapters to Include</h3>
            <div className="btn-row" style={{ margin: '12px 0 18px' }}>
              {CHAPTERS.map((ch) => {
                const active = selectedChapters.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    className={`vis-tab ${active ? 'active' : ''}`}
                    onClick={() => toggleChapter(ch.id)}
                  >
                    {active ? '✓ ' : ''}Ch {ch.number}: {ch.shortTitle}
                  </button>
                );
              })}
            </div>
            <button type="button" className="btn btn-primary" onClick={startCustom}>
              Start 15-Question Practice →
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div className="eyebrow">
            {mode === 'midterm'
              ? 'Midterm Mock · Moodle Format'
              : mode === 'final'
              ? 'Final Exam Mock · Ch 1–11'
              : 'Custom Mixed Practice'}
          </div>
          <h1 className="page-title">
            {mode === 'midterm'
              ? 'CSC 125 Midterm Exam (20 Marks)'
              : mode === 'final'
              ? 'CSC 125 Final Exam (30 Marks)'
              : 'Mixed Practice Exam'}
          </h1>
        </div>
        <div className="btn-row">
          <span className="status-badge neutral">
            Answered: {answeredCount} / {questions.length}
          </span>
          <span className={`status-badge ${earnedPoints >= (totalPossiblePoints ? totalPossiblePoints * 0.65 : 0) ? 'correct' : 'wrong'}`}>
            Marks: {earnedPoints.toFixed(2)} / {totalPossiblePoints.toFixed(2)}
          </span>
          <button type="button" className="btn btn-sm" onClick={() => setStarted(false)}>
            New Setup
          </button>
        </div>
      </div>

      <div className="card exam-nav-card">
        <div className="exam-nav-header">
          <strong>Question Navigator</strong>
          <span className="small muted">Click any number to jump · Amber = Flagged</span>
        </div>
        <div className="exam-nav-grid">
          {questions.map((q, idx) => {
            const ans = answers[q.id];
            const flagged = flags[q.id];
            let cls = 'exam-nav-pill';
            if (ans) cls += ans.correct ? ' correct' : ans.earned > 0 ? ' partial' : ' wrong';
            if (flagged) cls += ' flagged';
            return (
              <button
                key={q.id}
                type="button"
                className={cls}
                onClick={() => {
                  const el = document.getElementById(`exam-q-${idx + 1}`);
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {finished && (
        <div
          className="card"
          style={{
            marginTop: 16,
            borderColor: earnedPoints >= totalPossiblePoints * 0.7 ? 'var(--success)' : 'var(--warning)',
          }}
        >
          <h3 className="card-title">
            Exam Complete: {earnedPoints.toFixed(2)} / {totalPossiblePoints.toFixed(2)} (
            {Math.round((earnedPoints / totalPossiblePoints) * 100)}%)
          </h3>
          <div className="grid-3" style={{ marginTop: 12 }}>
            {chapterBreakdown.map(({ ch, possible, earned }) => {
              const ok = earned === possible;
              return (
                <div key={ch.id} className={`check-row ${ok ? 'pass' : 'fail'}`}>
                  <span className="check-icon">{ok ? '✓' : '!'}</span>
                  <div>
                    <div style={{ fontWeight: 700 }}>Ch {ch.number}: {ch.shortTitle}</div>
                    <div className="small muted">
                      {earned.toFixed(2)} / {possible.toFixed(2)} marks
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="btn-row" style={{ marginTop: 14 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={mode === 'midterm' ? startMidterm : mode === 'final' ? startFinal : startCustom}
            >
              ↻ Retake Exam
            </button>
          </div>
        </div>
      )}

      {questions.map((q, idx) => {
        const ans = answers[q.id];
        const pts = q.points || 1;
        const flagged = Boolean(flags[q.id]);
        const cardState = ans ? (ans.correct ? 'state-correct' : 'state-wrong') : '';
        const sourceId = q.id.replace(/^(?:midterm|final|exam)-/, '');

        return (
          <div
            key={q.id}
            id={`exam-q-${idx + 1}`}
            className={`challenge-card lesson-section-anchor ${cardState}`}
            style={{ marginTop: 16 }}
          >
            <div className="moodle-q-bar">
              <div className="btn-row">
                <strong style={{ fontSize: 13.5 }}>Question {idx + 1}</strong>
                <span className="status-badge neutral">Ch {q.chapterNumber}</span>
                {q.tag && <span className="status-badge midterm">{q.tag}</span>}
                <span className="small muted">
                  Mark {(ans?.earned ?? 0).toFixed(2)} out of {pts.toFixed(2)}
                </span>
              </div>
              <div className="btn-row">
                <button
                  type="button"
                  className={`flag-btn ${flagged ? 'active' : ''}`}
                  onClick={() => toggleFlag(q.id)}
                >
                  ⚑ {flagged ? 'Flagged' : 'Flag'}
                </button>
                {ans && (
                  <span className={`status-badge ${ans.correct ? 'correct' : 'wrong'}`}>
                    {ans.correct ? '✓ CORRECT' : ans.earned > 0 ? '◐ PARTIAL' : '✗ INCORRECT'}
                  </span>
                )}
              </div>
            </div>

            <div style={{ fontWeight: 700, marginBottom: 10 }}>{q.prompt}</div>

            {q.type === 'mcq' && (
              <div>
                {q.code && (
                  <div style={{ marginBottom: 12 }}>
                    <JavaCode code={q.code} filename={`Question${idx + 1}.java`} />
                  </div>
                )}
                <div className="option-grid">
                  {q.options.map((opt, optIdx) => {
                    let cls = 'option-btn';
                    if (ans) {
                      if (ans.picked === optIdx && ans.correct) cls += ' selected-correct';
                      else if (ans.picked === optIdx && !ans.correct) cls += ' selected-wrong';
                      else if (!ans.correct && optIdx === q.correctIndex) cls += ' reveal-correct';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(ans)}
                        className={cls}
                        onClick={() => {
                          const ok = optIdx === q.correctIndex;
                          setAnswers((prev) => ({
                            ...prev,
                            [q.id]: { picked: optIdx, correct: ok, earned: ok ? pts : 0 },
                          }));
                          onRecordResult?.(sourceId, ok);
                        }}
                      >
                        <span className="option-letter">{String.fromCharCode(65 + optIdx)}</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {q.type === 'output' && (
              <div>
                <JavaCode code={q.code} filename="ExamTrace.java" />
                <div className="btn-row" style={{ marginTop: 10 }}>
                  {q.multiline ? (
                    <textarea
                      className="text-area"
                      rows={2}
                      disabled={Boolean(ans)}
                      value={outputDrafts[q.id] || ''}
                      onChange={(e) => setOutputDrafts((d) => ({ ...d, [q.id]: e.target.value }))}
                      placeholder="Type predicted output..."
                    />
                  ) : (
                    <input
                      className="text-input"
                      style={{ maxWidth: 320 }}
                      disabled={Boolean(ans)}
                      value={outputDrafts[q.id] || ''}
                      onChange={(e) => setOutputDrafts((d) => ({ ...d, [q.id]: e.target.value }))}
                      placeholder="Answer:"
                    />
                  )}
                  {!ans && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        const res = checkPredictedOutput(q, outputDrafts[q.id] || '');
                        setAnswers((prev) => ({
                          ...prev,
                          [q.id]: {
                            correct: res.isCorrect,
                            earned: res.isCorrect ? pts : 0,
                            actual: res.actual,
                            expected: res.expected,
                          },
                        }));
                        onRecordResult?.(sourceId, res.isCorrect);
                      }}
                    >
                      Submit
                    </button>
                  )}
                </div>
              </div>
            )}

            {q.type === 'bug' && (
              <ClickableJavaCode
                code={q.code}
                selectedLine={ans?.pickedLine ?? null}
                bugLine={q.bugLine}
                status={ans ? (ans.correct ? 'correct' : 'wrong') : 'idle'}
                onSelectLine={(lineNo) => {
                  if (ans) return;
                  const ok = lineNo === q.bugLine;
                  setAnswers((prev) => ({
                    ...prev,
                    [q.id]: { pickedLine: lineNo, correct: ok, earned: ok ? pts : 0 },
                  }));
                  onRecordResult?.(sourceId, ok);
                }}
              />
            )}

            {q.type === 'codelab' && (
              <div>
                <ol className="lab-instructions">
                  {q.lab.instructions.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
                <div className="editor-shell">
                  <div className="editor-gutter" aria-hidden="true">
                    {Array.from(
                      { length: (codeDrafts[q.id] || q.lab.starterCode).split('\n').length },
                      (_, i) => i + 1
                    ).join('\n')}
                  </div>
                  <textarea
                    className="editor-textarea"
                    rows={12}
                    spellCheck={false}
                    value={codeDrafts[q.id] ?? q.lab.starterCode}
                    onChange={(e) => setCodeDrafts((d) => ({ ...d, [q.id]: e.target.value }))}
                  />
                </div>
                <div className="btn-row" style={{ marginTop: 10 }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      const draft = codeDrafts[q.id] ?? q.lab.starterCode;
                      const evalRes = evaluateCodeLab(q.lab, draft);
                      const passedCount = evalRes.results.filter((r) => r.passed).length;
                      const earned = Number(((passedCount / evalRes.results.length) * pts).toFixed(2));
                      setAnswers((prev) => ({
                        ...prev,
                        [q.id]: { correct: evalRes.allPassed, earned, evalRes },
                      }));
                      onRecordResult?.(q.lab.id, evalRes.allPassed);
                    }}
                  >
                    ▶ Grade Program ({pts.toFixed(2)} pts)
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setShowSolutions((s) => ({ ...s, [q.id]: !s[q.id] }))}
                  >
                    {showSolutions[q.id] ? 'Hide Reference Solution' : 'Reveal Reference Solution'}
                  </button>
                </div>
                {showSolutions[q.id] && (
                  <div style={{ marginTop: 10 }}>
                    <JavaCode code={q.lab.solution} filename={q.lab.filename} />
                  </div>
                )}
              </div>
            )}

            {ans && q.type !== 'codelab' && (
              <div className={`feedback-panel ${ans.correct ? 'correct' : 'wrong'}`}>
                <div className="feedback-heading">
                  {ans.correct ? '✓ Correct!' : '✗ Incorrect'}
                </div>
                {q.type === 'output' && !ans.correct && (
                  <div className="diff-grid">
                    <div className="diff-box actual-wrong">
                      <div className="diff-label">Your Output</div>
                      {ans.actual || '(empty)'}
                    </div>
                    <div className="diff-box expected">
                      <div className="diff-label">Expected Output</div>
                      {ans.expected}
                    </div>
                  </div>
                )}
                {q.type === 'bug' && !ans.correct && (
                  <div className="small" style={{ marginBottom: 4 }}>
                    Bug was on <strong>line {q.bugLine}</strong>: <span className="inline-code">{q.fixCode.trim()}</span>
                  </div>
                )}
                <div className="small" style={{ marginTop: 4 }}>{q.explanation}</div>
              </div>
            )}

            {ans && q.type === 'codelab' && (
              <div className={`feedback-panel ${ans.correct ? 'correct' : 'wrong'}`}>
                <div className="feedback-heading">
                  {ans.correct
                    ? `✓ Full Credit — ${pts.toFixed(2)} / ${pts.toFixed(2)} marks!`
                    : `Rubric Score: ${ans.earned.toFixed(2)} / ${pts.toFixed(2)} marks — Fix & re-grade anytime`}
                </div>
                <div className="check-list">
                  {ans.evalRes.results.map((r) => (
                    <div key={r.id} className={`check-row ${r.passed ? 'pass' : 'fail'}`}>
                      <span className="check-icon">{r.passed ? '✓' : '✗'}</span>
                      <div>
                        <div style={{ fontWeight: 600 }}>{r.label}</div>
                        {!r.passed && <div className="small muted">{r.failHint}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
