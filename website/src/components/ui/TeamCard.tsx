import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import type { TeamMember } from '../../data/company';

export function Avatar({ member, size = 'md' }: { member: TeamMember; size?: 'md' | 'lg' }) {
  const s = size === 'lg' ? 'h-40 w-40' : 'h-full w-full';
  return (
    <img
      src={member.photo}
      alt={`${member.name}, ${member.role}`}
      loading="lazy"
      className={`${s} object-cover object-top`}
    />
  );
}

export default function TeamCard({ member, compact = false }: { member: TeamMember; compact?: boolean }) {
  return (
    <Link to={`/team/${member.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="aspect-[4/5] w-full overflow-hidden bg-mist">
        <div className="h-full w-full transition duration-500 group-hover:scale-[1.03]">
          <Avatar member={member} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold">{member.name}</h3>
        <p className="text-sm font-semibold text-accent-700">{member.role}</p>
        {!compact && <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">{member.bio}</p>}
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900">
          View profile
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
