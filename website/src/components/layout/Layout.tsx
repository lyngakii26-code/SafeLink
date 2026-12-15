import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Navbar from './Navbar';
import Footer from './Footer';

const titles: Record<string, string> = {
  '/': 'SafeLink Technologies | Practical digital solutions for everyday problems',
  '/work': 'Our Work | SafeLink Technologies',
  '/work/fixmyhood': 'FixMyHood Case Study | SafeLink Technologies',
  '/work/fixmyhood/prototype': 'FixMyHood Interactive Prototype | SafeLink Technologies',
  '/about': 'About | SafeLink Technologies',
  '/team': 'Team | SafeLink Technologies',
  '/contact': 'Contact | SafeLink Technologies',
};

function useRouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = titles[pathname] ?? 'SafeLink Technologies';
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
}

export default function Layout() {
  useRouteEffects();
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-navy-900 focus:shadow-lift"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
