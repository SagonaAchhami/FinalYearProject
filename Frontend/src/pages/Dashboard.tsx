
import { useNavigate } from "react-router-dom";
import SavedUniversities from "../components/SavedUniversities";

function Dashboard() {
  const navigate = useNavigate();

  const quickActions = [
    {
      title: "Explore Universities",
      description: "Discover universities worldwide.",
      icon: "🎓",
      path: "/universities",
    },
    {
      title: "Recommendations",
      description: "Find universities matching your profile.",
      icon: "✧",
      path: "/recommendations",
    },
    {
      title: "AI Counsellor",
      description: "Get guidance for your journey.",
      icon: "✦",
      path: "/counsellor",
    },
    {
      title: "Saved Universities",
      description: "View your favourite universities.",
      icon: "♡",
      path: "/saved-universities",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">

      {/* Welcome */}
      <section className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <p className="text-xs font-semibold tracking-widest text-[#718044]">
            STUDENT PORTAL
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#543416] sm:text-3xl">
            Welcome to Abroguide!
          </h1>

          <p className="mt-2 text-sm text-[#796B5D]">
            Your study abroad journey starts here.
          </p>
        </div>

        <button
          onClick={() => navigate("/profile")}
          className="rounded-lg bg-[#543416] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#718044]"
        >
          My Profile →
        </button>
      </section>

      {/* Welcome Banner */}
      <section className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#543416] px-7 py-8 text-white sm:px-9">
        <div className="max-w-2xl">
          <h2 className="text-xl font-bold sm:text-2xl">
            Plan Your Study Abroad Journey
          </h2>

          <p className="mt-3 text-sm leading-7 text-white/75">
            Complete your profile to discover suitable universities and study opportunities.
          </p>
        </div>

        <button
          onClick={() => navigate("/profile")}
          className="shrink-0 rounded-lg bg-[#F3E8D5] px-5 py-3 text-sm font-semibold text-[#543416] transition hover:bg-white"
        >
          Complete Profile
        </button>
      </section>

      {/* Profile Summary */}
      <section className="grid gap-6 md:grid-cols-2">

        <div className="rounded-2xl border border-[#E5DED3] bg-white p-6">
          <h2 className="text-lg font-bold text-[#543416]">
            Student Profile
          </h2>

          <div className="mt-5 space-y-3 text-sm text-[#493A2D]">
            <p><strong>Name:</strong> Student Name</p>
            <p><strong>Email:</strong> student@example.com</p>
            <p><strong>Study Interest:</strong> Not added yet</p>
          </div>

          <button
            onClick={() => navigate("/profile")}
            className="mt-6 text-sm font-semibold text-[#718044] hover:underline"
          >
            Update Profile →
          </button>
        </div>

        <div className="rounded-2xl border border-[#E5DED3] bg-white p-6">
          <h2 className="text-lg font-bold text-[#543416]">
            Profile Completion
          </h2>

          <p className="mt-3 text-sm text-[#796B5D]">
            Your profile is 25% complete.
          </p>

          <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#F3E8D5]">
            <div className="h-full w-1/4 rounded-full bg-[#718044]" />
          </div>

          <button
            onClick={() => navigate("/profile")}
            className="mt-5 text-sm font-semibold text-[#718044] hover:underline"
          >
            Complete your profile →
          </button>
        </div>

      </section>

      {/* Quick Actions */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-[#543416]">
            Quick Actions
          </h2>
          <p className="mt-1 text-sm text-[#796B5D]">
            Everything you need for your study abroad journey.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => (
            <button
              key={action.title}
              onClick={() => navigate(action.path)}
              className="flex min-h-44 flex-col items-start rounded-2xl border border-[#E5DED3] bg-white p-6 text-left transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3E8D5] text-2xl">
                {action.icon}
              </span>

              <h3 className="mt-5 text-sm font-bold text-[#543416]">
                {action.title}
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#796B5D]">
                {action.description}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Popular Destinations */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-[#543416]">
            Popular Study Destinations
          </h2>

          <p className="mt-1 text-sm text-[#796B5D]">
            Explore countries for your international education.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {["Australia", "United Kingdom", "Canada"].map((country) => (
            <div
              key={country}
              className="rounded-2xl border border-[#E5DED3] bg-white p-6 transition hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F3E8D5] text-xl">
                🎓
              </div>

              <h3 className="mt-4 font-bold text-[#543416]">
                {country}
              </h3>

              <p className="mt-2 text-sm text-[#796B5D]">
                Discover study opportunities.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Saved Universities */}
      <section className="space-y-5">
        <h2 className="text-xl font-bold text-[#543416]">
          Saved Universities
        </h2>

        <SavedUniversities />
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E5DED3] py-6 text-center text-xs text-[#796B5D]">
        © 2026 Abroguide. Your study abroad journey starts here.
      </footer>

    </div>
  );
}

export default Dashboard;
