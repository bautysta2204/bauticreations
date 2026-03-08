const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <a href="#" className="header-logo">
          <i className="fa-solid fa-chart-line"></i>
          LatAm FICC Hub
        </a>
        
        <nav className="header-nav">
          <a href="#" className="active">Blog</a>
          <a href="#">Market Data</a>
          <a href="#">Research</a>
          <a href="#">About</a>
        </nav>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <i className="fa-solid fa-magnifying-glass" style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.8)' }}></i>
          <button style={{ 
            backgroundColor: 'var(--secondary-color)', 
            color: 'var(--primary-color)', 
            border: 'none', 
            padding: '0.5rem 1rem', 
            borderRadius: '4px', 
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            Subscribe
          </button>
        </div>
      </div>
    </header>
  );
};
