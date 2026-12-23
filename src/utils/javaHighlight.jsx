import React from 'react';

const KEYWORDS = new Set([
  'public', 'private', 'protected', 'class', 'static', 'void', 'final',
  'if', 'else', 'switch', 'case', 'default', 'break', 'continue',
  'while', 'do', 'for', 'new', 'import', 'return', 'true', 'false',
  'int', 'double', 'float', 'long', 'short', 'byte', 'char', 'boolean',
]);

const TYPES = new Set([
  'String', 'System', 'Scanner', 'Math', 'Character', 'Integer', 'Double',
  'out', 'in',
]);

const TOKEN_REGEX =
  /(\/\/.*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?[fFdDlL]?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

export function tokenizeJavaLine(line) {
  const parts = [];
  let lastIndex = 0;
  let match;
  TOKEN_REGEX.lastIndex = 0;

  while ((match = TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'plain', value: line.slice(lastIndex, match.index) });
    }
    const token = match[0];
    let type = 'plain';
    if (token.startsWith('//') || token.startsWith('/*')) {
      type = 'cmt';
    } else if (token.startsWith('"') || token.startsWith("'")) {
      type = 'str';
    } else if (/^\d/.test(token)) {
      type = 'num';
    } else if (KEYWORDS.has(token)) {
      type = 'kw';
    } else if (TYPES.has(token)) {
      type = 'type';
    } else if (line[match.index + token.length] === '(') {
      type = 'fn';
    }
    parts.push({ type, value: token });
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push({ type: 'plain', value: line.slice(lastIndex) });
  }
  return parts;
}

export function renderHighlightedLine(line, keyPrefix = 'tok') {
  if (!line) return ' ';
  return tokenizeJavaLine(line).map((part, idx) =>
    part.type === 'plain' ? (
      <React.Fragment key={`${keyPrefix}-${idx}`}>{part.value}</React.Fragment>
    ) : (
      <span key={`${keyPrefix}-${idx}`} className={`tok-${part.type}`}>
        {part.value}
      </span>
    )
  );
}

export function JavaCode({ code, filename = 'Example.java', highlightLine = null }) {
  const lines = code.replace(/\r\n/g, '\n').split('\n');
  return (
    <div className="code-wrapper">
      <div className="code-header">
        <span>
          <span className="code-dots">
            <span />
            <span />
            <span />
          </span>
          {filename}
        </span>
        <span>Java</span>
      </div>
      <pre className="code-pre">
        {lines.map((line, i) => {
          const lineNo = i + 1;
          return (
            <div
              key={lineNo}
              className={`code-line ${highlightLine === lineNo ? 'highlight' : ''}`}
            >
              <span className="code-line-num">{lineNo}</span>
              <span className="code-line-text">
                {renderHighlightedLine(line, `l${lineNo}`)}
              </span>
            </div>
          );
        })}
      </pre>
    </div>
  );
}

export function ClickableJavaCode({
  code,
  filename = 'FindTheBug.java',
  selectedLine = null,
  bugLine = null,
  status = 'idle',
  onSelectLine,
}) {
  const lines = code.replace(/\r\n/g, '\n').split('\n');
  return (
    <div className="code-wrapper">
      <div className="code-header">
        <span>
          <span className="code-dots">
            <span />
            <span />
            <span />
          </span>
          {filename}
        </span>
        <span>Click the buggy line</span>
      </div>
      <pre className="code-pre">
        {lines.map((line, i) => {
          const lineNo = i + 1;
          let cls = 'code-line clickable';
          if (status === 'correct' && lineNo === bugLine) {
            cls += ' line-correct';
          } else if (status === 'wrong' && lineNo === selectedLine) {
            cls += ' line-wrong';
          } else if (status === 'revealed' && lineNo === bugLine) {
            cls += ' line-correct';
          }
          return (
            <div
              key={lineNo}
              role="button"
              tabIndex={0}
              className={cls}
              onClick={() => onSelectLine(lineNo)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectLine(lineNo);
                }
              }}
            >
              <span className="code-line-num">{lineNo}</span>
              <span className="code-line-text">
                {renderHighlightedLine(line, `c${lineNo}`)}
              </span>
            </div>
          );
        })}
      </pre>
    </div>
  );
}
