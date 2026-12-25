import React, { useState } from 'react';

const BS_LIST = [2, 4, 7, 10, 11, 45, 50, 59, 60, 66, 69, 70, 79];

function traceBinarySearch(arr, key) {
  let low = 0;
  let high = arr.length - 1;
  const steps = [];
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (key < arr[mid]) {
      steps.push({ low, mid, high, found: false, msg: `list[${mid}] = ${arr[mid]} > ${key} → search LEFT half.` });
      high = mid - 1;
    } else if (key === arr[mid]) {
      steps.push({ low, mid, high, found: true, result: mid, msg: `MATCH! list[${mid}] == ${key} → return index ${mid}!` });
      return steps;
    } else {
      steps.push({ low, mid, high, found: false, msg: `list[${mid}] = ${arr[mid]} < ${key} → search RIGHT half.` });
      low = mid + 1;
    }
  }
  const ret = -low - 1;
  steps.push({
    low,
    mid: -1,
    high,
    found: false,
    result: ret,
    msg: `Not found! Insertion index = ${low}, so Arrays.binarySearch returns -(${low}) - 1 = ${ret}.`,
  });
  return steps;
}

function buildSelectionSortSteps(input) {
  const arr = [...input];
  const steps = [{ arr: [...arr], sortedEnd: -1, minIdx: -1, msg: 'Initial unsorted array.' }];
  for (let i = 0; i < arr.length - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    const minVal = arr[minIdx];
    const oldVal = arr[i];
    if (minIdx !== i) {
      arr[minIdx] = oldVal;
      arr[i] = minVal;
      steps.push({
        arr: [...arr],
        sortedEnd: i,
        minIdx: i,
        msg: `Pass ${i + 1}: smallest remaining is ${minVal} — swapped with ${oldVal} at index ${i}.`,
      });
    } else {
      steps.push({
        arr: [...arr],
        sortedEnd: i,
        minIdx: i,
        msg: `Pass ${i + 1}: ${minVal} is already in the right position (index ${i}).`,
      });
    }
  }
  steps.push({ arr: [...arr], sortedEnd: arr.length - 1, minIdx: -1, msg: 'Sorted in ascending order!' });
  return steps;
}

const SORT_STEPS = buildSelectionSortSteps([2, 9, 5, 4, 8, 1, 6]);

