import React, { useState } from 'react';

const RADIX_PRESETS = [
  { label: '"11" (base 2)', str: '11', base: 2 },
  { label: '"12" (base 8)', str: '12', base: 8 },
  { label: '"1A" (base 16)', str: '1A', base: 16 },
  { label: '"12" (base 2 · ERROR)', str: '12', base: 2 },
];

const REGEX_PRESETS = [
  { label: 'SSN Match', mode: 'match', input: '440-02-4534', pattern: '\\d{3}-\\d{2}-\\d{4}', replacement: '' },
  { label: 'Bad SSN', mode: 'match', input: '44-02-4534', pattern: '\\d{3}-\\d{2}-\\d{4}', replacement: '' },
  { label: 'replaceAll [$+#]', mode: 'replace', input: 'a+b$#c', pattern: '[$+#]', replacement: 'NNN' },
];

function parseJavaInt(str, radix) {
  const trimmed = str.trim();
  if (!trimmed) return { ok: false, error: 'NumberFormatException: For input string: ""' };
  const validDigits = '0123456789abcdefghijklmnopqrstuvwxyz'.slice(0, radix);
  const body = trimmed.startsWith('-') || trimmed.startsWith('+') ? trimmed.slice(1) : trimmed;
  if (!body) return { ok: false, error: `NumberFormatException: For input string: "${trimmed}"` };
  for (const ch of body.toLowerCase()) {
    if (!validDigits.includes(ch)) {
      return {
        ok: false,
        error: `NumberFormatException: "${ch}" is not a valid digit in base ${radix}`,
      };
    }
  }
  return { ok: true, value: parseInt(trimmed, radix) };
}

