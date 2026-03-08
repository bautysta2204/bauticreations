const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>LatAm FICC Hub</h3>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginBottom: '1rem' }}>
            Premier insights into Emerging Markets Fixed Income, Currencies, and Commodities across the Latin American region.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <a href="#"><i className="fa-brands fa-linkedin" style={{ fontSize: '1.25rem' }}></i></a>
            <a href="#"><i className="fa-brands fa-twitter" style={{ fontSize: '1.25rem' }}></i></a>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>Topics</h3>
          <ul className="footer-links">
            <li><a href="#">Sovereign Rates</a></li>
            <li><a href="#">Corporate Credit</a></li>
            <li><a href="#">FX Strategies</a></li>
            <li><a href="#">Macro Commodities</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Company</h3>
          <ul className="footer-links">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contributors</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Stay Updated</h3>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
            Get the latest FICC insights delivered directly to your inbox.
          </p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email address" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2024 LatAm FICC Hub. All rights reserved. | Risk Disclosure - Emerging Markets</p>
      </div>
    </footer>
  );
};
