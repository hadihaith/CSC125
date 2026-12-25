import React, { useState } from 'react';
import { JavaCode } from '../utils/javaHighlight.jsx';
import { checkPredictedOutput, evaluateCodeLab } from '../utils/codeValidator.js';

function CodeLabCard({ lab, isDone, onResult }) {
  const [code, setCode] = useState(lab.starterCode);
  const [result, setResult] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [attemptKey, setAttemptKey] = useState(0);

  const lineCount = code.split('\n').length;
  const gutter = Array.from({ length: lineCount }, (_, i) => i + 1).join('\n');

  const handleRun = () => {
    const evalRes = evaluateCodeLab(lab, code);
    setResult(evalRes);
    setAttemptKey((k) => k + 1);
    onResult(lab.id, evalRes.allPassed);
  };

  const handleReset = () => {
    setCode(lab.starterCode);
    setResult(null);
    setShowSolution(false);
  };

  const cardState = result
    ? result.allPassed
      ? 'state-correct'
      : 'state-wrong'
    : isDone
    ? 'state-correct'
    : '';

  return (
    <div key={`${lab.id}-${result && !result.allPassed ? attemptKey : 0}`} className={`challenge-card ${cardState}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <h3 className="card-title" style={{ margin: 0 }}>{lab.title}</h3>
          <p className="card-desc" style={{ margin: '4px 0 12px' }}>{lab.prompt}</p>
        </div>
        <div className="btn-row">
          {lab.examStyle && <span className="status-badge midterm">{lab.examStyle}</span>}
          <span className="status-badge neutral">{lab.difficulty}</span>
          {result ? (
            <span className={`status-badge ${result.allPassed ? 'correct' : 'wrong'}`}>
              {result.allPassed ? '✓ CORRECT' : '✗ NOT QUITE'}
            </span>
          ) : isDone ? (
            <span className="status-badge correct">✓ MASTERED</span>
          ) : null}
        </div>
      </div>

      {lab.instructions && (
        <ol className="lab-instructions">
          {lab.instructions.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      )}

      <div className="editor-shell">
        <div className="editor-gutter" aria-hidden="true">{gutter}</div>
        <textarea
          className="editor-textarea"
          value={code}
          spellCheck={false}
          rows={lab.instructions ? 12 : undefined}
          aria-label={`Java code editor for ${lab.title}`}
          onChange={(e) => setCode(e.target.value)}
        />
      </div>

      <div className="btn-row" style={{ marginTop: 12 }}>
        <button type="button" className="btn btn-primary" onClick={handleRun}>
          ▶ Run & Check Code
        </button>
        <button type="button" className="btn btn-sm" onClick={handleReset}>
          ↺ Reset Starter
        </button>
        <button type="button" className="btn btn-sm" onClick={() => setShowHint((h) => !h)}>
          💡 {showHint ? 'Hide Hint' : 'Hint'}
        </button>
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => {
            setShowSolution((s) => !s);
          }}
        >
          {showSolution ? 'Hide Solution' : 'Reveal Solution'}
        </button>
      </div>

      {showHint && (
        <div className="feedback-panel hint">
          <div className="feedback-heading">💡 Hint</div>
          <div className="small">{lab.hint}</div>
        </div>
      )}

      {result && (
        <div className={`feedback-panel ${result.allPassed ? 'correct' : 'wrong'}`}>
          <div className="feedback-heading">
            {result.allPassed ? '✓ All Checks Passed — Great Job!' : '✗ Some Checks Failed — Fix and Run Again'}
          </div>
          <div className="check-list">
            {result.results.map((r) => (
              <div key={r.id} className={`check-row ${r.passed ? 'pass' : 'fail'}`}>
                <span className="check-icon">{r.passed ? '✓' : '✗'}</span>
                <div>
                  <div style={{ fontWeight: 600 }}>{r.label}</div>
                  {!r.passed && <div className="small muted">{r.failHint}</div>}
                </div>
              </div>
            ))}
          </div>
          <div className={`console-box ${result.allPassed ? '' : 'error'}`}>
            <div className="diff-label">Simulated Output</div>
            {result.output}
          </div>
        </div>
      )}

      {showSolution && (
        <div style={{ marginTop: 12 }}>
          <div className="btn-row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
            <span className="small muted">Reference Solution:</span>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setCode(lab.solution);
                setResult(null);
              }}
            >
              Load into Editor
            </button>
          </div>
          <JavaCode code={lab.solution} filename={lab.filename} />
        </div>
      )}
    </div>
  );
}

function PredictOutputCard({ item, isDone, onResult }) {
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState(null);
  const [attemptKey, setAttemptKey] = useState(0);

  const handleCheck = (e) => {
    e.preventDefault();
    const res = checkPredictedOutput(item, answer);
    setResult(res);
    setAttemptKey((k) => k + 1);
    onResult(item.id, res.isCorrect);
  };

  const cardState = result
    ? result.isCorrect
      ? 'state-correct'
      : 'state-wrong'
    : isDone
    ? 'state-correct'
    : '';

  return (
    <form
      key={`${item.id}-${result && !result.isCorrect ? attemptKey : 0}`}
      onSubmit={handleCheck}
      className={`challenge-card ${cardState}`}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
        <div>
          <h3 className="card-title" style={{ margin: 0 }}>{item.title}</h3>
          <p className="card-desc" style={{ margin: '4px 0 12px' }}>{item.prompt}</p>
        </div>
        {result ? (
          <span className={`status-badge ${result.isCorrect ? 'correct' : 'wrong'}`}>
            {result.isCorrect ? '✓ CORRECT' : '✗ WRONG'}
          </span>
        ) : isDone ? (
          <span className="status-badge correct">✓ MASTERED</span>
        ) : null}
      </div>

      <JavaCode code={item.code} filename="TraceOutput.java" />

      <div style={{ marginTop: 12 }}>
        {item.multiline ? (
          <textarea
            className="text-area"
            rows={3}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type predicted output (one line per println)..."
          />
        ) : (
          <input
            className="text-input"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type exact output..."
          />
        )}
      </div>

      <div className="btn-row" style={{ marginTop: 10 }}>
        <button type="submit" className="btn btn-primary">
          Check Output
        </button>
        {result && !result.isCorrect && (
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setAnswer('');
              setResult(null);
            }}
          >
            Try Again
          </button>
        )}
      </div>

      {result && (
        <div className={`feedback-panel ${result.isCorrect ? 'correct' : 'wrong'}`}>
          <div className="feedback-heading">
            {result.isCorrect ? '✓ Exact Match!' : '✗ Not Quite — Compare Outputs Below'}
          </div>
          {!result.isCorrect && (
            <div className="diff-grid">
              <div className="diff-box actual-wrong">
                <div className="diff-label">Your Output</div>
                {result.actual || '(empty)'}
              </div>
              <div className="diff-box expected">
                <div className="diff-label">Expected Output</div>
                {result.expected}
              </div>
            </div>
          )}
          <div className="small" style={{ marginTop: 8 }}>{item.explanation}</div>
        </div>
      )}
    </form>
  );
}

export default function CodeChallengesView({ chapter, completedIds, onResult, onNext }) {
  return (
    <div>
      <div className="section-heading-row" style={{ marginTop: 4 }}>
        <h2>Part A · Interactive Java Code Labs</h2>
        <span className="small muted">Edit code → Run & Check → Visual ✓ / ✗ rules</span>
      </div>
      {chapter.codeLabs.map((lab) => (
        <CodeLabCard
          key={lab.id}
          lab={lab}
          isDone={completedIds.includes(lab.id)}
          onResult={onResult}
        />
      ))}

      <div className="section-heading-row">
        <h2>Part B · Predict the Output</h2>
        <span className="small muted">Trace the code mentally, then check diff</span>
      </div>
      {chapter.predictOutputs.map((item) => (
        <PredictOutputCard
          key={item.id}
          item={item}
          isDone={completedIds.includes(item.id)}
          onResult={onResult}
        />
      ))}

      <div className="next-step-bar">
        <div>
          <strong>Almost done with Chapter {chapter.number}!</strong>
          <div className="small muted">Test your eye on Bug Hunter & midterm-style concept checks next.</div>
        </div>
        <button type="button" className="btn btn-primary" onClick={onNext}>
          Next: Bug Hunter & Quiz →
        </button>
      </div>
    </div>
  );
}
