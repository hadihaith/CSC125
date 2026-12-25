import React from 'react';
import { JavaCode } from '../utils/javaHighlight.jsx';

export default function LessonView({ chapter, onNext }) {
  return (
    <div>
      {chapter.sections.map((section) => (
        <div key={section.id} id={section.id} className="card lesson-section-anchor">
          <h3 className="card-title">{section.title}</h3>
          <p className="card-desc">{section.summary}</p>

          {section.bullets && (
            <ul className="bullet-list">
              {section.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}

          {section.table && (
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    {section.table.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx}>
                          {cIdx === 0 ? <strong>{cell}</strong> : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {section.codeExample && (
            <div style={{ marginTop: 12 }}>
              <JavaCode
                code={section.codeExample.code}
                filename={section.codeExample.filename}
              />
            </div>
          )}

          {section.trap && (
            <div className="callout callout-trap">
              <strong>✗ Common Trap: {section.trap.title}</strong>
              {section.trap.body}
            </div>
          )}

          {section.tip && (
            <div className="callout callout-tip">
              <strong>✓ Pro Tip: {section.tip.title}</strong>
              {section.tip.body}
            </div>
          )}
        </div>
      ))}

      <div className="next-step-bar">
        <div>
          <strong>Ready to try it hands-on?</strong>
          <div className="small muted">Open Chapter {chapter.number}’s interactive visual simulator next.</div>
        </div>
        <button type="button" className="btn btn-primary" onClick={onNext}>
          Next: Interactive Lab →
        </button>
      </div>
    </div>
  );
}
