import { useState, useEffect, useCallback } from 'react';

function WaveVisualizer() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    let animId: number;
    const tick = () => {
      setTime(t => t + 0.03);
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  const width = 320, height = 120;
  const bars = 40;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="140" style={{ maxWidth: '360px' }}>
      {Array.from({ length: bars }, (_, i) => {
        const freq1 = Math.sin(time + i * 0.15) * 0.5 + 0.5;
        const freq2 = Math.cos(time * 0.7 + i * 0.2) * 0.3 + 0.3;
        const barHeight = (freq1 + freq2) * 40 + 5;
        const x = (i / bars) * width + 2;
        const barW = (width / bars) - 3;
        const hue = (i / bars) * 60 + 240;

        return (
          <rect
            key={i}
            x={x}
            y={height / 2 - barHeight / 2}
            width={barW}
            height={barHeight}
            rx={barW / 2}
            fill={`hsl(${hue}, 75%, 65%)`}
            opacity={0.85}
          />
        );
      })}
    </svg>
  );
}

function SortVisualizer() {
  const [bars, setBars] = useState<number[]>([]);
  const [sorting, setSorting] = useState(false);
  const [highlightedIndices, setHighlightedIndices] = useState<number[]>([]);

  const generateBars = useCallback(() => {
    const newBars = Array.from({ length: 20 }, () => Math.floor(Math.random() * 90) + 10);
    setBars(newBars);
    setHighlightedIndices([]);
    setSorting(false);
  }, []);

  useEffect(() => { generateBars(); }, [generateBars]);

  const bubbleSort = async () => {
    if (sorting) return;
    setSorting(true);
    const arr = [...bars];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        setHighlightedIndices([j, j + 1]);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setBars([...arr]);
        }
        await new Promise(r => setTimeout(r, 50));
      }
    }
    setHighlightedIndices([]);
    setSorting(false);
  };

  const width = 320, height = 120;
  const barW = width / bars.length - 2;

  return (
    <div style={{ textAlign: 'center' }}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="140" style={{ maxWidth: '360px' }}>
        {bars.map((val, i) => {
          const barH = (val / 100) * (height - 10);
          const x = i * (barW + 2) + 1;
          const isHighlighted = highlightedIndices.includes(i);
          return (
            <rect
              key={i}
              x={x}
              y={height - barH}
              width={barW}
              height={barH}
              rx={2}
              fill={isHighlighted ? '#e94efc' : '#6c63ff'}
              opacity={isHighlighted ? 1 : 0.7}
              style={{ transition: 'fill 0.1s' }}
            />
          );
        })}
      </svg>
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '0.5rem' }}>
        <button
          onClick={bubbleSort}
          disabled={sorting}
          style={{
            padding: '0.4rem 1rem',
            borderRadius: '6px',
            fontSize: '0.75rem',
            fontWeight: 600,
            background: sorting ? 'rgba(108,99,255,0.2)' : 'linear-gradient(135deg, #6c63ff, #e94efc)',
            color: 'white',
            opacity: sorting ? 0.6 : 1,
          }}
        >
          {sorting ? 'Sorting...' : 'Sort'}
        </button>
        <button
          onClick={generateBars}
          disabled={sorting}
          style={{
            padding: '0.4rem 1rem',
            borderRadius: '6px',
            fontSize: '0.75rem',
            fontWeight: 600,
            background: 'rgba(255,255,255,0.08)',
            color: 'var(--text-secondary)',
            border: '1px solid rgba(255,255,255,0.1)',
            opacity: sorting ? 0.6 : 1,
          }}
        >
          Shuffle
        </button>
      </div>
    </div>
  );
}

function OrbitVisualization() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    let animId: number;
    const tick = () => {
      setTime(t => t + 0.015);
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  const cx = 140, cy = 100;
  const orbits = [
    { radius: 35, speed: 1, size: 6, color: '#6c63ff' },
    { radius: 55, speed: 0.6, size: 5, color: '#e94efc' },
    { radius: 75, speed: 0.35, size: 4, color: '#00d2ff' },
  ];

  return (
    <svg viewBox="0 0 280 200" width="100%" height="200" style={{ maxWidth: '360px' }}>
      <circle cx={cx} cy={cy} r="12" fill="url(#orbit-center-grad)">
        <animate attributeName="r" values="11;13;11" dur="2s" repeatCount="indefinite" />
      </circle>
      <defs>
        <radialGradient id="orbit-center-grad">
          <stop offset="0%" stopColor="#ffd200" />
          <stop offset="100%" stopColor="#f7971e" />
        </radialGradient>
      </defs>
      {orbits.map((orbit, i) => {
        const angle = time * orbit.speed * 2 * Math.PI;
        const px = cx + orbit.radius * Math.cos(angle);
        const py = cy + orbit.radius * Math.sin(angle) * 0.6;
        return (
          <g key={i}>
            <ellipse
              cx={cx}
              cy={cy}
              rx={orbit.radius}
              ry={orbit.radius * 0.6}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
              strokeDasharray="3,4"
            />
            <circle cx={px} cy={py} r={orbit.size} fill={orbit.color}>
              <animate attributeName="opacity" values="0.7;1;0.7" dur="1.5s" repeatCount="indefinite" />
            </circle>
            <circle cx={px} cy={py} r={orbit.size * 2} fill={orbit.color} opacity="0.15" />
          </g>
        );
      })}
    </svg>
  );
}

export default function VisualizationDemo() {
  return (
    <section id="visualizations" className="section">
      <div className="section-header">
        <span className="section-label" style={{ background: 'rgba(56,239,125,0.1)', color: '#38ef7d', border: '1px solid rgba(56,239,125,0.2)' }}>
          React Visualizations
        </span>
        <h2 className="section-title">Interactive & Animated</h2>
        <p className="section-subtitle">
          State-driven animations and interactive visualizations powered by React.
        </p>
      </div>

      <div className="demo-grid">
        <div className="demo-card">
          <div className="demo-card-preview">
            <WaveVisualizer />
          </div>
          <h3 className="demo-card-title">Audio Waveforms</h3>
          <p className="demo-card-desc">Sine-wave driven bars with HSL color mapping, running at 60fps via requestAnimationFrame.</p>
        </div>

        <div className="demo-card">
          <div className="demo-card-preview" style={{ flexDirection: 'column', padding: '1rem' }}>
            <SortVisualizer />
          </div>
          <h3 className="demo-card-title">Algorithm Visualizer</h3>
          <p className="demo-card-desc">Watch bubble sort in action with highlighted comparisons and async step timing.</p>
        </div>

        <div className="demo-card">
          <div className="demo-card-preview">
            <OrbitVisualization />
          </div>
          <h3 className="demo-card-title">Orbital System</h3>
          <p className="demo-card-desc">Elliptical orbits with perspective scaling, pulsing bodies, and smooth circular motion.</p>
        </div>
      </div>
    </section>
  );
}
