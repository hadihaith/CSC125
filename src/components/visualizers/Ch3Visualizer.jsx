import React, { useState } from 'react';

const ZODIAC = [
  'monkey', 'rooster', 'dog', 'pig', 'rat', 'ox',
  'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'sheep',
];

export default function Ch3Visualizer() {
  const [score, setScore] = useState(95);
  const [buggyOrder, setBuggyOrder] = useState(false);
  const [num, setNum] = useState(18);
  const [year, setYear] = useState(2026);
  const [useBreak, setUseBreak] = useState(true);

  const branches = buggyOrder
    ? [
        { cond: 'score >= 60', match: score >= 60, out: '"D"' },
        { cond: 'score >= 70', match: score >= 70, out: '"C"' },
        { cond: 'score >= 80', match: score >= 80, out: '"B"' },
        { cond: 'score >= 90', match: score >= 90, out: '"A"' },
        { cond: 'else', match: true, out: '"F"' },
      ]
    : [
        { cond: 'score >= 90', match: score >= 90, out: '"A"' },
        { cond: 'score >= 80', match: score >= 80, out: '"B"' },
        { cond: 'score >= 70', match: score >= 70, out: '"C"' },
        { cond: 'score >= 60', match: score >= 60, out: '"D"' },
        { cond: 'else', match: true, out: '"F"' },
      ];

  const takenIndex = branches.findIndex((b) => b.match);
  const takenGrade = branches[takenIndex].out;
  const expectedGrade = score >= 90 ? '"A"' : score >= 80 ? '"B"' : score >= 70 ? '"C"' : score >= 60 ? '"D"' : '"F"';
  const gradeIsWrong = takenGrade !== expectedGrade;

  const d2 = num % 2 === 0;
  const d3 = num % 3 === 0;

  const zodiacIndex = ((year % 12) + 12) % 12;
  const printedZodiacs = useBreak ? [ZODIAC[zodiacIndex]] : ZODIAC.slice(zodiacIndex);

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <h3 className="card-title" style={{ margin: 0 }}>if / else if Order Tracer</h3>
          <button
            type="button"
            className={`btn btn-sm ${buggyOrder ? '' : 'btn-primary'}`}
            onClick={() => setBuggyOrder((b) => !b)}
          >
            {buggyOrder ? 'Buggy Order ON (Click to Fix)' : 'Try Buggy Order (>= 60 first)'}
          </button>
        </div>
        <div className="slider-row" style={{ marginTop: 12 }}>
          <span className="small">score =</span>
          <input type="range" min="0" max="100" value={score} onChange={(e) => setScore(Number(e.target.value))} />
          <strong className="inline-code">{score}</strong>
          <span className={`status-badge ${gradeIsWrong ? 'wrong' : 'correct'}`}>
            {gradeIsWrong ? `✗ WRONG: ${takenGrade} (should be ${expectedGrade})` : `✓ OUTPUT: ${takenGrade}`}
          </span>
        </div>
        <div style={{ marginTop: 10 }}>
          {branches.map((b, i) => {
            const isTaken = i === takenIndex;
            const cls = isTaken
              ? gradeIsWrong
                ? 'branch-row taken-bug'
                : 'branch-row taken'
              : i > takenIndex
              ? 'branch-row skipped'
              : 'branch-row';
            return (
              <div key={b.cond} className={cls}>
                <span>{i === 0 ? 'if' : b.cond === 'else' ? 'else' : 'else if'} {b.cond !== 'else' ? `(${b.cond})` : ''} → print({b.out})</span>
                <span className="small">
                  {isTaken ? (gradeIsWrong ? '✗ TAKEN (BUG!)' : '✓ TAKEN') : i < takenIndex ? 'false' : 'skipped'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Logical Operator Lab (&&, ||, ^, !)</h3>
        <div className="slider-row">
          <span className="small">Test integer =</span>
          <input type="range" min="1" max="30" value={num} onChange={(e) => setNum(Number(e.target.value))} />
          <strong className="inline-code">{num}</strong>
          <span className="small muted">div by 2: <b>{String(d2)}</b> · div by 3: <b>{String(d3)}</b></span>
        </div>
        <div className="grid-2" style={{ marginTop: 10 }}>
          {[
            { expr: 'd2 && d3 (both)', val: d2 && d3 },
            { expr: 'd2 || d3 (either)', val: d2 || d3 },
            { expr: 'd2 ^ d3 (XOR: only one)', val: Boolean(d2 ^ d3) },
            { expr: '!d2 (NOT divisible by 2)', val: !d2 },
          ].map((op) => (
            <div key={op.expr} className={`check-row ${op.val ? 'pass' : 'fail'}`}>
              <span className="check-icon">{op.val ? '✓' : '✗'}</span>
              <span style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>{op.expr}</span>
              <strong>{String(op.val)}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <h3 className="card-title" style={{ margin: 0 }}>switch Fall-Through Simulator (Chinese Zodiac)</h3>
          <button
            type="button"
            className={`btn btn-sm ${useBreak ? 'btn-success' : ''}`}
            onClick={() => setUseBreak((b) => !b)}
          >
            break; is {useBreak ? 'ON ✓' : 'OFF (Fall-through!)'}
          </button>
        </div>
        <div className="btn-row" style={{ marginTop: 12 }}>
          <label className="small muted">Year:</label>
          <input
            type="number"
            className="text-input"
            style={{ width: 120 }}
            value={year}
            onChange={(e) => setYear(Number(e.target.value) || 0)}
          />
          <span className="inline-code">year % 12 = {zodiacIndex}</span>
          <span className={`status-badge ${useBreak ? 'correct' : 'wrong'}`}>
            {printedZodiacs.length} {printedZodiacs.length === 1 ? 'line printed' : 'LINES PRINTED (FALL-THROUGH!)'}
          </span>
        </div>
        <div className={`console-box ${useBreak ? '' : 'error'}`}>
          {printedZodiacs.join('\n')}
        </div>
      </div>
    </div>
  );
}
