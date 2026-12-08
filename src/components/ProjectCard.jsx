import React from 'react';
import { ArrowRight } from 'lucide-react';

export function getBadgeClasses(label) {
  const lower = (label || '').toLowerCase();
  if (lower.includes('now selling')) return 'bg-[#787860] text-white';
  if (lower.includes('now leasing')) return 'bg-[#FF8200] text-white';
  if (lower.includes('award')) return 'bg-[#D99B26] text-white';
  if (lower.includes('under construction')) return 'bg-[#1A1A1A] text-white';
  if (lower.includes('sold out') || lower.includes('fully leased')) return 'bg-[#222222]/85 text-white';
  return 'bg-white/90 text-[#1A1A1A]';
}

export default function ProjectCard({ project, onOpen }) {
  const badges = [
    project.type,
    ...(project.secondaryType ? [project.secondaryType] : []),
    ...(project.statuses || [])
  ];

  return (
    <article
      onClick={() => onOpen && onOpen(project)}
      className="group cursor-pointer bg-white rounded-[18px] overflow-hidden border border-black/[0.05] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.09)] transition-all duration-300 flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#D4DDD9]">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap gap-1.5">
          {badges.map((b, i) => (
            <span
              key={`${b}-${i}`}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium tracking-tight backdrop-blur-md ${getBadgeClasses(b)}`}
            >
              {b}
            </span>
          ))}
        </div>
      </div>

      <div className="p-5 flex items-end justify-between gap-4 flex-1">
        <div>
          <h3 className="text-xl font-medium text-[#1A1A1A] group-hover:text-[#FF8200] transition-colors">
            {project.name}
          </h3>
          <p className="text-sm text-[#6B6E6D] mt-0.5">{project.location}</p>
        </div>

        <span className="w-10 h-10 rounded-full bg-[#F0F2F1] group-hover:bg-[#1A1A1A] group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300">
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </article>
  );
}
