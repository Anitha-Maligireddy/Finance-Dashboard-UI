// ============================================================
// Navbar.jsx — Premium navigation (UI-enhanced version)
// Logic unchanged. Only visual improvements applied.
// ============================================================
import { Moon, Sun, ChevronDown, Shield, Eye } from "lucide-react";
import { useFinance } from "../context/FinanceContext";

const ROLES = ["viewer", "admin"];
const NAV_LINKS = ["Dashboard", "Transactions", "Insights"];

export default function Navbar({ activePage, setActivePage }) {
  const { role, darkMode, dispatch } = useFinance();

  return (
    <header className="
      sticky top-0 z-40
      bg-white/80 dark:bg-slate-900/80
      backdrop-blur-md
      border-b border-slate-200/70 dark:border-slate-700/70
    ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-6">

          {/* ── Brand ──────────────────────────────────────── */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            {/* Logo mark */}
            <div className="
              relative w-9 h-9 rounded-xl overflow-hidden flex-shrink-0
              bg-gradient-to-br from-violet-600 to-indigo-600
              shadow-md shadow-violet-200 dark:shadow-violet-900/40
              flex items-center justify-center
            ">
              <span className="text-white text-sm font-black tracking-tighter select-none">F</span>
              {/* Shine overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-slate-800 dark:text-white tracking-tight">
                Fin<span className="text-violet-600">Flow</span>
              </span>
            </div>
          </div>

          {/* ── Desktop nav links ───────────────────────────── */}
          <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {NAV_LINKS.map((page) => {
              const isActive = activePage === page;
              return (
                <button
                  key={page}
                  onClick={() => setActivePage(page)}
                  className={`
                    relative px-4 py-2 rounded-xl text-sm font-semibold
                    transition-all duration-200
                    ${isActive
                      ? "text-violet-600 dark:text-violet-400"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }
                  `}
                >
                  {/* Active background pill */}
                  {isActive && (
                    <span className="
                      absolute inset-0 rounded-xl
                      bg-violet-50 dark:bg-violet-900/30
                      border border-violet-100 dark:border-violet-800/50
                    " />
                  )}
                  <span className="relative">{page}</span>
                </button>
              );
            })}
          </nav>

          {/* ── Right controls ──────────────────────────────── */}
          <div className="flex items-center gap-2 flex-shrink-0">

            {/* Role switcher — styled as a pill badge */}
            <div className="relative flex items-center">
              {/* Icon indicator */}
              <div className={`
                absolute left-2.5 z-10 pointer-events-none
                ${role === "admin"
                  ? "text-violet-500 dark:text-violet-400"
                  : "text-slate-400"}
              `}>
                {role === "admin"
                  ? <Shield className="w-3.5 h-3.5" />
                  : <Eye className="w-3.5 h-3.5" />
                }
              </div>

              <select
                value={role}
                onChange={(e) => dispatch({ type: "SET_ROLE", payload: e.target.value })}
                className={`
                  appearance-none pl-8 pr-7 py-2 rounded-xl text-sm font-semibold
                  border transition-all duration-200 cursor-pointer
                  focus:outline-none focus:ring-2 focus:ring-violet-400/60
                  ${role === "admin"
                    ? "bg-violet-50 dark:bg-violet-900/30 border-violet-200 dark:border-violet-800/60 text-violet-700 dark:text-violet-300"
                    : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  }
                `}
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r.charAt(0).toUpperCase() + r.slice(1)}
                  </option>
                ))}
              </select>

              <ChevronDown className="absolute right-2 pointer-events-none w-3.5 h-3.5 text-slate-400" />
            </div>

            {/* Dark mode toggle */}
            <button
              onClick={() => dispatch({ type: "TOGGLE_DARK_MODE" })}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="
                relative w-9 h-9 rounded-xl flex items-center justify-center
                bg-slate-100 dark:bg-slate-800
                border border-slate-200 dark:border-slate-700
                text-slate-500 dark:text-slate-400
                hover:text-violet-600 dark:hover:text-violet-400
                hover:bg-violet-50 dark:hover:bg-violet-900/30
                hover:border-violet-200 dark:hover:border-violet-800/60
                transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-violet-400/60
                overflow-hidden
              "
            >
              <span className={`absolute transition-all duration-300 ${darkMode ? "opacity-100 rotate-0" : "opacity-0 rotate-90"}`}>
                <Sun className="w-4 h-4" />
              </span>
              <span className={`absolute transition-all duration-300 ${darkMode ? "opacity-0 -rotate-90" : "opacity-100 rotate-0"}`}>
                <Moon className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile bottom tab bar ─────────────────────────── */}
      <div className="md:hidden flex border-t border-slate-100 dark:border-slate-800">
        {NAV_LINKS.map((page) => {
          const isActive = activePage === page;
          return (
            <button
              key={page}
              onClick={() => setActivePage(page)}
              className={`
                flex-1 py-3 text-xs font-semibold transition-all duration-200
                ${isActive
                  ? "text-violet-600 dark:text-violet-400"
                  : "text-slate-400 dark:text-slate-500"
                }
              `}
            >
              {page}
              {/* Active underline */}
              <div className={`
                mx-auto mt-1 h-0.5 rounded-full bg-violet-600 dark:bg-violet-400
                transition-all duration-300
                ${isActive ? "w-4 opacity-100" : "w-0 opacity-0"}
              `} />
            </button>
          );
        })}
      </div>
    </header>
  );
}