import { Link, NavLink } from "react-router-dom";
import { Moon, Sun } from "lucide-react";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/skills", "Skills"],
  ["/projects", "Projects"],
  ["/certifications", "Certifications"],
  ["/contact", "Contact"]
];

function Navbar({ darkMode, setDarkMode }) {
  const linkClassName = ({ isActive }) =>
    isActive
      ? "font-semibold text-brand"
      : "text-slate-600 hover:text-brand dark:text-slate-300";

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold text-brand">
          Madhav.dev
        </Link>
        <div className="hidden gap-5 md:flex">
          {links.map(([path, label]) => (
            <NavLink
              key={path}
              to={path}
              className={linkClassName}
            >
              {label}
            </NavLink>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          className="rounded-full border border-slate-300 p-2 dark:border-slate-700"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
      <div className="border-t border-slate-200/70 px-4 py-2 dark:border-slate-800 md:hidden">
        <div className="mx-auto flex max-w-6xl gap-4 overflow-x-auto whitespace-nowrap text-sm">
          {links.map(([path, label]) => (
            <NavLink
              key={path}
              to={path}
              className={linkClassName}
            >
              {label}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
