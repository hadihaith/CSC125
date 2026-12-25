import React, { useState } from 'react';

const INITIAL_LIST = ['London', 'Denver', 'Paris', 'Miami'];

const ACCESS_TARGETS = [
  {
    id: 'c2',
    label: 'C2 (Same Pkg)',
    desc: 'Different class inside the same package p1 (not a subclass).',
    access: { public: true, protected: true, default: true, private: false },
  },
  {
    id: 'c3',
    label: 'C3 (Subclass Same Pkg)',
    desc: 'Subclass of C1 located in the same package p1.',
    access: { public: true, protected: true, default: true, private: false },
  },
  {
    id: 'c4',
    label: 'C4 (Subclass Other Pkg)',
    desc: 'Subclass of C1 located in a different package p2.',
    access: { public: true, protected: true, default: false, private: false },
  },
  {
    id: 'c5',
    label: 'C5 (Other Pkg)',
    desc: 'Unrelated class inside a different package p2.',
    access: { public: true, protected: false, default: false, private: false },
  },
];

const MEMBERS = [
  { key: 'public', sig: 'public int x' },
  { key: 'protected', sig: 'protected int y' },
  { key: 'default', sig: 'int z (default)' },
  { key: 'private', sig: 'private int u' },
];

export default function Ch11Visualizer() {
  const [list, setList] = useState(INITIAL_LIST);
  const [val, setVal] = useState('Tokyo');
  const [idx, setIdx] = useState(1);
  const [log, setLog] = useState('Initialized ArrayList<String> with 4 cities.');
  const [isError, setIsError] = useState(false);

  const [targetId, setTargetId] = useState('c4');
  const activeTarget = ACCESS_TARGETS.find((t) => t.id === targetId) || ACCESS_TARGETS[2];

  const handleAdd = () => {
    const clean = val.trim();
    if (!clean) {
      setIsError(true);
      setLog('Enter a non-empty city string first.');
      return;
    }
    setIsError(false);
    setList((prev) => [...prev, clean]);
    setLog(`list.add("${clean}") → appended at index ${list.length}`);
  };

  const handleInsert = () => {
    const clean = val.trim();
    if (!clean) {
      setIsError(true);
      setLog('Enter a non-empty city string first.');
      return;
    }
    if (idx < 0 || idx > list.length) {
      setIsError(true);
      setLog(`IndexOutOfBoundsException: index ${idx} out of bounds for size ${list.length}`);
      return;
    }
    setIsError(false);
    setList((prev) => {
      const next = [...prev];
      next.splice(idx, 0, clean);
      return next;
    });
    setLog(`list.add(${idx}, "${clean}") → shifted elements at index ≥ ${idx} right`);
  };

  const handleSet = () => {
    const clean = val.trim();
    if (!clean) {
      setIsError(true);
      setLog('Enter a non-empty city string first.');
      return;
    }
    if (idx < 0 || idx >= list.length) {
      setIsError(true);
      setLog(`IndexOutOfBoundsException: index ${idx} out of bounds for length ${list.length}`);
      return;
    }
    setIsError(false);
    const oldVal = list[idx];
    setList((prev) => prev.map((item, i) => (i === idx ? clean : item)));
    setLog(`list.set(${idx}, "${clean}") → replaced "${oldVal}" (size unchanged)`);
  };

  const handleRemoveIdx = () => {
    if (idx < 0 || idx >= list.length) {
      setIsError(true);
      setLog(`IndexOutOfBoundsException: index ${idx} out of bounds for length ${list.length}`);
      return;
    }
    setIsError(false);
    const removed = list[idx];
    setList((prev) => prev.filter((_, i) => i !== idx));
    setLog(`list.remove(${idx}) → removed "${removed}", shifted later items left`);
  };

  const handleRemoveVal = () => {
    const clean = val.trim();
    const pos = list.indexOf(clean);
    if (pos === -1) {
      setIsError(true);
      setLog(`list.remove("${clean}") → returned false (not found)`);
      return;
    }
    setIsError(false);
    setList((prev) => prev.filter((_, i) => i !== pos));
    setLog(`list.remove("${clean}") → returned true (removed first match at index ${pos})`);
  };

  const handleReset = () => {
    setList(INITIAL_LIST);
    setVal('Tokyo');
    setIdx(1);
    setIsError(false);
    setLog('Reset to ["London", "Denver", "Paris", "Miami"].');
  };

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <h3 className="card-title" style={{ margin: 0 }}>
            Live <span className="inline-code">ArrayList&lt;String&gt;</span> Playground
          </h3>
          <div className="btn-row">
            <span className="status-badge neutral">size() = {list.length}</span>
            <span className={`status-badge ${list.length === 0 ? 'wrong' : 'correct'}`}>
              isEmpty() = {String(list.length === 0)}
            </span>
          </div>
        </div>
        <p className="card-desc" style={{ marginTop: 6 }}>
          Test <span className="inline-code">add</span>, <span className="inline-code">set</span>, and <span className="inline-code">remove</span> to watch dynamic resizing and element shifting.
        </p>

        <div className="array-row" style={{ margin: '14px 0', display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {list.length === 0 ? (
            <div className="small muted">(empty list — add an element below)</div>
          ) : (
            list.map((item, i) => (
              <div key={`${item}-${i}`} className="var-box changed" style={{ minWidth: 96, textAlign: 'center' }}>
                <div className="var-name">index {i}</div>
                <div className="var-val" style={{ fontSize: 15 }}>"{item}"</div>
              </div>
            ))
          )}
        </div>

        <div className="small muted" style={{ fontFamily: 'var(--font-mono)', marginBottom: 12 }}>
          toString(): [{list.join(', ')}]
        </div>

        <div className="grid-2" style={{ marginBottom: 12 }}>
          <div>
            <label className="small muted" htmlFor="ch11-val">Value (String)</label>
            <input
              id="ch11-val"
              className="text-input"
              value={val}
              onChange={(e) => setVal(e.target.value)}
            />
          </div>
          <div>
            <label className="small muted" htmlFor="ch11-idx">Index (int)</label>
            <input
              id="ch11-idx"
              type="number"
              className="text-input"
              value={idx}
              onChange={(e) => setIdx(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="btn-row">
          <button type="button" className="btn btn-sm btn-primary" onClick={handleAdd}>
            add(val)
          </button>
          <button type="button" className="btn btn-sm" onClick={handleInsert}>
            add(idx, val)
          </button>
          <button type="button" className="btn btn-sm" onClick={handleSet}>
            set(idx, val)
          </button>
          <button type="button" className="btn btn-sm" onClick={handleRemoveIdx}>
            remove(idx)
          </button>
          <button type="button" className="btn btn-sm" onClick={handleRemoveVal}>
            remove(val)
          </button>
          <button type="button" className="btn btn-sm" onClick={handleReset}>
            ↺ Reset
          </button>
        </div>

        <div className={`feedback-panel ${isError ? 'wrong' : 'correct'}`} style={{ marginTop: 12 }}>
          <div className="feedback-heading">{isError ? '✗ ' : '✓ '}{log}</div>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title" style={{ marginTop: 0 }}>
          Visibility Modifier Explorer (Fig 11.5 · <span className="inline-code">C1</span>–<span className="inline-code">C5</span>)
        </h3>
        <p className="card-desc">
          Suppose class <span className="inline-code">C1</span> (in package <span className="inline-code">p1</span>) declares four fields. Pick a target class to see which fields it can access directly.
        </p>

        <div className="vis-tabs" style={{ marginBottom: 14 }}>
          {ACCESS_TARGETS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`vis-tab ${targetId === t.id ? 'active' : ''}`}
              onClick={() => setTargetId(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="small muted" style={{ marginBottom: 12 }}>{activeTarget.desc}</div>

        <div className="grid-2">
          {MEMBERS.map((m) => {
            const ok = activeTarget.access[m.key];
            return (
              <div key={m.key} className={`check-row ${ok ? 'pass' : 'fail'}`}>
                <span className="check-icon">{ok ? '✓' : '✗'}</span>
                <div>
                  <strong className="inline-code">{m.sig}</strong>
                  <div className="small muted">
                    {ok ? 'Accessible' : 'Compile error — not visible'} in {activeTarget.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
