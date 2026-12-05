
function Footer() {
  return (
    <footer className="public-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>Abroguide<span>.</span></h2>
          <p>
            Your journey to studying abroad starts here.
            Discover opportunities and plan your future
            with confidence.
          </p>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <a href="#destinations">Destinations</a>
          <a href="#universities">Universities</a>
          <a href="#how-it-works">How It Works</a>
        </div>

        <div className="footer-column">
          <h3>Platform</h3>
          <a href="#about">About Us</a>
          <a href="#features">Our Features</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-column">
          <h3>Account</h3>
          <a href="#home">Student Portal</a>
          <a href="#home">Get Started</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Abroguide.
          All rights reserved.
        </p>
        <p>Made for your future.</p>
      </div>
    </footer>
  );
}

export default Footer;
