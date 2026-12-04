import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Coffee, Menu, X } from 'lucide-react';
import { cafeInfo } from '../data/cafe.js';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-caramel-600' : 'text-coffee-700 hover:text-coffee-950'
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `block rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
      isActive
        ? 'bg-coffee-100 text-coffee-950'
        : 'text-coffee-700 hover:bg-cream-100 hover:text-coffee-950'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-coffee-100 bg-cream-50/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 text-coffee-950 transition-opacity hover:opacity-85"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coffee-900 text-cream-50 shadow-sm">
            <Coffee className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-serif text-lg font-bold tracking-tight sm:text-xl">
            {cafeInfo.name}
          </span>
        </Link>

        <nav aria-label="Nawigacja główna" className="hidden items-center gap-7 sm:flex">
          <NavLink to="/" end className={navLinkClass}>
            Start
          </NavLink>
          <NavLink to="/menu" className={navLinkClass}>
            Menu
          </NavLink>
          <Link
            to="/#glosowanie"
            className="text-sm font-medium text-coffee-700 transition-colors hover:text-coffee-950"
          >
            Głosuj
          </Link>
          <a
            href="#kontakt"
            className="text-sm font-medium text-coffee-700 transition-colors hover:text-coffee-950"
          >
            Kontakt
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
          aria-expanded={menuOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-coffee-200 bg-white text-coffee-800 transition-colors hover:bg-cream-100 sm:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Nawigacja mobilna"
          className="border-t border-coffee-100 bg-cream-50 px-4 pb-4 pt-2 sm:hidden"
        >
          <div className="flex flex-col gap-1">
            <NavLink to="/" end onClick={() => setMenuOpen(false)} className={mobileNavLinkClass}>
              Start
            </NavLink>
            <NavLink to="/menu" onClick={() => setMenuOpen(false)} className={mobileNavLinkClass}>
              Menu
            </NavLink>
            <Link
              to="/#glosowanie"
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-4 py-2.5 text-base font-medium text-coffee-700 transition-colors hover:bg-cream-100 hover:text-coffee-950"
            >
              Głosuj
            </Link>
            <a
              href="#kontakt"
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-4 py-2.5 text-base font-medium text-coffee-700 transition-colors hover:bg-cream-100 hover:text-coffee-950"
            >
              Kontakt
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
