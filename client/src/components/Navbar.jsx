// ============================================================
// Navbar.jsx — Top navigation with role switcher & dark mode
// ============================================================
import { Moon, Sun, ChevronDown } from "lucide-react";
import { useFinance } from "../context/FinanceContext";

const ROLES = ["viewer", "admin"];

export default function Navbar({ activePage, setActivePage }) {
  const { role, darkMode, dispatch } = useFinance();

  const navLinks = ["Dashboard", "Transactions", "Insights"];

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 gap-4">

        {/* Brand */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
            <span className="text-white text-xs font-black">F</span>
          </div>
          <span className="font-bold text-slate-800 dark:text-white text-base tracking-tight hidden sm:block">
            FinFlow
          </span>
        </div>

        {/* Nav links — desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((page) => (
            <button
              key={page}
              onClick={() => setActivePage(page)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activePage === page
                  ? "bg-violet-50 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              {page}
            </button>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2 ml-auto">

          {/* Role switcher */}
          <div className="relative">
            <select
              value={role}
              onChange={(e) => dispatch({ type: "SET_ROLE", payload: e.target.value })}
              className="appearance-none bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium rounded-xl pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-violet-400 cursor-pointer"
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>

          {/* Dark mode toggle */}
          <button
            onClick={() => dispatch({ type: "TOGGLE_DARK_MODE" })}
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
            title="Toggle dark mode"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile nav tabs */}
      <div className="md:hidden flex border-t border-slate-100 dark:border-slate-800">
        {navLinks.map((page) => (
          <button
            key={page}
            onClick={() => setActivePage(page)}
            className={`flex-1 py-2.5 text-xs font-medium transition-colors ${
              activePage === page
                ? "text-violet-600 dark:text-violet-400 border-b-2 border-violet-600 dark:border-violet-400"
                : "text-slate-400"
            }`}
          >
            {page}
          </button>
        ))}
      </div>
    </header>
  );
}