export default function Ch10Visualizer() {
  const [s1Mode, setS1Mode] = useState('literal');
  const [s2Mode, setS2Mode] = useState('new');
  const [s3Mode, setS3Mode] = useState('literal');

  const [radixInput, setRadixInput] = useState('1A');
  const [radixBase, setRadixBase] = useState(16);

  const [regexMode, setRegexMode] = useState('match');
  const [regexInput, setRegexInput] = useState('440-02-4534');
  const [regexPattern, setRegexPattern] = useState('\\d{3}-\\d{2}-\\d{4}');
  const [regexReplacement, setRegexReplacement] = useState('NNN');

  const getAddr = (mode, name) => (mode === 'literal' ? '@POOL_100' : `@HEAP_${name}`);
  const addr1 = getAddr(s1Mode, '201');
  const addr2 = getAddr(s2Mode, '202');
  const addr3 = getAddr(s3Mode, '203');

  const radixResult = parseJavaInt(radixInput, radixBase);

  let regexOutput = { ok: true, value: '' };
  try {
    if (regexMode === 'match') {
      const fullRe = new RegExp(`^(?:${regexPattern})$`);
      regexOutput = { ok: true, matched: fullRe.test(regexInput) };
    } else {
      const globalRe = new RegExp(regexPattern, 'g');
      regexOutput = { ok: true, value: regexInput.replace(globalRe, regexReplacement) };
    }
  } catch (err) {
    regexOutput = { ok: false, error: err.message };
  }

  return (
    <div>
      <div className="card">
        <h3 className="card-title" style={{ marginTop: 0 }}>
          String Interning &amp; Memory Pool Lab
        </h3>
        <p className="card-desc">
          Compare interned string literals (<span className="inline-code">"Java"</span>) against <span className="inline-code">new String("Java")</span>. Watch how <span className="inline-code">==</span> compares memory addresses while <span className="inline-code">.equals()</span> compares characters.
        </p>

        <div className="grid-3">
          {[
            { name: 's1', mode: s1Mode, setMode: setS1Mode, addr: addr1 },
            { name: 's2', mode: s2Mode, setMode: setS2Mode, addr: addr2 },
            { name: 's3', mode: s3Mode, setMode: setS3Mode, addr: addr3 },
          ].map((item) => (
            <div key={item.name} className="challenge-card" style={{ padding: 14, margin: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <strong className="inline-code">{item.name}</strong>
                <span className={`status-badge ${item.mode === 'literal' ? 'correct' : 'neutral'}`}>
                  {item.addr}
                </span>
              </div>
              <div className="small muted" style={{ fontFamily: 'var(--font-mono)', marginBottom: 10 }}>
                {item.mode === 'literal'
                  ? `String ${item.name} = "Java";`
                  : `String ${item.name} = new String("Java");`}
              </div>
              <div className="btn-row">
                <button
                  type="button"
                  className={`btn btn-sm ${item.mode === 'literal' ? 'btn-primary' : ''}`}
                  onClick={() => item.setMode('literal')}
                >
                  Literal
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${item.mode === 'new' ? 'btn-primary' : ''}`}
                  onClick={() => item.setMode('new')}
                >
                  new String
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="grid-3" style={{ marginTop: 14 }}>
          {[
            { label: 's1 == s2', pass: addr1 === addr2, note: 'Same address?' },
            { label: 's1 == s3', pass: addr1 === addr3, note: 'Same address?' },
            { label: 's1.equals(s2)', pass: true, note: 'Same text ("Java")' },
          ].map((cmp) => (
            <div key={cmp.label} className={`check-row ${cmp.pass ? 'pass' : 'fail'}`}>
              <span className="check-icon">{cmp.pass ? '✓' : '✗'}</span>
              <div>
                <strong className="inline-code">{cmp.label}</strong>
                <div className="small muted">
                  {String(cmp.pass)} — {cmp.note}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 className="card-title" style={{ marginTop: 0 }}>
          Radix Parser (<span className="inline-code">Integer.parseInt(str, radix)</span>)
        </h3>
        <div className="btn-row" style={{ marginBottom: 12 }}>
          {RADIX_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setRadixInput(p.str);
                setRadixBase(p.base);
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid-2" style={{ alignItems: 'end' }}>
          <div>
            <label className="small muted" htmlFor="ch10-radix-str">Input String</label>
            <input
              id="ch10-radix-str"
              className="text-input"
              value={radixInput}
              onChange={(e) => setRadixInput(e.target.value)}
            />
          </div>
          <div>
            <label className="small muted">Base (Radix)</label>
            <div className="btn-row" style={{ marginTop: 4 }}>
              {[2, 8, 10, 16].map((b) => (
                <button
                  key={b}
                  type="button"
                  className={`vis-tab ${radixBase === b ? 'active' : ''}`}
                  onClick={() => setRadixBase(b)}
                >
                  Base {b}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={`feedback-panel ${radixResult.ok ? 'correct' : 'wrong'}`} style={{ marginTop: 14 }}>
          <div className="feedback-heading">
            {radixResult.ok
              ? `✓ Integer.parseInt("${radixInput}", ${radixBase}) → ${radixResult.value}`
              : `✗ ${radixResult.error}`}
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title" style={{ marginTop: 0 }}>
          Regex Live Tester (<span className="inline-code">.matches()</span> &amp; <span className="inline-code">.replaceAll()</span>)
        </h3>
        <div className="btn-row" style={{ marginBottom: 12 }}>
          {REGEX_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setRegexMode(p.mode);
                setRegexInput(p.input);
                setRegexPattern(p.pattern);
                if (p.replacement) setRegexReplacement(p.replacement);
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="vis-tabs" style={{ marginBottom: 12 }}>
          <button
            type="button"
            className={`vis-tab ${regexMode === 'match' ? 'active' : ''}`}
            onClick={() => setRegexMode('match')}
          >
            .matches(regex)
          </button>
          <button
            type="button"
            className={`vis-tab ${regexMode === 'replace' ? 'active' : ''}`}
            onClick={() => setRegexMode('replace')}
          >
            .replaceAll(regex, replacement)
          </button>
        </div>

        <div className="grid-2">
          <div>
            <label className="small muted" htmlFor="ch10-regex-in">Test String</label>
            <input
              id="ch10-regex-in"
              className="text-input"
              value={regexInput}
              onChange={(e) => setRegexInput(e.target.value)}
            />
          </div>
          <div>
            <label className="small muted" htmlFor="ch10-regex-pat">Regex Pattern</label>
            <input
              id="ch10-regex-pat"
              className="text-input"
              style={{ fontFamily: 'var(--font-mono)' }}
              value={regexPattern}
              onChange={(e) => setRegexPattern(e.target.value)}
            />
          </div>
        </div>

        {regexMode === 'replace' && (
          <div style={{ marginTop: 10 }}>
            <label className="small muted" htmlFor="ch10-regex-rep">Replacement</label>
            <input
              id="ch10-regex-rep"
              className="text-input"
              style={{ maxWidth: 260, fontFamily: 'var(--font-mono)' }}
              value={regexReplacement}
              onChange={(e) => setRegexReplacement(e.target.value)}
            />
          </div>
        )}

        <div
          className={`feedback-panel ${
            !regexOutput.ok
              ? 'wrong'
              : regexMode === 'match'
              ? regexOutput.matched
                ? 'correct'
                : 'wrong'
              : 'correct'
          }`}
          style={{ marginTop: 14 }}
        >
          <div className="feedback-heading">
            {!regexOutput.ok
              ? `✗ Invalid regex: ${regexOutput.error}`
              : regexMode === 'match'
              ? regexOutput.matched
                ? '✓ MATCH — returns true'
                : '✗ NO MATCH — returns false'
              : `✓ Result: "${regexOutput.value}"`}
          </div>
        </div>
      </div>
    </div>
  );
}
