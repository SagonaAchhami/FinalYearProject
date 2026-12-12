
import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "⌂" },
    { name: "My Profile", path: "/profile", icon: "♙" },
    { name: "Explore Universities", path: "/universities", icon: "⌕" },
    { name: "Recommendations", path: "/recommendations", icon: "✧" },
    { name: "Saved Universities", path: "/saved-universities", icon: "♡" },
    { name: "AI Counsellor", path: "/counsellor", icon: "✦" },
    { name: "Settings", path: "/settings", icon: "⚙" },
  ];

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-[#00105B] px-5 py-7 text-white">
      <div className="mb-10 px-3">
        <h1 className="text-2xl font-bold tracking-wide">
          Abroguide<span className="text-[#C9B5E0]">.</span>
        </h1>
        <p className="mt-1 text-xs text-[#C9B5E0]">
          Student Portal
        </p>
      </div>

      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-[#C9B5E0]">
        Menu
      </p>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-[#C9B5E0] text-[#00105B]"
                  : "text-white hover:bg-white/10"
              }`
            }
          >
            <span className="w-5 text-lg">{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 border-t border-white/20 pt-5">
        <button
          onClick={() => navigate("/")}
          className="w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-white transition hover:bg-white/10"
        >
          <span className="mr-3">↪</span>
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