export default function Ch7Visualizer() {
  const [key, setKey] = useState(11);
  const [bsStep, setBsStep] = useState(0);
  const [sortIdx, setSortIdx] = useState(0);
  const [copyMode, setCopyMode] = useState('ref');

  const bsSteps = traceBinarySearch(BS_LIST, key);
  const curBs = bsSteps[Math.min(bsStep, bsSteps.length - 1)];
  const curSort = SORT_STEPS[sortIdx];

  const [list1, setList1] = useState([10, 20, 30]);
  const [list2, setList2] = useState([10, 20, 30]);

  const mutateList2 = () => {
    if (copyMode === 'ref') {
      const updated = [99, list1[1], list1[2]];
      setList1(updated);
      setList2(updated);
    } else {
      setList2([99, list2[1], list2[2]]);
    }
  };

  const resetCopy = (mode) => {
    setCopyMode(mode);
    setList1([10, 20, 30]);
    setList2([10, 20, 30]);
  };

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <h3 className="card-title" style={{ margin: 0 }}>Binary Search Stepper (Sorted Array)</h3>
          <div className="btn-row">
            {[11, 12, 3, 1, 59].map((preset) => (
              <button
                key={preset}
                type="button"
                className={`vis-tab ${key === preset ? 'active' : ''}`}
                onClick={() => {
                  setKey(preset);
                  setBsStep(0);
                }}
              >
                key = {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="string-cells">
          {BS_LIST.map((v, i) => {
            const isMid = i === curBs.mid;
            const inRange = i >= curBs.low && i <= curBs.high;
            const cls = isMid
              ? curBs.found
                ? 'string-cell match'
                : 'string-cell in-slice'
              : inRange
              ? 'string-cell'
              : 'string-cell';
            return (
              <div
                key={i}
                className={cls}
                style={{ opacity: inRange || isMid ? 1 : 0.35, minWidth: 42 }}
              >
                <div className="string-char">{v}</div>
                <div className="string-idx">
                  {i}
                  {i === curBs.low ? ' L' : ''}
                  {i === curBs.mid ? ' M' : ''}
                  {i === curBs.high ? ' H' : ''}
                </div>
              </div>
            );
          })}
        </div>

        <div className="btn-row">
          <button type="button" className="btn btn-sm" onClick={() => setBsStep(0)}>↺ Reset</button>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            disabled={bsStep >= bsSteps.length - 1}
            onClick={() => setBsStep((s) => Math.min(bsSteps.length - 1, s + 1))}
          >
            Next Step →
          </button>
          <span className={`status-badge ${curBs.found ? 'correct' : curBs.result !== undefined ? 'wrong' : 'neutral'}`}>
            Step {bsStep + 1} / {bsSteps.length}
          </span>
        </div>

        <div className={`feedback-panel ${curBs.found ? 'correct' : curBs.result !== undefined ? 'wrong' : 'hint'}`}>
          <div className="feedback-heading">{curBs.found ? '✓ Found!' : curBs.result !== undefined ? `Return Value: ${curBs.result}` : 'Comparing Middle Element'}</div>
          <div className="small">{curBs.msg}</div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <h3 className="card-title" style={{ margin: 0 }}>Selection Sort Visualizer</h3>
          <div className="btn-row">
            <button type="button" className="btn btn-sm" onClick={() => setSortIdx(0)}>Reset</button>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => setSortIdx((s) => (s + 1) % SORT_STEPS.length)}
            >
              {sortIdx < SORT_STEPS.length - 1 ? 'Next Pass →' : 'Restart'}
            </button>
          </div>
        </div>
        <div className="string-cells">
          {curSort.arr.map((v, i) => (
            <div
              key={i}
              className={`string-cell ${i <= curSort.sortedEnd ? 'match' : ''}`}
              style={{ minWidth: 46 }}
            >
              <div className="string-char">{v}</div>
              <div className="string-idx">[{i}]</div>
            </div>
          ))}
        </div>
        <p className="small muted" style={{ marginBottom: 0 }}>{curSort.msg}</p>
      </div>

      <div className="card">
        <h3 className="card-title">
          Reference Assignment (<span className="inline-code">=</span>) vs <span className="inline-code">.clone()</span>
        </h3>
        <div className="vis-tabs">
          <button type="button" className={`vis-tab ${copyMode === 'ref' ? 'active' : ''}`} onClick={() => resetCopy('ref')}>
            list2 = list1 (Reference Copy!)
          </button>
          <button type="button" className={`vis-tab ${copyMode === 'clone' ? 'active' : ''}`} onClick={() => resetCopy('clone')}>
            list2 = list1.clone() (Independent)
          </button>
        </div>
        <div className="btn-row" style={{ marginBottom: 10 }}>
          <button type="button" className="btn btn-sm btn-primary" onClick={mutateList2}>
            Run: list2[0] = 99;
          </button>
          <span className={`status-badge ${copyMode === 'clone' ? 'correct' : 'wrong'}`}>
            {copyMode === 'clone' ? '✓ list1 is SAFE!' : '✗ list1 ALSO changed!'}
          </span>
        </div>
        <div className="var-boxes">
          <div className={`var-box ${list1[0] === 99 ? 'changed' : ''}`} style={{ flex: 1 }}>
            <div className="var-name">list1</div>
            <div className="var-val" style={{ fontSize: 16 }}>[{list1.join(', ')}]</div>
          </div>
          <div className="var-box" style={{ flex: 1 }}>
            <div className="var-name">list2</div>
            <div className="var-val" style={{ fontSize: 16 }}>[{list2.join(', ')}]</div>
          </div>
        </div>
      </div>
    </div>
  );
}
