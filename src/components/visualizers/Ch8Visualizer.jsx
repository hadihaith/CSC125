import React, { useState } from 'react';

const RECT_MATRIX = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
];

const RAGGED_MATRIX = [
  [1, 2, 3, 4, 5],
  [2, 3, 4, 5],
  [3, 4, 5],
  [4, 5],
  [5],
];

export default function Ch8Visualizer() {
  const [mode, setMode] = useState('rect');
  const [sel, setSel] = useState({ r: 1, c: 2 });

  const matrix = mode === 'rect' ? RECT_MATRIX : RAGGED_MATRIX;
  const safeR = Math.min(sel.r, matrix.length - 1);
  const safeC = Math.min(sel.c, matrix[safeR].length - 1);

  const rowSum = matrix[safeR].reduce((a, b) => a + b, 0);
  const colSum = matrix.reduce((a, row) => a + (safeC < row.length ? row[safeC] : 0), 0);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <h3 className="card-title" style={{ margin: 0 }}>Interactive 2D Matrix & Ragged Array Inspector</h3>
        <div className="vis-tabs" style={{ margin: 0 }}>
          <button
            type="button"
            className={`vis-tab ${mode === 'rect' ? 'active' : ''}`}
            onClick={() => { setMode('rect'); setSel({ r: 1, c: 2 }); }}
          >
            Rectangular (3×4)
          </button>
          <button
            type="button"
            className={`vis-tab ${mode === 'ragged' ? 'active' : ''}`}
            onClick={() => { setMode('ragged'); setSel({ r: 0, c: 3 }); }}
          >
            Ragged (triangleArray)
          </button>
        </div>
      </div>
      <p className="card-desc" style={{ marginTop: 8 }}>
        Click any cell to inspect <span className="inline-code">matrix[r][c]</span>, row length <span className="inline-code">matrix[r].length</span>, row sum, and column sum.
      </p>

      <div style={{ overflowX: 'auto', margin: '14px 0' }}>
        {matrix.map((row, rIdx) => (
          <div key={rIdx} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <span className="inline-code" style={{ minWidth: 58, textAlign: 'center', fontSize: 12 }}>
              row [{rIdx}]
            </span>
            {row.map((val, cIdx) => {
              const isSelected = rIdx === safeR && cIdx === safeC;
              const sameRowOrCol = rIdx === safeR || cIdx === safeC;
              return (
                <button
                  key={cIdx}
                  type="button"
                  onClick={() => setSel({ r: rIdx, c: cIdx })}
                  className={`string-cell ${isSelected ? 'match' : sameRowOrCol ? 'in-slice' : ''}`}
                  style={{ minWidth: 54, padding: '8px 6px' }}
                >
                  <div className="string-char">{val}</div>
                  <div className="string-idx">[{rIdx}][{cIdx}]</div>
                </button>
              );
            })}
            <span className="small muted" style={{ marginLeft: 6, fontFamily: 'var(--font-mono)' }}>
              len = {row.length}
            </span>
          </div>
        ))}
      </div>

      <div className="var-boxes">
        <div className="var-box changed">
          <div className="var-name">matrix[{safeR}][{safeC}]</div>
          <div className="var-val">{matrix[safeR][safeC]}</div>
        </div>
        <div className="var-box">
          <div className="var-name">matrix.length (rows)</div>
          <div className="var-val">{matrix.length}</div>
        </div>
        <div className="var-box">
          <div className="var-name">matrix[{safeR}].length</div>
          <div className="var-val">{matrix[safeR].length}</div>
        </div>
        <div className="var-box">
          <div className="var-name">Row {safeR} Sum</div>
          <div className="var-val">{rowSum}</div>
        </div>
        <div className="var-box">
          <div className="var-name">Col {safeC} Sum</div>
          <div className="var-val">{colSum}</div>
        </div>
      </div>

      {mode === 'ragged' && (
        <div className="callout callout-trap" style={{ marginBottom: 0 }}>
          <strong>Why Inner Loop Must Use matrix[row].length</strong>
          Row 0 has length 5, while row 4 has length 1. Using <span className="inline-code">matrix[0].length</span> would crash with <span className="inline-code">ArrayIndexOutOfBoundsException</span>!
        </div>
      )}
    </div>
  );
}
