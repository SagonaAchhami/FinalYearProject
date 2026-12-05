
type NavbarProps = {
  onLoginClick: () => void;
  onRegisterClick: () => void;
};

function Navbar({ onLoginClick, onRegisterClick }: NavbarProps) {
  return (
    <header className="public-navbar">
      <a href="#home" className="public-logo">
        Abroguide<span>.</span>
      </a>

      <nav className="public-nav-links">
        <a href="#home">Home</a>
        <a href="#destinations">Destinations</a>
        <a href="#how-it-works">How It Works</a>
        <a href="#about">About</a>
      </nav>

      <div className="public-nav-actions">
        <button
          className="nav-login-button"
          onClick={onLoginClick}
        >
          Sign In
        </button>

        <button
          className="nav-register-button"
          onClick={onRegisterClick}
        >
          Get Started
        </button>
      </div>
    </header>
  );
}

export default Navbar;
