import React, { useState } from 'react';
import { validateIdentifier } from '../../utils/codeValidator.js';
import { JavaCode } from '../../utils/javaHighlight.jsx';

const INC_STEPS = [
  { line: 1, a: 5, b: '—', c: '—', msg: 'Start: a is initialized to 5.' },
  { line: 2, a: 6, b: 5, c: '—', msg: 'Postfix b = a++: b gets OLD value (5), THEN a becomes 6!' },
  { line: 3, a: 7, b: 5, c: 7, msg: 'Prefix c = ++a: a becomes 7 FIRST, THEN c gets NEW value (7)!' },
  { line: 4, a: 7, b: 5, c: 7, msg: 'Done! Final values: a = 7, b = 5, c = 7.' },
];

export default function Ch2Visualizer() {
  const [dividend, setDividend] = useState(17);
  const [divisor, setDivisor] = useState(5);
  const [stepIdx, setStepIdx] = useState(0);
  const [idInput, setIdInput] = useState('numberOfStudents');

  const safeDivisor = divisor === 0 ? 1 : divisor;
  const intDiv = Math.trunc(dividend / safeDivisor);
  const dblDiv = (dividend / safeDivisor).toFixed(2);
  const rem = dividend % safeDivisor;
  const step = INC_STEPS[stepIdx];
  const idCheck = validateIdentifier(idInput);

  return (
    <div>
      <div className="card">
        <h3 className="card-title">Division (/) vs Remainder (%) Lab</h3>
        <p className="card-desc">Drag the sliders (even negative numbers!) to see integer truncation and Java’s remainder sign rule.</p>
        <div className="grid-2">
          <div>
            <div className="slider-row">
              <span className="small" style={{ minWidth: 90 }}>Dividend (a):</span>
              <input type="range" min="-35" max="35" value={dividend} onChange={(e) => setDividend(Number(e.target.value))} />
              <strong className="inline-code">{dividend}</strong>
            </div>
            <div className="slider-row">
              <span className="small" style={{ minWidth: 90 }}>Divisor (b):</span>
              <input type="range" min="-12" max="12" value={divisor} onChange={(e) => setDivisor(Number(e.target.value) === 0 ? 1 : Number(e.target.value))} />
              <strong className="inline-code">{safeDivisor}</strong>
            </div>
          </div>
          <div className="var-boxes" style={{ margin: 0, justifyContent: 'flex-start' }}>
            <div className="var-box">
              <div className="var-name">a / b (int)</div>
              <div className="var-val">{intDiv}</div>
            </div>
            <div className="var-box">
              <div className="var-name">(double)a / b</div>
              <div className="var-val">{dblDiv}</div>
            </div>
            <div className="var-box changed">
              <div className="var-name">a % b</div>
              <div className="var-val">{rem}</div>
            </div>
          </div>
        </div>
        <div className="callout callout-info" style={{ marginTop: 12, marginBottom: 0 }}>
          <strong>Sign Rule Check</strong>
          Because the left operand is <b>{dividend}</b> ({dividend < 0 ? 'negative' : 'non-negative'}), <span className="inline-code">{dividend} % {safeDivisor} = {rem}</span>. The sign of divisor ({safeDivisor}) never makes the remainder negative.
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <h3 className="card-title" style={{ margin: 0 }}>Prefix (++a) vs Postfix (a++) Stepper</h3>
          <div className="btn-row">
            <button type="button" className="btn btn-sm" onClick={() => setStepIdx(0)}>Reset</button>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => setStepIdx((s) => (s + 1) % INC_STEPS.length)}
            >
              {stepIdx < INC_STEPS.length - 1 ? 'Next Step →' : 'Restart'}
            </button>
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <JavaCode
            filename="IncrementTrace.java"
            highlightLine={step.line}
            code={`int a = 5;
int b = a++;
int c = ++a;
System.out.println(a + ", " + b + ", " + c);`}
          />
        </div>
        <div className="var-boxes">
          <div className={`var-box ${stepIdx >= 1 ? 'changed' : ''}`}>
            <div className="var-name">a</div>
            <div className="var-val">{step.a}</div>
          </div>
          <div className={`var-box ${stepIdx === 1 ? 'changed' : ''}`}>
            <div className="var-name">b (a++)</div>
            <div className="var-val">{step.b}</div>
          </div>
          <div className={`var-box ${stepIdx === 2 ? 'changed' : ''}`}>
            <div className="var-name">c (++a)</div>
            <div className="var-val">{step.c}</div>
          </div>
        </div>
        <div className="callout callout-tip" style={{ marginBottom: 0 }}>
          <strong>Line {step.line}</strong>
          {step.msg}
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Live Java Identifier Checker</h3>
        <p className="card-desc">Type any variable/class/constant name (try <span className="inline-code">4#R</span>, <span className="inline-code">$4</span>, <span className="inline-code">class</span>, <span className="inline-code">MAX_VALUE</span>).</p>
        <div className="btn-row" style={{ marginBottom: 10 }}>
          <input
            className="text-input"
            style={{ maxWidth: 320 }}
            value={idInput}
            onChange={(e) => setIdInput(e.target.value)}
            placeholder="Type an identifier..."
          />
          <span className={`status-badge ${idCheck.valid ? 'correct' : 'wrong'}`}>
            {idCheck.valid ? '✓ VALID' : '✗ ILLEGAL'}
          </span>
        </div>
        <div className="btn-row" style={{ marginBottom: 10 }}>
          {['$4', '4#R', 'class', 'a++', 'MAX_VALUE', 'radius'].map((preset) => (
            <button key={preset} type="button" className="btn btn-sm" onClick={() => setIdInput(preset)}>
              {preset}
            </button>
          ))}
        </div>
        {idCheck.rules?.length > 0 && (
          <div className="check-list">
            {idCheck.rules.map((r) => (
              <div key={r.label} className={`check-row ${r.ok ? 'pass' : 'fail'}`}>
                <span className="check-icon">{r.ok ? '✓' : '✗'}</span>
                <span>{r.label}</span>
              </div>
            ))}
          </div>
        )}
        {idCheck.valid && (
          <p className="small muted" style={{ marginTop: 10, marginBottom: 0 }}>
            Style check: <strong style={{ color: 'var(--success-text)' }}>{idCheck.convention}</strong>
          </p>
        )}
      </div>
    </div>
  );
}
