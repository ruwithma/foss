import { useState, useEffect } from 'react';

function AnimatedLogo() {
  return (
    <svg viewBox="0 0 200 200" width="180" height="180">
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6c63ff" />
          <stop offset="100%" stopColor="#e94efc" />
        </linearGradient>
        <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d2ff" />
          <stop offset="100%" stopColor="#6c63ff" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="80" fill="none" stroke="url(#grad1)" strokeWidth="2" opacity="0.3">
        <animateTransform attributeName="transform" type="rotate" dur="20s" from="0 100 100" to="360 100 100" repeatCount="indefinite" />
      </circle>
      <polygon points="100,30 160,75 140,140 60,140 40,75" fill="none" stroke="url(#grad2)" strokeWidth="2" strokeLinejoin="round">
        <animateTransform attributeName="transform" type="rotate" dur="15s" from="0 100 100" to="-360 100 100" repeatCount="indefinite" />
      </polygon>
      <circle cx="100" cy="100" r="40" fill="url(#grad1)" opacity="0.15">
        <animate attributeName="r" values="35;45;35" dur="3s" repeatCount="indefinite" />
      </circle>
      <text x="100" y="108" textAnchor="middle" fill="url(#grad1)" fontSize="28" fontWeight="bold">VS</text>
    </svg>
  );
}

function GeometricPattern() {
  const [hue, setHue] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setHue(h => (h + 1) % 360), 50);
    return () => clearInterval(interval);
  }, []);

  const shapes = [];
  for (let i = 0; i < 6; i++) {
    const angle = (i * 60) * (Math.PI / 180);
    const x = 100 + Math.cos(angle) * 55;
    const y = 100 + Math.sin(angle) * 55;
    shapes.push(
      <circle
        key={i}
        cx={x}
        cy={y}
        r="25"
        fill="none"
        stroke={`hsl(${(hue + i * 60) % 360}, 80%, 65%)`}
        strokeWidth="1.5"
        opacity="0.7"
      />
    );
  }

  return (
    <svg viewBox="0 0 200 200" width="180" height="180">
      <circle cx="100" cy="100" r="55" fill="none" stroke={`hsl(${hue}, 80%, 65%)`} strokeWidth="1" opacity="0.3" />
      {shapes}
      <circle cx="100" cy="100" r="12" fill={`hsl(${hue}, 80%, 65%)`} opacity="0.6" />
    </svg>
  );
}

function IconSet() {
  return (
    <svg viewBox="0 0 280 80" width="280" height="80">
      {/* Code icon */}
      <g transform="translate(20, 10)">
        <rect width="56" height="56" rx="12" fill="rgba(108,99,255,0.15)" stroke="rgba(108,99,255,0.3)" strokeWidth="1" />
        <polyline points="20,22 12,30 20,38" fill="none" stroke="#6c63ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="36,22 44,30 36,38" fill="none" stroke="#6c63ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="30" y1="18" x2="26" y2="42" stroke="#e94efc" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Chart icon */}
      <g transform="translate(100, 10)">
        <rect width="56" height="56" rx="12" fill="rgba(0,210,255,0.1)" stroke="rgba(0,210,255,0.3)" strokeWidth="1" />
        <rect x="12" y="30" width="8" height="14" rx="2" fill="#00d2ff" />
        <rect x="24" y="22" width="8" height="22" rx="2" fill="#6c63ff" />
        <rect x="36" y="14" width="8" height="30" rx="2" fill="#e94efc" />
      </g>
      {/* Palette icon */}
      <g transform="translate(180, 10)">
        <rect width="56" height="56" rx="12" fill="rgba(233,78,252,0.1)" stroke="rgba(233,78,252,0.3)" strokeWidth="1" />
        <circle cx="22" cy="22" r="5" fill="#6c63ff" />
        <circle cx="34" cy="22" r="5" fill="#e94efc" />
        <circle cx="22" cy="34" r="5" fill="#00d2ff" />
        <circle cx="34" cy="34" r="5" fill="#38ef7d" />
      </g>
    </svg>
  );
}

export default function SVGDemo() {
  return (
    <section id="svg" className="section">
      <div className="section-header">
        <span className="section-label" style={{ background: 'rgba(108,99,255,0.1)', color: '#8b83ff', border: '1px solid rgba(108,99,255,0.2)' }}>
          SVG Generation
        </span>
        <h2 className="section-title">Scalable Vector Graphics</h2>
        <p className="section-subtitle">
          Crisp at any resolution. Animated, interactive, and fully programmable.
        </p>
      </div>

      <div className="demo-grid">
        <div className="demo-card">
          <div className="demo-card-preview">
            <AnimatedLogo />
          </div>
          <h3 className="demo-card-title">Animated Logos</h3>
          <p className="demo-card-desc">Rotating geometry with gradient fills and pulsing animations, defined entirely in SVG markup.</p>
        </div>

        <div className="demo-card">
          <div className="demo-card-preview">
            <GeometricPattern />
          </div>
          <h3 className="demo-card-title">Dynamic Patterns</h3>
          <p className="demo-card-desc">Color-cycling geometric patterns driven by React state and HSL color math.</p>
        </div>

        <div className="demo-card">
          <div className="demo-card-preview" style={{ padding: '1rem' }}>
            <IconSet />
          </div>
          <h3 className="demo-card-title">Icon Systems</h3>
          <p className="demo-card-desc">Consistent icon sets with precise alignment, rounded strokes, and themed color palettes.</p>
        </div>
      </div>
    </section>
  );
}
