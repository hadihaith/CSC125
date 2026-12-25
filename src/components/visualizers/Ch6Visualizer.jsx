import React, { useState } from 'react';
import { JavaCode } from '../../utils/javaHighlight.jsx';

const STACK_STEPS = [
  { line: 2, mainX: 1, callN: '—', out: '', msg: 'main() creates local variable x = 1.' },
  { line: 3, mainX: 1, callN: '—', out: 'Before: 1', msg: 'Prints x before calling increment().' },
  { line: 4, mainX: 1, callN: 1, out: 'Before: 1', msg: 'Java COPIES the value of x (1) into increment() parameter n.' },
  { line: 8, mainX: 1, callN: 2, out: 'Before: 1', msg: 'n++ changes ONLY local copy n from 1 to 2! main’s x is untouched.' },
  { line: 9, mainX: 1, callN: 2, out: 'Before: 1\nInside: 2', msg: 'Prints n inside increment().' },
  { line: 5, mainX: 1, callN: 'popped', out: 'Before: 1\nInside: 2\nAfter: 1', msg: 'increment() returns and its frame is removed. x in main() is STILL 1!' },
];

const OVERLOAD_CALLS = [
  {
    call: 'm(4, 5)',
    match: 'public static double m(int x, double y)',
    why: '4 is an exact match for int x, and 5 widens to double y — more specific than (double, double)!',
  },
  {
    call: 'm(4, 5.4)',
    match: 'public static double m(int x, double y)',
    why: '4 is int and 5.4 is double — exact parameter type match!',
  },
  {
    call: 'm(4.5, 5.4)',
    match: 'public static double m(double x, double y)',
    why: '4.5 cannot narrow to int, so Java picks (double, double).',
  },
  {
    call: 'max(3, 4)',
    match: 'public static int max(int a, int b)',
    why: 'Both literals are ints, matching max(int, int) directly.',
  },
  {
    call: 'max(3.0, 5.4, 10.14)',
    match: 'public static double max(double a, double b, double c)',
    why: '3 arguments uniquely match the 3-parameter max() overload.',
  },
];

export default function Ch6Visualizer() {
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedCall, setSelectedCall] = useState(OVERLOAD_CALLS[0]);
  const step = STACK_STEPS[stepIdx];

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <h3 className="card-title" style={{ margin: 0 }}>Pass-by-Value Call Stack Tracer</h3>
          <div className="btn-row">
            <button type="button" className="btn btn-sm" onClick={() => setStepIdx(0)}>Reset</button>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => setStepIdx((s) => (s + 1) % STACK_STEPS.length)}
            >
              {stepIdx < STACK_STEPS.length - 1 ? 'Next Step →' : 'Restart'}
            </button>
          </div>
        </div>
        <p className="card-desc" style={{ marginTop: 6 }}>
          Watch how <span className="inline-code">main()</span> and <span className="inline-code">increment()</span> hold separate memory frames for <span className="inline-code">x</span> and <span className="inline-code">n</span>.
        </p>

        <JavaCode
          filename="Increment.java"
          highlightLine={step.line}
          code={`public static void main(String[] args) {
  int x = 1;
  System.out.println("Before: " + x);
  increment(x);
  System.out.println("After: " + x);
}
public static void increment(int n) {
  n++;
  System.out.println("Inside: " + n);
}`}
        />

        <div className="var-boxes">
          <div className="var-box">
            <div className="var-name">main() frame · x</div>
            <div className="var-val">{step.mainX}</div>
          </div>
          <div className={`var-box ${step.callN === 2 ? 'changed' : ''}`}>
            <div className="var-name">increment() frame · n</div>
            <div className="var-val">{step.callN}</div>
          </div>
        </div>
        <div className="callout callout-info">
          <strong>Step {stepIdx + 1} / {STACK_STEPS.length}</strong>
          {step.msg}
        </div>
        <div className="console-box">
          <div className="diff-label">Console Output</div>
          {step.out || '(nothing printed yet)'}
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Method Overloading Signature Matcher</h3>
        <p className="card-desc">Click any call to see which overloaded method Java picks and why.</p>
        <div className="vis-tabs">
          {OVERLOAD_CALLS.map((item) => (
            <button
              key={item.call}
              type="button"
              className={`vis-tab ${selectedCall.call === item.call ? 'active' : ''}`}
              onClick={() => setSelectedCall(item)}
            >
              {item.call}
            </button>
          ))}
        </div>
        <div className="feedback-panel correct" style={{ marginTop: 4 }}>
          <div className="feedback-heading">✓ Selected: {selectedCall.match}</div>
          <div className="small">{selectedCall.why}</div>
        </div>
      </div>
    </div>
  );
}
