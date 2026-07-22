import { useState } from 'react';
function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="navbar">
      <div className="logo">
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
         </button>
        <img src="/images/logo.png" className="logo-mark" alt="Varikode logo" />
        Varikode Technology
      </div>
      <div className={menuOpen ? "nav-links nav-links-open" : "nav-links"}>
        <a href="#">Features</a>
        <a href="#">Success Stories</a>
        <a href="#">Pricing</a>
        <a href="#">Resources</a>
      </div>
      <div className="nav-right">
        <a href="#" className="login-link">Login</a>
        <button className="cta-btn">Get Started</button>
      </div>
    </div>
  );
}

export default Navbar;