import type { ReactNode } from 'react';
import { Link } from 'react-router';

type Variant = 'primary' | 'secondary' | 'ghost' | 'light' | 'outline-light';

const styles: Record<Variant, string> = {
  primary: 'bg-accent-600 text-white hover:bg-accent-800 shadow-[0_8px_24px_-8px_rgb(47_107_255/0.6)]',
  secondary: 'bg-navy-900 text-white hover:bg-accent-700',
  ghost: 'border border-slate-300 bg-white text-navy-900 hover:border-accent-700 hover:bg-accent-100 hover:text-accent-900',
  light: 'bg-white text-navy-900 hover:bg-accent-100',
  'outline-light': 'border border-white/40 text-white hover:border-white hover:bg-white/15',
};

interface Props {
  to?: string;
  href?: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  download?: boolean;
}

export default function Button({ to, href, variant = 'primary', children, className = '', download }: Props) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-200 ${styles[variant]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} download={download}>
      {children}
    </a>
  );
}
