import React, { useState } from 'react';
import { JavaCode } from '../../utils/javaHighlight.jsx';

const ANATOMY_TOKENS = [
  { id: 'comment', label: '// Prints a welcome message', role: 'Comment', desc: 'Ignored completely by the Java compiler — written only for humans to read.' },
  { id: 'public', label: 'public', role: 'Access Modifier', desc: 'Makes this class visible to the JVM so it can be launched.' },
  { id: 'class', label: 'class Welcome', role: 'Class Definition', desc: 'Every Java program must live inside a class. File name must match: Welcome.java.' },
  { id: 'main', label: 'public static void main(String[] args)', role: 'Entry Point Method', desc: 'Where execution ALWAYS starts when you press Run. Missing void causes a compile error!' },
  { id: 'braces', label: '{ ... }', role: 'Block Braces', desc: 'Every opening brace { must have a matching closing brace }.' },
  { id: 'println', label: 'System.out.println("Welcome to Java!");', role: 'Statement', desc: 'Prints text in double quotes to the console and moves to the next line. Must end with ;' },
];

const ERROR_MODES = {
  valid: {
    label: 'Valid Program',
    badge: 'PASS',
    badgeClass: 'correct',
    compile: { state: 'ok', text: 'Compiled to .class' },
    jvm: { state: 'ok', text: 'Executed cleanly' },
    result: { state: 'ok', text: '95.0 (Exact!)' },
    code: `public class CelsiusToF {
  public static void main(String[] args) {
    System.out.println((9.0 / 5) * 35 + 32);
  }
}`,
    console: '95.0',
    note: 'Using 9.0 forces floating-point division (1.8 × 35 + 32 = 95.0).',
  },
  syntax: {
    label: 'Syntax Error',
    badge: 'COMPILE FAIL',
    badgeClass: 'wrong',
    compile: { state: 'fail', text: 'BLOCKED by javac' },
    jvm: { state: '', text: 'Never started' },
    result: { state: '', text: 'No output' },
    code: `public class CelsiusToF {
  public static main(String[] args) { // missing void!
    System.out.println((9.0 / 5) * 35 + 32) // missing ;!
  }
}`,
    console: 'error: invalid method declaration; return type required\nerror: \';\' expected',
    note: 'Caught immediately by the compiler before the program can run.',
  },
  runtime: {
    label: 'Runtime Error',
    badge: 'CRASH',
    badgeClass: 'wrong',
    compile: { state: 'ok', text: 'Compiled OK' },
    jvm: { state: 'fail', text: 'CRASHED mid-run' },
    result: { state: 'fail', text: 'Terminated' },
    code: `public class ShowRuntimeErrors {
  public static void main(String[] args) {
    System.out.println(1 / 0);
  }
}`,
    console: 'Exception in thread "main" java.lang.ArithmeticException: / by zero',
    note: 'Compiles cleanly! Crashes while running because dividing an integer by zero is impossible.',
  },
  logic: {
    label: 'Logic Error',
    badge: 'WRONG ANSWER',
    badgeClass: 'wrong',
    compile: { state: 'ok', text: 'Compiled OK' },
    jvm: { state: 'ok', text: 'Ran with NO error!' },
    result: { state: 'warn', text: '67 (should be 95.0!)' },
    code: `public class ShowLogicErrors {
  public static void main(String[] args) {
    System.out.println((9 / 5) * 35 + 32);
  }
}`,
    console: '67   <-- Wrong! 9 / 5 truncated to 1 instead of 1.8',
    note: 'Hardest bug to catch because Java gives NO error message — only your testing catches it!',
  },
};

export default function Ch1Visualizer() {
  const [selectedToken, setSelectedToken] = useState(ANATOMY_TOKENS[3]);
  const [mode, setMode] = useState('valid');
  const current = ERROR_MODES[mode];

  return (
    <div className="space-y">
      <div className="card">
        <h3 className="card-title">Interactive Program Anatomy Inspector</h3>
        <p className="card-desc">Click any piece of <span className="inline-code">Welcome.java</span> to see what it does.</p>
        <div style={{ background: 'var(--code-bg)', padding: 14, borderRadius: 12, border: '1px solid #1e293b' }}>
          {ANATOMY_TOKENS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`token-chip ${selectedToken.id === t.id ? 'active' : ''}`}
              onClick={() => setSelectedToken(t)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="feedback-panel correct" style={{ marginTop: 12 }}>
          <div className="feedback-heading">{selectedToken.role}</div>
          <div className="small">{selectedToken.desc}</div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <h3 className="card-title" style={{ margin: 0 }}>3 Error Types Pipeline Simulator</h3>
          <span className={`status-badge ${current.badgeClass}`}>{current.badge}</span>
        </div>
        <p className="card-desc" style={{ marginTop: 6 }}>
          Switch modes to see where Syntax, Runtime, and Logic errors fail inside the Java pipeline.
        </p>

        <div className="vis-tabs">
          {Object.entries(ERROR_MODES).map(([key, item]) => (
            <button
              key={key}
              type="button"
              className={`vis-tab ${mode === key ? 'active' : ''}`}
              onClick={() => setMode(key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="pipeline-row">
          <div className={`pipe-step ${current.compile.state}`}>
            <div className="small muted">Step 1 · Compiler (javac)</div>
            <div style={{ fontWeight: 700, marginTop: 3 }}>{current.compile.text}</div>
          </div>
          <span className="pipe-arrow">→</span>
          <div className={`pipe-step ${current.jvm.state}`}>
            <div className="small muted">Step 2 · JVM Runner</div>
            <div style={{ fontWeight: 700, marginTop: 3 }}>{current.jvm.text}</div>
          </div>
          <span className="pipe-arrow">→</span>
          <div className={`pipe-step ${current.result.state}`}>
            <div className="small muted">Step 3 · Output</div>
            <div style={{ fontWeight: 700, marginTop: 3 }}>{current.result.text}</div>
          </div>
        </div>

        <JavaCode code={current.code} filename={`${mode === 'valid' ? 'CelsiusToF' : 'ErrorDemo'}.java`} />
        <div className={`console-box ${mode === 'valid' ? '' : 'error'}`}>{current.console}</div>
        <p className="small muted" style={{ marginTop: 10, marginBottom: 0 }}>{current.note}</p>
      </div>
    </div>
  );
}
