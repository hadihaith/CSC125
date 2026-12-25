import React, { useState } from 'react';
import { ClickableJavaCode, JavaCode } from '../utils/javaHighlight.jsx';

function BugHunterCard({ item, isDone, onResult }) {
  const [selectedLine, setSelectedLine] = useState(null);
  const [status, setStatus] = useState('idle');
  const [showHint, setShowHint] = useState(false);
  const [attemptKey, setAttemptKey] = useState(0);

  const handleSelectLine = (lineNo) => {
    setSelectedLine(lineNo);
    const correct = lineNo === item.bugLine;
    setStatus(correct ? 'correct' : 'wrong');
    setAttemptKey((k) => k + 1);
    onResult(item.id, correct);
  };

  const cardState =
    status === 'correct'
      ? 'state-correct'
      : status === 'wrong'
      ? 'state-wrong'
      : isDone
      ? 'state-correct'
      : '';

  return (
    <div key={`${item.id}-${status === 'wrong' ? attemptKey : 0}`} className={`challenge-card ${cardState}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
        <div>
          <h3 className="card-title" style={{ margin: 0 }}>{item.title}</h3>
          <p className="card-desc" style={{ margin: '4px 0 12px' }}>{item.prompt}</p>
        </div>
        {status === 'correct' ? (
          <span className="status-badge correct">✓ BUG FOUND</span>
        ) : status === 'wrong' ? (
          <span className="status-badge wrong">✗ LINE {selectedLine} IS FINE</span>
        ) : status === 'revealed' ? (
          <span className="status-badge neutral">LINE {item.bugLine} SHOWN</span>
        ) : isDone ? (
          <span className="status-badge correct">✓ MASTERED</span>
        ) : null}
      </div>

      <ClickableJavaCode
        code={item.code}
        selectedLine={selectedLine}
        bugLine={item.bugLine}
        status={status}
        onSelectLine={handleSelectLine}
      />

      <div className="btn-row" style={{ marginTop: 10 }}>
        <button type="button" className="btn btn-sm" onClick={() => setShowHint((h) => !h)}>
          💡 {showHint ? 'Hide Hint' : 'Hint'}
        </button>
        {status !== 'correct' && (
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setSelectedLine(item.bugLine);
              setStatus('revealed');
            }}
          >
            Show Buggy Line
          </button>
        )}
      </div>

      {showHint && (
        <div className="feedback-panel hint">
          <div className="feedback-heading">💡 Hint</div>
          <div className="small">{item.hint}</div>
        </div>
      )}

      {(status === 'correct' || status === 'revealed') && (
        <div className="feedback-panel correct">
          <div className="feedback-heading">
            {status === 'correct' ? `✓ Spot On — Line ${item.bugLine}!` : `Buggy Line: Line ${item.bugLine}`}
          </div>
          <div className="small">{item.explanation}</div>
          <div className="console-box" style={{ marginTop: 8 }}>
            <div className="diff-label">Suggested Fix</div>
            {item.fixCode}
          </div>
        </div>
      )}

      {status === 'wrong' && (
        <div className="feedback-panel wrong">
          <div className="feedback-heading">✗ Line {selectedLine} is valid — try clicking another line!</div>
          <div className="small">{item.hint}</div>
        </div>
      )}
    </div>
  );
}

function QuickCheckCard({ item, index, isDone, onResult }) {
  const [selected, setSelected] = useState(null);
  const [attemptKey, setAttemptKey] = useState(0);

  const isCorrect = selected !== null && selected === item.correctIndex;
  const isWrong = selected !== null && selected !== item.correctIndex;

  const handlePick = (optIdx) => {
    setSelected(optIdx);
    setAttemptKey((k) => k + 1);
    onResult(item.id, optIdx === item.correctIndex);
  };

  const cardState = isCorrect
    ? 'state-correct'
    : isWrong
    ? 'state-wrong'
    : isDone
    ? 'state-correct'
    : '';

  return (
    <div key={`${item.id}-${isWrong ? attemptKey : 0}`} className={`challenge-card ${cardState}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          {(item.tag || item.midtermStyle) && (
            <div className="btn-row" style={{ marginBottom: 7 }}>
              {item.tag && <span className="status-badge neutral">{item.tag}</span>}
              {item.midtermStyle && <span className="status-badge midterm">Midterm Style</span>}
            </div>
          )}
          <div style={{ fontWeight: 700, fontSize: 15 }}>
            <span className="muted" style={{ marginRight: 6 }}>Q{index + 1}.</span>
            {item.question}
          </div>
        </div>
        {isCorrect ? (
          <span className="status-badge correct">✓ CORRECT</span>
        ) : isWrong ? (
          <span className="status-badge wrong">✗ WRONG</span>
        ) : isDone ? (
          <span className="status-badge correct">✓ MASTERED</span>
        ) : null}
      </div>

      {item.code && (
        <div style={{ marginTop: 12 }}>
          <JavaCode code={item.code} filename="Question.java" />
        </div>
      )}

      <div className="option-grid">
        {item.options.map((opt, optIdx) => {
          let cls = 'option-btn';
          if (selected === optIdx && optIdx === item.correctIndex) {
            cls += ' selected-correct';
          } else if (selected === optIdx && optIdx !== item.correctIndex) {
            cls += ' selected-wrong';
          } else if (isWrong && optIdx === item.correctIndex) {
            cls += ' reveal-correct';
          }
          return (
            <button
              key={opt}
              type="button"
              className={cls}
              onClick={() => handlePick(optIdx)}
            >
              <span className="option-letter">{String.fromCharCode(65 + optIdx)}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className={`feedback-panel ${isCorrect ? 'correct' : 'wrong'}`}>
          <div className="feedback-heading">
            {isCorrect ? '✓ Correct!' : `✗ Not quite — Answer is ${String.fromCharCode(65 + item.correctIndex)}`}
          </div>
          <div className="small">{item.explanation}</div>
        </div>
      )}
    </div>
  );
}

export default function BugHunterQuizView({ chapter, completedIds, onResult, nextChapterLabel, onNextChapter }) {
  return (
    <div>
      <div className="section-heading-row" style={{ marginTop: 4 }}>
        <h2>Part A · Spot the Bug</h2>
        <span className="small muted">Click the exact line containing the error</span>
      </div>
      {chapter.bugHunters.map((item) => (
        <BugHunterCard
          key={item.id}
          item={item}
          isDone={completedIds.includes(item.id)}
          onResult={onResult}
        />
      ))}

      <div className="section-heading-row">
        <h2>Part B · Midterm-Style Checks & Quiz</h2>
        <span className="small muted">T/F · Fill-in-Blank · Output Trace · Loop Count</span>
      </div>
      {chapter.quickChecks.map((item, idx) => (
        <QuickCheckCard
          key={item.id}
          item={item}
          index={idx}
          isDone={completedIds.includes(item.id)}
          onResult={onResult}
        />
      ))}

      <div className="next-step-bar">
        <div>
          <strong>Finished Chapter {chapter.number}!</strong>
          <div className="small muted">Keep momentum going in your next step.</div>
        </div>
        <button type="button" className="btn btn-primary" onClick={onNextChapter}>
          {nextChapterLabel}
        </button>
      </div>
    </div>
  );
}
