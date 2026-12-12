
import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "⊞" },
    { name: "My Profile", path: "/profile", icon: "♙" },
    { name: "Recommendations", path: "/recommendations", icon: "▣" },
    { name: "Explore Universities", path: "/universities", icon: "⌕" },
    { name: "Saved Universities", path: "/saved-universities", icon: "♧" },
    { name: "AI Counsellor", path: "/counsellor", icon: "▤" },
  ];

  return (
    <aside className="flex min-h-screen w-44 shrink-0 flex-col bg-[#543416] px-3 py-5 text-[#FFFEFA] sm:w-52 sm:px-4">
      <div className="mb-10 flex items-center gap-2 px-1">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3E8D5] text-lg text-[#543416]">
          ◈
        </div>
        <h1 className="text-lg font-bold tracking-tight">
          Abroguide<span className="text-[#F3E8D5]">.</span>
        </h1>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-3 text-xs font-medium transition sm:text-sm ${
                isActive
                  ? "bg-[#F3E8D5] text-[#543416]"
                  : "text-[#F3E8D5] hover:bg-white/10"
              }`
            }
          >
            <span className="w-4 text-base">{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-2 border-t border-white/15 pt-5">
        

        <button
          onClick={() => navigate("/")}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-xs text-[#F3E8D5] transition hover:bg-white/10 sm:text-sm"
        >
          <span>⇥</span>
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
