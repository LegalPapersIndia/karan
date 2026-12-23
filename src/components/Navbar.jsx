import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, waLink } from "../config/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `border-b-2 py-1 font-medium transition ${
      isActive ? "border-blush text-white" : "border-transparent text-white/70 hover:text-white"
    }`;

  const links = NAV_LINKS.map(({ label, path }) => (
    <NavLink key={path} to={path} end className={linkClass} onClick={() => setOpen(false)}>
      {label}
    </NavLink>
  ));

  return (
   <header className="sticky top-0 z-50 border-b border-blush/20 bg-wine-dark shadow-lg shadow-black/20">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Link to="/">
          <img src="/vidme-logo.png" alt="VIDME Media" className="h-10 md:h-12" />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links}
          <a href={waLink()} target="_blank" rel="noreferrer"
             className="rounded-full bg-blush px-5 py-2.5 font-bold text-wine transition hover:bg-white">
            Get started
          </a>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}
                aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col items-start gap-4 border-t border-white/10 px-5 py-6 md:hidden">
          {links}
        </div>
      )}
    </header>
  );
}