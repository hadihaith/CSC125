import React, { useEffect, useState } from 'react';
import { JavaCode } from '../../utils/javaHighlight.jsx';

const LOOP_PRESETS = {
  while: {
    label: 'while Loop',
    filename: 'WhileDemo.java',
    code: `int i = 1;
while (i <= 4) {
  System.out.print(i + " ");
  i++;
}
// Done`,
    buildSteps: () => {
      const steps = [{ line: 1, vars: { i: 1 }, cond: null, out: '', note: 'Initialize i = 1.' }];
      let out = '';
      for (let i = 1; i <= 4; i++) {
        steps.push({ line: 2, vars: { i }, cond: true, out, note: `Check i <= 4: ${i} <= 4 is true → enter loop.` });
        out += `${i} `;
        steps.push({ line: 3, vars: { i }, cond: true, out, note: `Print "${i} ".` });
        steps.push({ line: 4, vars: { i: i + 1 }, cond: true, out, note: `Update i++ → i is now ${i + 1}.` });
      }
      steps.push({ line: 2, vars: { i: 5 }, cond: false, out, note: 'Check i <= 4: 5 <= 4 is false → EXIT loop!' });
      return steps;
    },
  },
  dowhile: {
    label: 'do-while Loop',
    filename: 'DoWhileDemo.java',
    code: `int i = 5;
do {
  System.out.print(i + " ");
  i--;
} while (i > 2);`,
    buildSteps: () => {
      const steps = [{ line: 1, vars: { i: 5 }, cond: null, out: '', note: 'Initialize i = 5.' }];
      let out = '';
      let i = 5;
      do {
        out += `${i} `;
        steps.push({ line: 3, vars: { i }, cond: null, out, note: `Body runs FIRST: print "${i} ".` });
        i--;
        steps.push({ line: 4, vars: { i }, cond: null, out, note: `Decrement i-- → i is now ${i}.` });
        steps.push({ line: 5, vars: { i }, cond: i > 2, out, note: `Post-test i > 2: ${i} > 2 is ${i > 2 ? 'true → repeat!' : 'false → STOP!'}` });
      } while (i > 2);
      return steps;
    },
  },
  forCont: {
    label: 'for + continue',
    filename: 'ContinueDemo.java',
    code: `for (int i = 1; i <= 5; i++) {
  if (i == 3)
    continue;
  System.out.print(i + " ");
}`,
    buildSteps: () => {
      const steps = [];
      let out = '';
      for (let i = 1; i <= 5; i++) {
        steps.push({ line: 1, vars: { i }, cond: true, out, note: `i = ${i}: condition i <= 5 is true.` });
        if (i === 3) {
          steps.push({ line: 3, vars: { i }, cond: true, out, note: 'i == 3 → continue! SKIPS printing 3.' });
        } else {
          out += `${i} `;
          steps.push({ line: 4, vars: { i }, cond: true, out, note: `Print "${i} ".` });
        }
      }
      steps.push({ line: 1, vars: { i: 6 }, cond: false, out, note: 'i = 6: 6 <= 5 is false → loop ends!' });
      return steps;
    },
  },
  nested: {
    label: 'Nested 3×2 Loop',
    filename: 'NestedDemo.java',
    code: `for (int i = 1; i <= 3; i++) {
  for (int j = 1; j <= 2; j++) {
    System.out.print((i + j) + " ");
  }
}`,
    buildSteps: () => {
      const steps = [];
      let out = '';
      for (let i = 1; i <= 3; i++) {
        steps.push({ line: 1, vars: { i, j: '—' }, cond: true, out, note: `Outer loop round i = ${i}.` });
        for (let j = 1; j <= 2; j++) {
          out += `${i + j} `;
          steps.push({ line: 3, vars: { i, j, 'i+j': i + j }, cond: true, out, note: `Inner j = ${j} → prints ${i + j}.` });
        }
      }
      steps.push({ line: 1, vars: { i: 4, j: '—' }, cond: false, out, note: 'Outer loop done! Total prints = 3 × 2 = 6.' });
      return steps;
    },
  },
  forBreak: {
    label: 'break Early Exit',
    filename: 'BreakDemo.java',
    code: `for (int i = 1; i <= 5; i++) {
  if (i == 4)
    break;
  System.out.print(i + " ");
}`,
    buildSteps: () => {
      const steps = [];
      let out = '';
      for (let i = 1; i <= 5; i++) {
        steps.push({ line: 1, vars: { i }, cond: true, out, note: `i = ${i}: i <= 5 is true.` });
        if (i === 4) {
          steps.push({ line: 3, vars: { i }, cond: false, out, note: 'i == 4 → break! EXITS the entire loop immediately!' });
          break;
        }
        out += `${i} `;
        steps.push({ line: 4, vars: { i }, cond: true, out, note: `Print "${i} ".` });
      }
      return steps;
    },
  },
};

