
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
    <div className="mx-auto w-full max-w-7xl space-y-6">

      {/* Welcome */}
      <section className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#718044]">
            STUDENT PORTAL
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#543416]">
            Welcome to Abroguide!
          </h1>
          <p className="mt-1 text-sm text-[#493A2D]/60">
            Your study abroad journey starts here.
          </p>
        </div>

        <button
          onClick={() => navigate("/profile")}
          className="rounded-lg bg-[#543416] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#718044]"
        >
          My Profile →
        </button>
      </section>

      {/* Welcome Banner */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#543416] px-6 py-5 text-white">
        <div>
          <h2 className="text-xl font-bold">
            Plan Your Study Abroad Journey
          </h2>
          <p className="mt-1 text-sm text-white/75">
            Complete your profile to discover suitable universities.
          </p>
        </div>

        <button
          onClick={() => navigate("/profile")}
          className="rounded-lg bg-[#F3E8D5] px-4 py-2.5 text-sm font-semibold text-[#543416] hover:bg-white"
        >
          Complete Profile
        </button>
      </section>

      {/* Profile Summary */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#E5DED3] bg-white p-5">
          <h2 className="font-bold text-[#543416]">Student Profile</h2>

          <div className="mt-3 space-y-2 text-sm text-[#493A2D]">
            <p><strong>Name:</strong> Student Name</p>
            <p><strong>Email:</strong> student@example.com</p>
            <p><strong>Study Interest:</strong> Not added yet</p>
          </div>

          <button
            onClick={() => navigate("/profile")}
            className="mt-3 text-sm font-semibold text-[#718044] hover:underline"
          >
            Update Profile →
          </button>
        </div>

        <div className="rounded-xl border border-[#E5DED3] bg-white p-5">
          <h2 className="font-bold text-[#543416]">Profile Completion</h2>
          <p className="mt-2 text-sm text-[#493A2D]/60">
            Your profile is 25% complete.
          </p>

          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#F3E8D5]">
            <div className="h-full w-1/4 rounded-full bg-[#718044]" />
          </div>

          <button
            onClick={() => navigate("/profile")}
            className="mt-3 text-sm font-semibold text-[#718044] hover:underline"
          >
            Complete your profile →
          </button>
        </div>
      </section>

      {/* Quick Actions */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-[#543416]">
          Quick Actions
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => (
            <button
              key={action.title}
              onClick={() => navigate(action.path)}
              className="rounded-xl border border-[#E5DED3] bg-white p-4 text-left transition hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3E8D5] text-xl">
                {action.icon}
              </span>

              <h3 className="mt-3 text-sm font-bold text-[#543416]">
                {action.title}
              </h3>

              <p className="mt-1 text-xs leading-5 text-[#493A2D]/60">
                {action.description}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Popular Destinations */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-[#543416]">
          Popular Study Destinations
        </h2>

        <div className="grid gap-3 sm:grid-cols-3">
          {["Australia", "United Kingdom", "Canada"].map((country) => (
            <div
              key={country}
              className="rounded-xl border border-[#E5DED3] bg-white p-4"
            >
              <h3 className="text-sm font-bold text-[#543416]">
                {country}
              </h3>
              <p className="mt-1 text-xs text-[#493A2D]/60">
                Discover study opportunities.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Saved Universities */}
      <section>
        <SavedUniversities />
      </section>

      <footer className="border-t border-[#E5DED3] py-3 text-center text-xs text-[#493A2D]/60">
        © 2026 Abroguide. Your study abroad journey starts here.
      </footer>

    </div>
  );
}

export default Dashboard;
