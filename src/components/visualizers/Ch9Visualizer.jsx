import React, { useState } from 'react';

export default function Ch9Visualizer() {
  const [circles, setCircles] = useState([
    { id: 1, radius: 1 },
    { id: 2, radius: 5 },
  ]);

  const [tv, setTv] = useState({ on: false, channel: 1, volumeLevel: 1 });
  const [tvWarning, setTvWarning] = useState('');

  const addCircle = () => {
    if (circles.length >= 4) return;
    setCircles((prev) => [...prev, { id: prev.length + 1, radius: 3 }]);
  };

  const setRadius = (id, r) => {
    setCircles((prev) => prev.map((c) => (c.id === id ? { ...c, radius: r } : c)));
  };

  const tvAction = (fn, label) => {
    if (!tv.on) {
      setTvWarning(`Blocked: "${label}" ignored because tv1.on is false! Turn the TV ON first.`);
      return;
    }
    setTvWarning('');
    setTv(fn);
  };

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <h3 className="card-title" style={{ margin: 0 }}>
            Circle Factory · Instance vs <span className="inline-code">static</span>
          </h3>
          <div className="btn-row">
            <span className="status-badge correct">
              static numberOfObjects = {circles.length}
            </span>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              disabled={circles.length >= 4}
              onClick={addCircle}
            >
              + new Circle()
            </button>
          </div>
        </div>
        <p className="card-desc" style={{ marginTop: 6 }}>
          Each Circle keeps its <b>own</b> instance <span className="inline-code">radius</span>, while <span className="inline-code">Circle.numberOfObjects</span> is <b>shared</b> across all objects.
        </p>

        <div className="grid-2">
          {circles.map((c) => (
            <div key={c.id} className="challenge-card" style={{ padding: 14, margin: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                <strong>circle{c.id} : Circle</strong>
                <span className="muted">area = {(c.radius * c.radius * Math.PI).toFixed(1)}</span>
              </div>
              <div className="slider-row" style={{ marginTop: 8 }}>
                <span className="small">radius =</span>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={c.radius}
                  onChange={(e) => setRadius(c.id, Number(e.target.value))}
                />
                <strong className="inline-code">{c.radius}.0</strong>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <h3 className="card-title" style={{ margin: 0 }}>
            Interactive <span className="inline-code">TV</span> Object Remote (Listing 9.3)
          </h3>
          <span className={`status-badge ${tv.on ? 'correct' : 'wrong'}`}>
            on = {String(tv.on)}
          </span>
        </div>

        <div className="var-boxes">
          <div className="var-box">
            <div className="var-name">tv1.on</div>
            <div className="var-val" style={{ fontSize: 18 }}>{tv.on ? 'ON' : 'OFF'}</div>
          </div>
          <div className="var-box changed">
            <div className="var-name">tv1.channel (1..120)</div>
            <div className="var-val">{tv.channel}</div>
          </div>
          <div className="var-box changed">
            <div className="var-name">tv1.volumeLevel (1..7)</div>
            <div className="var-val">{tv.volumeLevel}</div>
          </div>
        </div>

        <div className="btn-row">
          <button
            type="button"
            className={`btn btn-sm ${tv.on ? '' : 'btn-success'}`}
            onClick={() => { setTv((t) => ({ ...t, on: !t.on })); setTvWarning(''); }}
          >
            {tv.on ? 'tv1.turnOff()' : 'tv1.turnOn()'}
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => tvAction((t) => ({ ...t, channel: Math.min(120, t.channel + 1) }), 'channelUp()')}
          >
            channelUp()
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => tvAction((t) => ({ ...t, channel: Math.max(1, t.channel - 1) }), 'channelDown()')}
          >
            channelDown()
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => tvAction((t) => ({ ...t, volumeLevel: Math.min(7, t.volumeLevel + 1) }), 'volumeUp()')}
          >
            volumeUp()
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => tvAction((t) => ({ ...t, volumeLevel: Math.max(1, t.volumeLevel - 1) }), 'volumeDown()')}
          >
            volumeDown()
          </button>
        </div>

        {tvWarning && (
          <div className="callout callout-trap" style={{ marginTop: 12, marginBottom: 0 }}>
            <strong>Guard Condition Triggered</strong>
            {tvWarning}
          </div>
        )}
      </div>
    </div>
  );
}
