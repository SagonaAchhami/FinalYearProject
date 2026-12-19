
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
      <section className="flex min-h-[430px] flex-col items-center justify-center px-5 py-16 text-center">
        <span className="rounded-full bg-[#F3E8D5] px-5 py-2 text-xs font-semibold tracking-widest text-[#718044]">
          YOUR FUTURE, YOUR JOURNEY
        </span>

        <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
          Find Your Dream
          <span className="text-[#718044]"> University.</span>
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-6 text-[#796B5D] sm:text-base">
          Your study abroad journey starts with Abroguide.
          Discover opportunities and take the first step towards your future.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={onRegisterClick}
            className="rounded-lg bg-[#543416] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#402710]"
          >
            Get Started →
          </button>

          <a
            href="#how-it-works"
            className="rounded-lg border border-[#543416] px-7 py-3 text-sm font-semibold text-[#543416] transition hover:bg-[#F3E8D5]"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Destinations */}
      <section className="bg-[#F8F3EA] px-5 py-14">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#718044]">
            Explore the world
          </p>

          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            Popular Study Destinations
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm text-[#796B5D]">
            Explore popular countries and discover opportunities for your education.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {destinations.map((country) => (
              <div
                key={country}
                className="rounded-xl border border-[#E5DED3] bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E8D5] text-xl text-[#718044]">
                  🎓
                </div>

                <h3 className="mt-4 font-bold text-[#543416]">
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
      <section id="how-it-works" className="px-5 py-16">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#718044]">
            Simple steps
          </p>

          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            How Abroguide Works
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm text-[#796B5D]">
            Start your study abroad journey with three simple steps.
          </p>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-[#E5DED3] bg-white p-7 text-center shadow-sm transition hover:shadow-md"
              >
                <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#F3E8D5] text-sm font-bold text-[#718044]">
                  {step.number}
                </span>

                <div className="my-4 text-3xl">{step.icon}</div>

                <h3 className="font-bold text-[#543416]">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#796B5D]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-[#F8F3EA] px-5 py-14">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#718044]">
            What we offer
          </p>

          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            Everything You Need
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm text-[#796B5D]">
            Helpful tools to make your international education journey easier.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center justify-center gap-3 rounded-xl border border-[#E5DED3] bg-white p-5 text-center text-sm font-semibold text-[#543416] shadow-sm"
              >
                <span className="text-lg text-[#718044]">✓</span>
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-5 py-16 text-center">
        <div className="mx-auto max-w-3xl rounded-2xl bg-[#543416] px-6 py-12 text-white sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Ready to Begin Your Journey?
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-white/75">
            Take the first step towards your dream university with Abroguide.
          </p>

          <button
            onClick={onRegisterClick}
            className="mt-7 rounded-lg bg-[#F3E8D5] px-8 py-3 text-sm font-semibold text-[#543416] transition hover:bg-white"
          >
            Get Started →
          </button>

          <p className="mt-5 text-sm text-white/80">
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
