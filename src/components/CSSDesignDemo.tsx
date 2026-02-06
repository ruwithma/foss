export default function CSSDesignDemo() {
  return (
    <section id="css" className="section">
      <div className="section-header">
        <span className="section-label" style={{ background: 'rgba(233,78,252,0.1)', color: '#e94efc', border: '1px solid rgba(233,78,252,0.2)' }}>
          HTML / CSS
        </span>
        <h2 className="section-title">Pure CSS Designs</h2>
        <p className="section-subtitle">
          Cards, layouts, gradients, and glassmorphism — no images needed.
        </p>
      </div>

      <div className="demo-grid">
        {/* Glassmorphism Card */}
        <div className="demo-card">
          <div className="demo-card-preview" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, #1a1a2e 0%, #2d1b4e 100%)' }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(16px)',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              padding: '1.5rem',
              width: '100%',
              maxWidth: '280px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #6c63ff, #e94efc)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                  color: 'white',
                  fontWeight: 'bold',
                }}>A</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Alex Chen</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Senior Engineer</div>
                </div>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Building the future of web experiences with modern CSS techniques.
              </p>
            </div>
          </div>
          <h3 className="demo-card-title">Glassmorphism</h3>
          <p className="demo-card-desc">Frosted glass effect using backdrop-filter, semi-transparent backgrounds, and subtle borders.</p>
        </div>

        {/* Gradient Showcase */}
        <div className="demo-card">
          <div className="demo-card-preview" style={{ padding: '1.5rem', flexDirection: 'column', gap: '0.5rem' }}>
            {[
              { gradient: 'linear-gradient(135deg, #6c63ff, #e94efc)', label: 'Aurora' },
              { gradient: 'linear-gradient(135deg, #00d2ff, #6c63ff)', label: 'Ocean' },
              { gradient: 'linear-gradient(135deg, #f7971e, #ffd200)', label: 'Sunset' },
              { gradient: 'linear-gradient(135deg, #11998e, #38ef7d)', label: 'Forest' },
            ].map(({ gradient, label }) => (
              <div key={label} style={{
                background: gradient,
                borderRadius: '8px',
                padding: '0.6rem 1.25rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                maxWidth: '280px',
              }}>
                <span style={{ fontWeight: 600, fontSize: '0.8rem', color: 'white' }}>{label}</span>
                <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.8)', fontFamily: 'monospace' }}>{gradient.match(/#\w+/g)?.join(' ')}</span>
              </div>
            ))}
          </div>
          <h3 className="demo-card-title">Gradient Systems</h3>
          <p className="demo-card-desc">Curated gradient palettes for consistent, on-brand visual design across any application.</p>
        </div>

        {/* Animated CSS */}
        <div className="demo-card">
          <div className="demo-card-preview" style={{ padding: '1.5rem', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%', maxWidth: '280px' }}>
              {[80, 60, 92, 45].map((val, i) => {
                const colors = ['#6c63ff', '#e94efc', '#00d2ff', '#38ef7d'];
                const labels = ['React', 'TypeScript', 'CSS', 'SVG'];
                return (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{labels[i]}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{val}%</span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '3px', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                      <div style={{
                        width: `${val}%`,
                        height: '100%',
                        borderRadius: '3px',
                        background: colors[i],
                        transition: 'width 1s ease',
                      }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <h3 className="demo-card-title">Progress & Metrics</h3>
          <p className="demo-card-desc">Clean skill bars and progress indicators styled with pure CSS transitions.</p>
        </div>
      </div>
    </section>
  );
}
