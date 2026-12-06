
type HomeProps = {
  onLoginClick: () => void;
  onRegisterClick: () => void;
};

function Home({ onLoginClick, onRegisterClick }: HomeProps) {
  const destinations = [
    "Australia",
    "United Kingdom",
    "Canada",
  ];

  const steps = [
    {
      number: "01",
      icon: "👤",
      title: "Create Your Profile",
    },
    {
      number: "02",
      icon: "🎓",
      title: "Discover Universities",
    },
    {
      number: "03",
      icon: "✈️",
      title: "Plan Your Journey",
    },
  ];

  const features = [
    "University Recommendations",
    "Explore Study Destinations",
    "AI Counselling",
    "Saved Universities",
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="home-hero" id="home">
        <div className="hero-content">
          <span className="hero-label">
            YOUR FUTURE, YOUR JOURNEY
          </span>

          <h1>
            Find Your Dream
            <span> University.</span>
          </h1>

          <p>
            Your study abroad journey starts with Abroguide.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-button"
              onClick={onRegisterClick}
            >
              Get Started →
            </button>

            <a href="#how-it-works" className="secondary-button">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="destinations-section" id="destinations">
        <div className="section-heading">
          <span className="section-label">
            EXPLORE THE WORLD
          </span>

          <h2>Study Destinations</h2>
        </div>

        <div className="destination-grid">
          {destinations.map((destination) => (
            <article
              className="destination-card"
              key={destination}
            >
              <div className="destination-info">
                <h3>{destination}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span className="section-label">
            YOUR JOURNEY
          </span>

          <h2>How Abroguide Works</h2>
        </div>

        <div className="steps-grid">
          {steps.map((step) => (
            <div className="step-card" key={step.number}>
              <span className="step-number">
                {step.number}
              </span>

              <div className="step-icon">
                {step.icon}
              </div>

              <h3>{step.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">
        <div className="features-content">
          <span className="section-label">
            WHAT WE OFFER
          </span>

          <h2>Explore Abroguide</h2>

          <div className="feature-list">
            {features.map((feature) => (
              <div key={feature}>
                <span>✓</span>
                <p>{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="home-cta" id="about">
        <span className="section-label">
          START YOUR JOURNEY
        </span>

        <h2>Your Future Starts Here.</h2>

        <button
          className="cta-button"
          onClick={onRegisterClick}
        >
          Create Your Account →
        </button>

        <p className="cta-login">
          Already have an account?{" "}
          <button onClick={onLoginClick}>
            Sign in
          </button>
        </p>
      </section>
    </>
  );
}

export default Home;
