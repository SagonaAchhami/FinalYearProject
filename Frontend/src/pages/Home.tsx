
type HomeProps = {
  onLoginClick: () => void;
  onRegisterClick: () => void;
};

function Home({ onLoginClick, onRegisterClick }: HomeProps) {
  const destinations = [
    {
      name: "Australia",
      description: "Explore world-class education and opportunities.",
      image:
        "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800",
    },
    {
      name: "United Kingdom",
      description: "Discover prestigious universities and programmes.",
      image:
        "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800",
    },
    {
      name: "Canada",
      description: "Find exciting academic and career opportunities.",
      image:
        "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800",
    },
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
            Your dream university
            <span> is closer than you think.</span>
          </h1>

          <p>
            Discover universities, explore study destinations
            and find opportunities that match your academic
            goals with Abroguide.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-button"
              onClick={onRegisterClick}
            >
              Start Your Journey →
            </button>

            <a href="#how-it-works" className="secondary-button">
              Learn More
            </a>
          </div>

          <div className="hero-trust">
            <span>✓ Personalised university discovery</span>
            <span>✓ AI-powered study guidance</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-card">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1000"
              alt="University students celebrating graduation"
            />
            <div className="hero-image-caption">
              <span>Explore your possibilities</span>
              <strong>Your future starts here.</strong>
            </div>
          </div>

          <div className="hero-floating-card">
            <span>✈</span>
            <div>
              <strong>Dream. Discover. Achieve.</strong>
              <p>Your study abroad journey</p>
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="destinations-section" id="destinations">
        <div className="section-heading">
          <span className="section-label">EXPLORE THE WORLD</span>
          <h2>Popular Study Destinations</h2>
          <p>
            Explore popular countries and discover where
            your education could take you.
          </p>
        </div>

        <div className="destination-grid">
          {destinations.map((destination) => (
            <article
              className="destination-card"
              key={destination.name}
            >
              <img
                src={destination.image}
                alt={destination.name}
              />

              <div className="destination-info">
                <h3>{destination.name}</h3>
                <p>{destination.description}</p>
                <a href="#home">Explore destination →</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span className="section-label">SIMPLE AND STUDENT FRIENDLY</span>
          <h2>How Abroguide Works</h2>
          <p>
            Your study abroad journey, made easier in three steps.
          </p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span className="step-number">01</span>
            <div className="step-icon">👤</div>
            <h3>Create Your Profile</h3>
            <p>
              Tell us about your academic background,
              interests and study preferences.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">02</span>
            <div className="step-icon">🎓</div>
            <h3>Discover Universities</h3>
            <p>
              Explore university options that match
              your profile and preferences.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">03</span>
            <div className="step-icon">✈️</div>
            <h3>Plan Your Journey</h3>
            <p>
              Use AI-powered guidance to understand
              your options and plan your next steps.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">
        <div className="features-content">
          <span className="section-label">WHY ABROGUIDE?</span>
          <h2>Everything you need to explore your future.</h2>
          <p>
            From discovering universities to getting
            personalised study guidance, Abroguide brings
            your study abroad planning together.
          </p>

          <div className="feature-list">
            <div>
              <span>✓</span>
              <p>Personalised university recommendations</p>
            </div>
            <div>
              <span>✓</span>
              <p>University and destination exploration</p>
            </div>
            <div>
              <span>✓</span>
              <p>AI-powered counselling assistance</p>
            </div>
            <div>
              <span>✓</span>
              <p>Save and compare university options</p>
            </div>
          </div>

          <button
            className="primary-button"
            onClick={onRegisterClick}
          >
            Get Started →
          </button>
        </div>

        <div className="features-visual">
          <div className="feature-illustration">
            <span>🎓</span>
            <h3>Your dreams deserve a plan.</h3>
            <p>Discover opportunities beyond borders.</p>
          </div>
        </div>
      </section>

      {/* ABOUT / CTA */}
      <section className="home-cta" id="about">
        <span className="section-label">YOUR JOURNEY STARTS TODAY</span>
        <h2>Ready to explore your study abroad opportunities?</h2>
        <p>
          Take the first step towards discovering your
          future university with Abroguide.
        </p>

        <button
          className="cta-button"
          onClick={onRegisterClick}
        >
          Create Your Account →
        </button>

        <p className="cta-login">
          Already have an account?{" "}
          <button onClick={onLoginClick}>Sign in</button>
        </p>
      </section>
    </>
  );
}

export default Home;