export default function Ch5Visualizer() {
  const [presetKey, setPresetKey] = useState('while');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const preset = LOOP_PRESETS[presetKey];
  const steps = preset.buildSteps();
  const current = steps[Math.min(stepIdx, steps.length - 1)];

  useEffect(() => {
    if (!playing) return undefined;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => setStepIdx((s) => s + 1), 700);
    return () => clearTimeout(timer);
  }, [playing, stepIdx, steps.length]);

  const switchPreset = (key) => {
    setPlaying(false);
    setPresetKey(key);
    setStepIdx(0);
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <h3 className="card-title" style={{ margin: 0 }}>Step-by-Step Loop Execution Tracer</h3>
        <span className="status-badge neutral">
          Step {stepIdx + 1} / {steps.length}
        </span>
      </div>
      <p className="card-desc" style={{ marginTop: 6 }}>
        Pick any loop type and watch the active line, variables, condition result, and console output update one step at a time.
      </p>

      <div className="vis-tabs">
        {Object.entries(LOOP_PRESETS).map(([key, item]) => (
          <button
            key={key}
            type="button"
            className={`vis-tab ${presetKey === key ? 'active' : ''}`}
            onClick={() => switchPreset(key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <JavaCode code={preset.code} filename={preset.filename} highlightLine={current.line} />

      <div className="btn-row" style={{ marginTop: 12 }}>
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => {
            setPlaying(false);
            setStepIdx(0);
          }}
        >
          ↺ Reset
        </button>
        <button
          type="button"
          className="btn btn-sm"
          disabled={stepIdx === 0}
          onClick={() => {
            setPlaying(false);
            setStepIdx((s) => Math.max(0, s - 1));
          }}
        >
          ← Back
        </button>
        <button
          type="button"
          className="btn btn-sm btn-primary"
          disabled={stepIdx >= steps.length - 1}
          onClick={() => {
            setPlaying(false);
            setStepIdx((s) => Math.min(steps.length - 1, s + 1));
          }}
        >
          Step →
        </button>
        <button
          type="button"
          className="btn btn-sm btn-success"
          onClick={() => {
            if (stepIdx >= steps.length - 1) setStepIdx(0);
            setPlaying((p) => !p);
          }}
        >
          {playing ? '⏸ Pause' : '▶ Auto-Play'}
        </button>
        {current.cond !== null && (
          <span className={`status-badge ${current.cond ? 'correct' : 'wrong'}`}>
            condition: {current.cond ? '✓ true' : '✗ false'}
          </span>
        )}
      </div>

      <div className="var-boxes">
        {Object.entries(current.vars).map(([k, v]) => (
          <div key={k} className="var-box changed">
            <div className="var-name">{k}</div>
            <div className="var-val">{v}</div>
          </div>
        ))}
      </div>

      <div className="callout callout-info">
        <strong>What just happened</strong>
        {current.note}
      </div>

      <div className="console-box">
        <div className="diff-label">Console Output</div>
        {current.out || '(nothing printed yet)'}
      </div>
    </div>
  );
}
