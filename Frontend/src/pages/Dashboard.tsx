
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import SavedUniversities from "../components/SavedUniversities";

function Dashboard() {
  const navigate = useNavigate();

  const quickActions = [
    {
      title: "Explore Universities",
      description: "Discover universities around the world.",
      icon: "🎓",
      path: "/universities",
    },
    {
      title: "Recommendations",
      description: "Find universities that match your profile.",
      icon: "✧",
      path: "/recommendations",
    },
    {
      title: "AI Counsellor",
      description: "Get guidance for your study journey.",
      icon: "✦",
      path: "/counsellor",
    },
    {
      title: "Saved Universities",
      description: "View the universities you have saved.",
      icon: "♡",
      path: "/saved-universities",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#FCF9EC]">
      <Sidebar />

      <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-[#6061B6]">
              STUDENT PORTAL
            </p>
            <h1 className="text-3xl font-bold text-[#00105B]">
              Welcome to Abroguide!
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Your journey to studying abroad starts here.
            </p>
          </div>

          <button
            onClick={() => navigate("/profile")}
            className="rounded-xl bg-[#00105B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#6061B6]"
          >
            View My Profile
          </button>
        </div>

        <section className="mb-8 rounded-2xl bg-[#00105B] p-7 text-white shadow-sm sm:p-9">
          <p className="mb-3 text-sm font-medium text-[#C9B5E0]">
            YOUR FUTURE, YOUR JOURNEY
          </p>
          <h2 className="max-w-xl text-2xl font-bold sm:text-3xl">
            Plan Your Study Abroad Journey
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/80">
            Explore universities, discover study destinations and find
            opportunities that match your academic goals.
          </p>
          <button
            onClick={() => navigate("/profile")}
            className="mt-6 rounded-lg bg-[#CCD5AE] px-5 py-3 text-sm font-bold text-[#00105B] transition hover:bg-[#e0e7c9]"
          >
            Complete Your Profile
          </button>
        </section>

        <section className="mb-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#C9B5E0]/50 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#00105B]">
              Student Profile
            </h2>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <p><strong>Name:</strong> Student Name</p>
              <p><strong>Email:</strong> student@example.com</p>
              <p><strong>Study Interest:</strong> Not added yet</p>
            </div>
            <button
              onClick={() => navigate("/profile")}
              className="mt-5 text-sm font-bold text-[#6061B6] hover:underline"
            >
              Update Profile →
            </button>
          </div>

          <div className="rounded-2xl border border-[#CCD5AE] bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#00105B]">
              Profile Completion
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Complete your academic information and study preferences to
              receive relevant university recommendations.
            </p>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[25%] rounded-full bg-[#CCD5AE]" />
            </div>
            <p className="mt-2 text-xs text-slate-500">
              25% completed — sample progress
            </p>
          </div>
        </section>

        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-[#00105B]">
              Quick Actions
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Everything you need for your study abroad journey.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {quickActions.map((action) => (
              <button
                key={action.title}
                onClick={() => navigate(action.path)}
                className="rounded-2xl border border-[#C9B5E0]/50 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C9B5E0]/40 text-2xl text-[#00105B]">
                  {action.icon}
                </span>
                <h3 className="mt-4 font-bold text-[#00105B]">
                  {action.title}
                </h3>
                <p className="mt-2 text-sm leading-5 text-slate-500">
                  {action.description}
                </p>
                <span className="mt-4 inline-block text-sm font-bold text-[#6061B6]">
                  Explore →
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-[#00105B]">
            Popular Study Destinations
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Explore popular countries for higher education.
          </p>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {["Australia", "United Kingdom", "Canada"].map((country) => (
              <div
                key={country}
                className="rounded-2xl border border-[#C9B5E0]/50 bg-white p-6 shadow-sm"
              >
                <h3 className="font-bold text-[#00105B]">{country}</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Discover universities and study opportunities.
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <SavedUniversities />
        </section>

        <p className="border-t border-[#C9B5E0]/40 pt-5 text-center text-xs text-slate-500">
          © 2026 Abroguide. Your study abroad journey starts here.
        </p>
      </main>
    </div>
  );
}

export default Dashboard;
