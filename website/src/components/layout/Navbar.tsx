import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { FileText, Menu, X } from 'lucide-react';
import { navLinks } from '../../data/company';
import Logo from '../ui/Logo';

const PRESENTATION_VIEWER = '/work/fixmyhood#presentation';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-accent-700 text-white shadow-sm'
        : 'text-slate-700 hover:bg-accent-100 hover:text-accent-800'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-lg transition-shadow ${
        scrolled ? 'border-slate-200 shadow-card' : 'border-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between lg:h-[72px]" aria-label="Main">
        <Link to="/" aria-label="SafeLink Technologies home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end className={linkClass}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            to={PRESENTATION_VIEWER}
            className="inline-flex items-center gap-1.5 rounded-full border border-accent-700 px-4 py-2.5 text-sm font-semibold text-accent-800 transition hover:bg-accent-700 hover:text-white"
          >
            <FileText className="h-4 w-4" aria-hidden />
            Presentation
          </Link>
          <Link
            to="/contact"
            className="hidden items-center rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-700 xl:inline-flex"
          >
            Start a project
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy-900 hover:bg-accent-100 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white lg:hidden">
          <ul className="container-page flex flex-col gap-1 py-4">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-base font-medium ${
                      isActive ? 'bg-accent-700 text-white' : 'text-navy-900 hover:bg-accent-100 hover:text-accent-800'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link
                to={PRESENTATION_VIEWER}
                className="flex items-center gap-2 rounded-xl px-4 py-3 text-base font-medium text-navy-900 hover:bg-accent-100 hover:text-accent-800"
              >
                <FileText className="h-5 w-5 text-accent-700" aria-hidden />
                Presentation
              </Link>
            </li>
            <li className="pt-2">
              <Link
                to="/contact"
                className="block rounded-xl bg-navy-900 px-4 py-3 text-center font-semibold text-white"
              >
                Start a project
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
