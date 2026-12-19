
type HomeProps = {
  onLoginClick: () => void;
  onRegisterClick: () => void;
};

function Home({ onLoginClick, onRegisterClick }: HomeProps) {
  const destinations = ["Australia", "United Kingdom", "Canada"];

  const steps = [
    { number: "01", icon: "👤", title: "Create Your Profile", description: "Tell us about your academic background and goals." },
    { number: "02", icon: "🎓", title: "Discover Universities", description: "Find universities that match your preferences." },
    { number: "03", icon: "✈️", title: "Plan Your Journey", description: "Get guidance for your study-abroad journey." },
  ];

  const features = [
    "University Recommendations",
    "Explore Study Destinations",
    "AI Counselling",
    "Saved Universities",
  ];

  return (
    <div className="bg-[#FFFEFA] text-[#493A2D]">

      {/* Hero */}
      <section className="flex min-h-[480px] flex-col items-center justify-center px-6 py-20 text-center">
        <span className="rounded-full bg-[#F3E8D5] px-5 py-2 text-xs font-semibold tracking-widest text-[#718044]">
          YOUR FUTURE, YOUR JOURNEY
        </span>

        <h1 className="mt-7 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
          Find Your Dream
          <span className="text-[#718044]"> University.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-[#796B5D] sm:text-base">
          Your study abroad journey starts with Abroguide.
          Discover opportunities and take the first step towards your future.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <button
            onClick={onRegisterClick}
            className="rounded-lg bg-[#543416] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#402710]"
          >
            Get Started →
          </button>

          <a
            href="#how-it-works"
            className="rounded-lg border border-[#543416] px-8 py-3.5 text-sm font-semibold text-[#543416] transition hover:bg-[#F3E8D5]"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Destinations */}
      <section className="bg-[#F8F3EA] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#718044]">
            Explore the world
          </p>

          <h2 className="mt-3 text-2xl font-bold text-[#543416] sm:text-3xl">
            Popular Study Destinations
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#796B5D]">
            Explore popular countries and discover opportunities for your education.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((country) => (
              <div
                key={country}
                className="flex flex-col items-center rounded-2xl border border-[#E5DED3] bg-white px-6 py-9 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F3E8D5] text-2xl">
                  🎓
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#543416]">
                  {country}
                </h3>

                <p className="mt-2 text-sm text-[#796B5D]">
                  Explore study opportunities
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#718044]">
            Simple steps
          </p>

          <h2 className="mt-3 text-2xl font-bold text-[#543416] sm:text-3xl">
            How Abroguide Works
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#796B5D]">
            Start your study abroad journey with three simple steps.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col items-center rounded-2xl border border-[#E5DED3] bg-white px-6 py-9 text-center shadow-sm transition hover:shadow-md"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3E8D5] text-sm font-bold text-[#718044]">
                  {step.number}
                </span>

                <div className="my-5 text-3xl">{step.icon}</div>

                <h3 className="font-bold text-[#543416]">
                  {step.title}
                </h3>

                <p className="mt-3 max-w-xs text-sm leading-7 text-[#796B5D]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-[#F8F3EA] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#718044]">
            What we offer
          </p>

          <h2 className="mt-3 text-2xl font-bold text-[#543416] sm:text-3xl">
            Everything You Need
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#796B5D]">
            Helpful tools to make your international education journey easier.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex min-h-20 items-center justify-center gap-4 rounded-xl border border-[#E5DED3] bg-white p-6 text-center text-sm font-semibold text-[#543416] shadow-sm"
              >
                <span className="text-xl text-[#718044]">✓</span>
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl rounded-2xl bg-[#543416] px-6 py-14 text-center text-white sm:px-12 md:py-16">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Ready to Begin Your Journey?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">
            Take the first step towards your dream university with Abroguide.
          </p>

          <button
            onClick={onRegisterClick}
            className="mt-8 rounded-lg bg-[#F3E8D5] px-8 py-3.5 text-sm font-semibold text-[#543416] transition hover:bg-white"
          >
            Get Started →
          </button>

          <p className="mt-6 text-sm text-white/80">
            Already have an account?{" "}
            <button
              onClick={onLoginClick}
              className="font-semibold text-[#D8DDBB] hover:underline"
            >
              Login
            </button>
          </p>
        </div>
      </section>

    </div>
  );
}

export default Home;
