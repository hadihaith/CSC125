import React, { useState } from 'react';

export default function Ch4Visualizer() {
  const [text, setText] = useState('Welcome to Java');
  const [startIdx, setStartIdx] = useState(0);
  const [endIdx, setEndIdx] = useState(11);
  const [search, setSearch] = useState('o');
  const [selectedCharIdx, setSelectedCharIdx] = useState(0);

  const len = text.length;
  const safeStart = Math.min(startIdx, len);
  const safeEnd = Math.max(safeStart, Math.min(endIdx, len));
  const slice = text.slice(safeStart, safeEnd);

  const firstMatch = search ? text.indexOf(search) : -1;
  const lastMatch = search ? text.lastIndexOf(search) : -1;
  const activeChar = text[Math.min(selectedCharIdx, Math.max(0, len - 1))] ?? ' ';
  const activeCode = activeChar.charCodeAt(0);

  return (
    <div>
      <div className="card">
        <h3 className="card-title">Interactive String Index & substring() Explorer</h3>
        <p className="card-desc">
          Notice <span className="inline-code">substring(start, end)</span> <b>includes</b> start, and <b>excludes</b> end (dashed box).
        </p>

        <div className="btn-row" style={{ marginBottom: 10 }}>
          <input
            className="text-input"
            style={{ maxWidth: 340 }}
            value={text}
            onChange={(e) => {
              const v = e.target.value;
              setText(v);
              setEndIdx((prev) => Math.min(prev, v.length));
              setStartIdx((prev) => Math.min(prev, v.length));
            }}
          />
          <span className="inline-code">length() = {len}</span>
          <span className="inline-code">valid indexes: 0..{Math.max(0, len - 1)}</span>
        </div>

        <div className="string-cells">
          {text.split('').map((ch, i) => {
            const inSlice = i >= safeStart && i < safeEnd;
            const isEndExcluded = i === safeEnd;
            const isMatch = search && (i === firstMatch || i === lastMatch);
            return (
              <button
                key={`${i}-${ch}`}
                type="button"
                onClick={() => setSelectedCharIdx(i)}
                className={`string-cell ${inSlice ? 'in-slice' : ''} ${isMatch ? 'match' : ''} ${isEndExcluded ? 'end-excluded' : ''}`}
              >
                <div className="string-char">{ch === ' ' ? '␣' : ch}</div>
                <div className="string-idx">{i}</div>
              </button>
            );
          })}
        </div>

        <div className="grid-2">
          <div>
            <div className="slider-row">
              <span className="small" style={{ minWidth: 55 }}>start:</span>
              <input type="range" min="0" max={len} value={safeStart} onChange={(e) => setStartIdx(Number(e.target.value))} />
              <strong className="inline-code">{safeStart}</strong>
            </div>
            <div className="slider-row">
              <span className="small" style={{ minWidth: 55 }}>end:</span>
              <input type="range" min="0" max={len} value={safeEnd} onChange={(e) => setEndIdx(Number(e.target.value))} />
              <strong className="inline-code">{safeEnd}</strong>
            </div>
          </div>
          <div className="var-boxes" style={{ margin: 0 }}>
            <div className="var-box changed" style={{ flex: 1 }}>
              <div className="var-name">s.substring({safeStart}, {safeEnd})</div>
              <div className="var-val" style={{ fontSize: 16 }}>"{slice}"</div>
            </div>
            <div className="var-box">
              <div className="var-name">charAt({Math.min(selectedCharIdx, Math.max(0, len - 1))})</div>
              <div className="var-val" style={{ fontSize: 16 }}>'{activeChar === ' ' ? '␣' : activeChar}' ({activeCode})</div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
          <div className="btn-row">
            <label className="small muted">Search (case-sensitive):</label>
            <input
              className="text-input"
              style={{ width: 160 }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span className={`status-badge ${firstMatch >= 0 ? 'correct' : 'wrong'}`}>
              indexOf → {firstMatch}
            </span>
            <span className={`status-badge ${lastMatch >= 0 ? 'correct' : 'wrong'}`}>
              lastIndexOf → {lastMatch}
            </span>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">String (+) vs char (+) Quick Lab</h3>
        <p className="card-desc">Compare why double quotes concatenate text while single quotes add Unicode numbers.</p>
        <div className="grid-2">
          <div className="check-row pass">
            <span className="check-icon">A</span>
            <span style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: 13 }}>"1" + 1 + 1</span>
            <strong>"111"</strong>
          </div>
          <div className="check-row pass">
            <span className="check-icon">B</span>
            <span style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: 13 }}>"1" + (1 + 1)</span>
            <strong>"12"</strong>
          </div>
          <div className="check-row fail">
            <span className="check-icon">!</span>
            <span style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: 13 }}>'1' + 1  (49 + 1)</span>
            <strong>50</strong>
          </div>
          <div className="check-row fail">
            <span className="check-icon">!</span>
            <span style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: 13 }}>'1' + 1 + 1  (49 + 1 + 1)</span>
            <strong>51</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
