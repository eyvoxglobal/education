import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import ProjectCard from '../components/ProjectCard';
import RevealOnScroll from '../components/RevealOnScroll';

export default function ProjectsPage({ onOpenProject }) {
  const { siteContent, projects } = useCMS();
  const { projectsPage } = siteContent;

  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(9);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        (p.summary || '').toLowerCase().includes(q)
    );
  }, [projects, searchQuery]);

  const visibleProjects = filtered.slice(0, visibleCount);

  return (
    <div className="page-transition pt-24 pb-24">
      {/* 1. Animated Dusk Waterfront Architectural Hero */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-6">
        <RevealOnScroll variant="image">
          <div className="relative rounded-[22px] overflow-hidden min-h-[380px] sm:min-h-[460px] flex flex-col justify-end p-6 sm:p-12 bg-[#1A1A1A]">
            <img
              src={projectsPage.heroImage}
              alt="Conwest Projects"
              className="absolute inset-0 w-full h-full object-cover animate-hero-kenburns"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
            <div className="relative z-10 max-w-3xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF8200] text-white text-xs font-medium mb-5">
                {projectsPage.badge}
              </span>
              <h1 className="text-3xl sm:text-5xl font-medium text-white leading-[1.1]">
                {projectsPage.heroHeadline}
              </h1>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 2. Listings (Project Type & Status category filters removed as requested) */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-14">
        <RevealOnScroll variant="heading" className="flex items-baseline justify-between mb-10">
          <h2 className="text-2xl sm:text-4xl font-medium text-[#1A1A1A]">
            {projectsPage.listHeading}
          </h2>
          <span className="text-sm text-[#6B6E6D]">
            Showing {visibleProjects.length} of {filtered.length} projects
          </span>
        </RevealOnScroll>

        {visibleProjects.length === 0 ? (
          <div className="bg-[#F0F2F1] rounded-[18px] p-12 text-center">
            <p className="text-lg font-medium text-[#1A1A1A]">No projects match your search.</p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-4 px-5 py-2.5 rounded-full bg-[#1A1A1A] text-white text-sm font-medium"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project, idx) => (
              <RevealOnScroll key={project.id} variant="box" delay={(idx % 3) * 80}>
                <ProjectCard project={project} onOpen={onOpenProject} />
              </RevealOnScroll>
            ))}
          </div>
        )}

        {visibleCount < filtered.length && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 6)}
              className="px-8 py-3.5 rounded-full bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#FF8200] transition-colors"
            >
              Load more
            </button>
          </div>
        )}
      </section>

      {/* Floating Bottom Search Pill */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 w-[92vw] max-w-md">
        <div className="bg-white/90 backdrop-blur-xl border border-black/10 shadow-[0_12px_32px_rgba(0,0,0,0.14)] rounded-full p-1.5 pl-4 flex items-center gap-2">
          <Search className="w-4 h-4 text-[#6B6E6D] shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by name or city..."
            className="flex-1 bg-transparent text-sm text-[#1A1A1A] placeholder-[#6B6E6D] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Search"
            className="w-9 h-9 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center hover:bg-[#FF8200] transition-colors shrink-0"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
