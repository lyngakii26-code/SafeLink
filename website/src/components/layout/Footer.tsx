import { Link } from 'react-router';
import { Mail, MapPin } from 'lucide-react';
import { company, navLinks, projects } from '../../data/company';
import Logo from '../ui/Logo';

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
            We design practical digital solutions for everyday problems in education, communities and local services
            across Kenya.
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-accent-400" aria-hidden /> {company.location}
            </p>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="h-4 w-4 text-accent-400" aria-hidden /> {company.email}
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold text-white">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold text-white">Projects</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link to={`/work/${p.slug}`} className="hover:text-white">
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/work/fixmyhood/prototype" className="hover:text-white">
                FixMyHood prototype
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SafeLink Technologies. All rights reserved.</p>
          <p>Designed and built in Nairobi.</p>
        </div>
      </div>
    </footer>
  );
}
