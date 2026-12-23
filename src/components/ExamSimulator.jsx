import React, { useState } from 'react';
import { CHAPTERS, getExamPool } from '../data/chapters/index.js';
import { ClickableJavaCode, JavaCode } from '../utils/javaHighlight.jsx';
import { checkPredictedOutput } from '../utils/codeValidator.js';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function ExamSimulator() {
  const [selectedChapters, setSelectedChapters] = useState(CHAPTERS.map((c) => c.id));
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [outputDrafts, setOutputDrafts] = useState({});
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

  const startExam = () => {
    const pool = getExamPool(selectedChapters);
    setQuestions(shuffle(pool).slice(0, 15));
    setAnswers({});
    setOutputDrafts({});
    setStarted(true);
  };

  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.values(answers).filter((a) => a.correct).length;
  const finished = started && questions.length > 0 && answeredCount === questions.length;

  const chapterBreakdown = CHAPTERS.filter((c) => selectedChapters.includes(c.id)).map((ch) => {
    const chQs = questions.filter((q) => q.chapterId === ch.id);
    const chCorrect = chQs.filter((q) => answers[q.id]?.correct).length;
    return { ch, total: chQs.length, correct: chCorrect };
  });

  if (!started) {
    return (
      <div>
        <div className="page-header">
          <div className="eyebrow">Mixed Assessment · Ch 1–5</div>
          <h1 className="page-title">CSC 125 Exam Simulator</h1>
          <p className="page-subtitle">
            Generate a randomized 15-question test mixing MCQs, Predict-the-Output traces, and Spot-the-Bug challenges with instant visual grading.
          </p>
        </div>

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
          <button type="button" className="btn btn-primary" onClick={startExam}>
            Start 15-Question Exam →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div className="eyebrow">Exam Simulator · Live Scoring</div>
          <h1 className="page-title">Mixed Practice Exam</h1>
        </div>
        <div className="btn-row">
          <span className="status-badge neutral">
            Answered: {answeredCount} / {questions.length}
          </span>
          <span className={`status-badge ${correctCount >= answeredCount * 0.7 ? 'correct' : 'wrong'}`}>
            Score: {correctCount} / {answeredCount || 0}
          </span>
          <button type="button" className="btn btn-sm" onClick={() => setStarted(false)}>
            New Setup
          </button>
        </div>
      </div>

      {finished && (
        <div className="card" style={{ borderColor: correctCount >= questions.length * 0.7 ? 'var(--success)' : 'var(--warning)' }}>
          <h3 className="card-title">
            Exam Complete: {correctCount} / {questions.length} ({Math.round((correctCount / questions.length) * 100)}%)
          </h3>
          <div className="grid-3" style={{ marginTop: 12 }}>
            {chapterBreakdown.filter((b) => b.total > 0).map(({ ch, total, correct }) => {
              const ok = correct === total;
              return (
                <div key={ch.id} className={`check-row ${ok ? 'pass' : 'fail'}`}>
                  <span className="check-icon">{ok ? '✓' : '!'}</span>
                  <div>
                    <div style={{ fontWeight: 700 }}>Ch {ch.number}: {ch.shortTitle}</div>
                    <div className="small muted">{correct} / {total} correct</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="btn-row" style={{ marginTop: 14 }}>
            <button type="button" className="btn btn-primary" onClick={startExam}>
              ↻ Generate Another Exam
            </button>
          </div>
        </div>
      )}

      {questions.map((q, idx) => {
        const ans = answers[q.id];
        const cardState = ans ? (ans.correct ? 'state-correct' : 'state-wrong') : '';
        return (
          <div key={q.id} className={`challenge-card ${cardState}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <div className="btn-row">
                <span className="status-badge neutral">Q{idx + 1}</span>
                <span className="status-badge neutral">Ch {q.chapterNumber}</span>
                <span className="small muted">
                  {q.type === 'mcq' ? 'Multiple Choice' : q.type === 'output' ? 'Predict Output' : 'Spot the Bug'}
                </span>
              </div>
              {ans && (
                <span className={`status-badge ${ans.correct ? 'correct' : 'wrong'}`}>
                  {ans.correct ? '✓ CORRECT' : '✗ WRONG'}
                </span>
              )}
            </div>

            <div style={{ fontWeight: 700, marginBottom: 10 }}>{q.prompt}</div>

            {q.type === 'mcq' && (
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
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [q.id]: { picked: optIdx, correct: optIdx === q.correctIndex },
                        }))
                      }
                    >
                      <span className="option-letter">{String.fromCharCode(65 + optIdx)}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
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
                      placeholder="Type exact output..."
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
                          [q.id]: { correct: res.isCorrect, actual: res.actual, expected: res.expected },
                        }));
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
                  setAnswers((prev) => ({
                    ...prev,
                    [q.id]: { pickedLine: lineNo, correct: lineNo === q.bugLine },
                  }));
                }}
              />
            )}

            {ans && (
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
          </div>
        );
      })}
    </div>
  );
}
