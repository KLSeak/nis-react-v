import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: "/", label: "HOME" },
    { to: "/about", label: "ABOUT" },
    { to: "/event", label: "EVENT" },
    { to: "/program", label: "PROGRAM" },
  ];

  return (
    <header className="bg-[#1e3a5f] shadow-[0_2px_8px_rgba(0,0,0,0.2)] relative">
      <div className="flex justify-between items-center flex-wrap">
        {/* Logo */}
        <div className="flex items-center gap-3 mx-[60px] my-4 flex-1 max-[767px]:mx-5">
          <img
            src="/images/logo.png"
            alt="NIS Logo"
            className="w-12 h-12 rounded-full border-2 border-white/20 object-cover"
          />
          <Link to="/" className="no-underline">
            <p className="text-white text-[15px] font-bold tracking-[0.05em] cursor-pointer">
              NEWTOWN INTERNATIONAL SCHOOL
            </p>
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="text-white text-2xl hidden max-[767px]:block mx-5 my-4 p-2 rounded-md hover:bg-white/10 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Nav links */}
        <nav
          className={`
            mx-[60px] my-4
            max-[767px]:mx-0 max-[767px]:my-0 max-[767px]:w-full max-[767px]:text-center
            max-[767px]:bg-[#1e3a5f]
            ${menuOpen ? "max-[767px]:block" : "max-[767px]:hidden"}
          `}
        >
          <ul className="flex gap-2 list-none max-[767px]:flex-col max-[767px]:gap-0">
            {links.map(({ to, label }) => {
              const isActive = location.pathname === to;
              return (
                <li key={to} className="max-[767px]:border-b max-[767px]:border-white/10">
                  <Link
                    to={to}
                    onClick={() => setMenuOpen(false)}
                    className={`
                      block px-4 py-2 text-[13px] font-medium tracking-[0.06em] rounded-md no-underline transition-all
                      max-[767px]:py-[14px] max-[767px]:px-6 max-[767px]:text-sm
                      ${isActive
                        ? "bg-blue-600 text-white"
                        : "text-[#94a3b8] hover:bg-white/10 hover:text-white"
                      }
                    `}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
