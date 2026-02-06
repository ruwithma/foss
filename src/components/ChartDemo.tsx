import { useState } from 'react';

const DATA = [
  { label: 'Jan', value: 45 },
  { label: 'Feb', value: 62 },
  { label: 'Mar', value: 38 },
  { label: 'Apr', value: 85 },
  { label: 'May', value: 71 },
  { label: 'Jun', value: 93 },
];

const PIE_DATA = [
  { label: 'React', value: 40, color: '#6c63ff' },
  { label: 'Vue', value: 25, color: '#e94efc' },
  { label: 'Angular', value: 20, color: '#00d2ff' },
  { label: 'Svelte', value: 15, color: '#38ef7d' },
];

function BarChart() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const maxValue = Math.max(...DATA.map(d => d.value));
  const chartHeight = 160;
  const barWidth = 32;
  const gap = 20;
  const totalWidth = DATA.length * (barWidth + gap) - gap;

  return (
    <svg viewBox={`0 0 ${totalWidth + 40} ${chartHeight + 40}`} width="100%" height="200" style={{ maxWidth: '360px' }}>
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((frac, i) => {
        const y = chartHeight - frac * chartHeight + 10;
        return (
          <line key={i} x1="20" y1={y} x2={totalWidth + 20} y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        );
      })}
      {/* Bars */}
      {DATA.map((d, i) => {
        const barHeight = (d.value / maxValue) * chartHeight;
        const x = 20 + i * (barWidth + gap);
        const y = chartHeight - barHeight + 10;
        const isHovered = hoveredIndex === i;
        return (
          <g key={i}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            style={{ cursor: 'pointer' }}
          >
            <defs>
              <linearGradient id={`bar-grad-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6c63ff" />
                <stop offset="100%" stopColor="#e94efc" />
              </linearGradient>
            </defs>
            <rect
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              rx={4}
              fill={`url(#bar-grad-${i})`}
              opacity={isHovered ? 1 : 0.8}
              style={{ transition: 'opacity 0.2s' }}
            />
            {isHovered && (
              <text
                x={x + barWidth / 2}
                y={y - 8}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="11"
                fontWeight="600"
              >{d.value}</text>
            )}
            <text
              x={x + barWidth / 2}
              y={chartHeight + 28}
              textAnchor="middle"
              fill="var(--text-secondary)"
              fontSize="10"
            >{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

function PieChart() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const total = PIE_DATA.reduce((sum, d) => sum + d.value, 0);
  const cx = 100, cy = 100, radius = 70;

  let currentAngle = -Math.PI / 2;
  const slices = PIE_DATA.map((d, i) => {
    const sliceAngle = (d.value / total) * 2 * Math.PI;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sliceAngle;
    currentAngle = endAngle;

    const x1 = cx + radius * Math.cos(startAngle);
    const y1 = cy + radius * Math.sin(startAngle);
    const x2 = cx + radius * Math.cos(endAngle);
    const y2 = cy + radius * Math.sin(endAngle);
    const largeArc = sliceAngle > Math.PI ? 1 : 0;

    const midAngle = startAngle + sliceAngle / 2;
    const isHovered = hoveredIndex === i;
    const offset = isHovered ? 6 : 0;
    const tx = offset * Math.cos(midAngle);
    const ty = offset * Math.sin(midAngle);

    return (
      <g key={i}
        onMouseEnter={() => setHoveredIndex(i)}
        onMouseLeave={() => setHoveredIndex(null)}
        style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
        transform={`translate(${tx}, ${ty})`}
      >
        <path
          d={`M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`}
          fill={d.color}
          opacity={isHovered ? 1 : 0.85}
          stroke="var(--bg-card)"
          strokeWidth="2"
        />
      </g>
    );
  });

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
      <svg viewBox="0 0 200 200" width="160" height="160">
        {slices}
        <circle cx={cx} cy={cy} r="35" fill="var(--bg-card)" />
        <text x={cx} y={cy + 4} textAnchor="middle" fill="var(--text-primary)" fontSize="14" fontWeight="700">
          {hoveredIndex !== null ? `${PIE_DATA[hoveredIndex].value}%` : '100%'}
        </text>
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {PIE_DATA.map((d, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
            <div style={{ width: 10, height: 10, borderRadius: 3, background: d.color }} />
            <span style={{ color: hoveredIndex === i ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LineChart() {
  const maxValue = Math.max(...DATA.map(d => d.value));
  const width = 320, height = 160, padding = 20;
  const innerW = width - padding * 2;
  const innerH = height - padding * 2;

  const points = DATA.map((d, i) => ({
    x: padding + (i / (DATA.length - 1)) * innerW,
    y: padding + innerH - (d.value / maxValue) * innerH,
  }));

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height + 20}`} width="100%" height="200" style={{ maxWidth: '360px' }}>
      <defs>
        <linearGradient id="area-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6c63ff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#6c63ff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6c63ff" />
          <stop offset="100%" stopColor="#e94efc" />
        </linearGradient>
      </defs>
      {/* Grid */}
      {[0, 0.5, 1].map((frac, i) => {
        const y = padding + innerH - frac * innerH;
        return <line key={i} x1={padding} y1={y} x2={width - padding} y2={y} stroke="rgba(255,255,255,0.05)" />;
      })}
      <path d={areaD} fill="url(#area-grad)" />
      <path d={pathD} fill="none" stroke="url(#line-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill="#6c63ff" stroke="var(--bg-card)" strokeWidth="2" />
          <text x={p.x} y={height - padding + 16} textAnchor="middle" fill="var(--text-secondary)" fontSize="10">{DATA[i].label}</text>
        </g>
      ))}
    </svg>
  );
}

export default function ChartDemo() {
  return (
    <section id="charts" className="section">
      <div className="section-header">
        <span className="section-label" style={{ background: 'rgba(0,210,255,0.1)', color: '#00d2ff', border: '1px solid rgba(0,210,255,0.2)' }}>
          Charts & Diagrams
        </span>
        <h2 className="section-title">Data Visualization</h2>
        <p className="section-subtitle">
          Interactive charts built with SVG — no charting library required.
        </p>
      </div>

      <div className="demo-grid">
        <div className="demo-card">
          <div className="demo-card-preview">
            <BarChart />
          </div>
          <h3 className="demo-card-title">Bar Charts</h3>
          <p className="demo-card-desc">Gradient-filled bars with hover tooltips and responsive grid lines.</p>
        </div>

        <div className="demo-card">
          <div className="demo-card-preview">
            <PieChart />
          </div>
          <h3 className="demo-card-title">Donut Charts</h3>
          <p className="demo-card-desc">Interactive slices with expand-on-hover, center label, and color legend.</p>
        </div>

        <div className="demo-card">
          <div className="demo-card-preview">
            <LineChart />
          </div>
          <h3 className="demo-card-title">Area Charts</h3>
          <p className="demo-card-desc">Smooth line charts with gradient fills and point markers along the data path.</p>
        </div>
      </div>
    </section>
  );
}
