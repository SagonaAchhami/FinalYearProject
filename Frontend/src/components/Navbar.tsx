
type NavbarProps = {
  onLoginClick?: () => void;
  onRegisterClick?: () => void;
  isStudent?: boolean;
};

function Navbar({
  onLoginClick,
  onRegisterClick,
  isStudent = false,
}: NavbarProps) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-[#E5DED3] bg-[#FFFEFA] px-8">

      {isStudent ? (
        <>
          <h2 className="text-lg font-semibold text-[#543416]">
            Student Dashboard
          </h2>
          <span className="text-sm text-[#718044]">
            Welcome to Abroguide
          </span>
        </>
      ) : (
        <>
          <a href="/" className="text-2xl font-bold text-[#543416]">
            Abroguide<span className="text-[#718044]">.</span>
          </a>

          <nav className="hidden gap-6 text-sm text-[#493A2D] md:flex">
            <a href="/">Home</a>
            <a href="/#destinations">Destinations</a>
            <a href="/#how-it-works">How It Works</a>
            <a href="/#about">About</a>
          </nav>

          <div className="flex gap-3">
            <button onClick={onLoginClick} className="text-[#543416]">
              Sign In
            </button>
            <button
              onClick={onRegisterClick}
              className="rounded-lg bg-[#543416] px-4 py-2 text-white"
            >
              Get Started
            </button>
          </div>
        </>
      )}

    </header>
  );
}

export default Navbar;
