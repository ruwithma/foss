export default function Footer() {
  return (
    <footer style={{
      textAlign: 'center',
      padding: '3rem 2rem',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      color: 'var(--text-secondary)',
      fontSize: '0.85rem',
    }}>
      <p style={{ marginBottom: '0.5rem' }}>
        Every visual on this page was generated with code — no image files, no design tools.
      </p>
      <p style={{ opacity: 0.6 }}>
        Built with React + TypeScript + Vite
      </p>
    </footer>
  );
}
