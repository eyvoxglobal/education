import React, { useEffect, useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import ScrollRevealText from '../components/ScrollRevealText';
import ProjectCard, { getBadgeClasses } from '../components/ProjectCard';
import RevealOnScroll from '../components/RevealOnScroll';

export default function HomePage({ navigate, onOpenProject }) {
  const { siteContent, projects, gallery } = useCMS();
  const { home } = siteContent;
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroProgress = Math.min(1, scrollY / 420);
  const heroPadding = Math.round(heroProgress * 22);
  const heroRadius = Math.round(heroProgress * 26);

  const featuredProjects = projects.slice(0, 6);
  const featuredGallery = gallery.slice(0, 4);
  const spotlight =
    projects.find((p) => p.id === home.spotlightProjectId) ||
    projects[projects.length - 1] ||
    projects[0];

  return (
    <div className="page-transition">
      {/* 1. Full-Bleed Hero with Shrink-on-Scroll & Slow Ken Burns */}
      <section
        style={{ padding: `${heroPadding}px` }}
        className="transition-[padding] duration-150 ease-out"
      >
        <div
          style={{ borderRadius: `${heroRadius}px` }}
          className="relative min-h-[92vh] w-full overflow-hidden bg-[#1A1A1A] flex flex-col justify-end transition-[border-radius] duration-150"
        >
          <img
            src={home.heroImage}
            alt="Conwest Industrial Development"
            className="absolute inset-0 w-full h-full object-cover animate-hero-kenburns"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/35" />

          <div className="relative z-10 max-w-[1380px] w-full mx-auto px-6 sm:px-10 pb-12 sm:pb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h1 className="text-white text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.03] tracking-tight">
              {(home.heroLines || []).map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate(home.heroPrimaryBtn.path)}
                className="px-7 py-3.5 rounded-full bg-[#1A1A1A] text-white text-sm font-medium border border-white/15 hover:bg-[#FF8200] hover:border-[#FF8200] hover:-translate-y-0.5 transition-all"
              >
                {home.heroPrimaryBtn.label}
              </button>
              <button
                type="button"
                onClick={() => navigate(home.heroSecondaryBtn.path)}
                className="px-7 py-3.5 rounded-full bg-white text-[#1A1A1A] text-sm font-medium hover:bg-[#F0F2F1] hover:-translate-y-0.5 transition-all"
              >
                {home.heroSecondaryBtn.label}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pinned Statement + Parallax Staggered 3-Card Gallery */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-24 pb-16">
        <div className="max-w-4xl mb-14">
          <ScrollRevealText
            text={home.pinnedStatement}
            className="text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {(home.staggeredGallery || []).map((card, idx) => (
            <RevealOnScroll
              key={card.id || idx}
              variant="image"
              delay={idx * 120}
              className={idx === 1 ? 'md:mt-10' : idx === 2 ? 'md:mt-20' : ''}
            >
              <div className="rounded-[18px] overflow-hidden bg-[#F0F2F1] group shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="px-4 py-3 text-xs font-medium text-[#6B6E6D]">{card.caption}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* 3. 40-Year Statement */}
      <section className="max-w-[1100px] mx-auto px-5 sm:px-10 py-20 sm:py-28">
        <ScrollRevealText
          text={home.fortyYearStatement}
          className="text-2xl sm:text-4xl lg:text-[42px] font-medium leading-[1.22] tracking-tight"
        />
      </section>

      {/* 4. Industry-Leading Team (#D4DDD9 Sage-Grey Band) */}
      <section className="px-4 sm:px-8">
        <RevealOnScroll variant="reveal">
          <div className="max-w-[1380px] mx-auto bg-[#D4DDD9] rounded-[22px] p-6 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <RevealOnScroll variant="image" className="lg:col-span-6">
              <div className="rounded-[16px] overflow-hidden aspect-[4/3] shadow-sm">
                <img
                  src={home.teamSection.image}
                  alt={home.teamSection.eyebrow}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </RevealOnScroll>
            <RevealOnScroll variant="heading" delay={120} className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-[#1A1A1A]/70">
                {home.teamSection.eyebrow}
              </p>
              <p className="text-xl sm:text-2xl lg:text-3xl font-medium leading-[1.3] text-[#1A1A1A]">
                {home.teamSection.body}
              </p>
              <button
                type="button"
                onClick={() => navigate(home.teamSection.ctaPath || '/about')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#FF8200] hover:-translate-y-0.5 transition-all"
              >
                {home.teamSection.ctaLabel || 'About Us'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </RevealOnScroll>
          </div>
        </RevealOnScroll>
      </section>

      {/* 5. Project Portfolio (#F0F2F1 Light Grey Band, 6-Card Grid) */}
      <section className="bg-[#F0F2F1] mt-20 py-20 sm:py-24 px-5 sm:px-10">
        <div className="max-w-[1380px] mx-auto">
          <RevealOnScroll
            variant="heading"
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
          >
            <div>
              <p className="text-xs uppercase tracking-widest text-[#6B6E6D] mb-2">
                Selected Developments
              </p>
              <h2 className="text-3xl sm:text-5xl font-medium text-[#1A1A1A]">
                {home.portfolioHeading}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1A1A1A] hover:text-[#FF8200] transition-colors"
            >
              {home.portfolioCtaLabel}
              <ArrowRight className="w-4 h-4" />
            </button>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, idx) => (
              <RevealOnScroll key={project.id} variant="box" delay={(idx % 3) * 90}>
                <ProjectCard project={project} onOpen={onOpenProject} />
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll variant="reveal" delay={120} className="mt-12 text-center">
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="px-8 py-3.5 rounded-full bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#FF8200] hover:-translate-y-0.5 transition-all"
            >
              {home.portfolioCtaLabel}
            </button>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. NEW Gallery Section directly after Project Portfolio (Admin-managed) */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-24 pb-8">
        <RevealOnScroll
          variant="heading"
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-[#FF8200] font-medium mb-2">
              {home.gallerySection?.eyebrow || 'Visual Archive'}
            </p>
            <h2 className="text-3xl sm:text-5xl font-medium text-[#1A1A1A]">
              {home.gallerySection?.heading || 'Gallery'}
            </h2>
            <p className="text-sm sm:text-base text-[#6B6E6D] mt-3">
              {home.gallerySection?.subheading}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/gallery')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#FF8200] hover:-translate-y-0.5 transition-all self-start md:self-auto"
          >
            {home.gallerySection?.ctaLabel || 'Explore Full Gallery'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {featuredGallery.map((item, idx) => (
            <RevealOnScroll
              key={item.id}
              variant="image"
              delay={idx * 95}
              className={idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5'}
            >
              <div
                onClick={() => navigate('/gallery')}
                className="group cursor-pointer relative rounded-[20px] overflow-hidden aspect-[16/11] bg-[#1A1A1A] shadow-[0_8px_28px_rgba(0,0,0,0.06)]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="inline-flex items-center gap-1 text-xs text-white/75 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#FF8200]" />
                    {item.location}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-medium group-hover:text-[#FF8200] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll variant="reveal" delay={140} className="mt-12 text-center">
          <button
            type="button"
            onClick={() => navigate('/gallery')}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#FF8200] hover:-translate-y-0.5 transition-all"
          >
            View Full Gallery
            <ArrowRight className="w-4 h-4" />
          </button>
        </RevealOnScroll>
      </section>

      {/* 7. Featured Project Spotlight */}
      {spotlight && (
        <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-20">
          <RevealOnScroll variant="image">
            <div
              onClick={() => onOpenProject(spotlight)}
              className="group cursor-pointer relative rounded-[22px] overflow-hidden min-h-[420px] sm:min-h-[500px] flex flex-col justify-between p-6 sm:p-10 bg-[#1A1A1A]"
            >
              <img
                src={spotlight.image}
                alt={spotlight.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25" />

              <div className="relative z-10 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/95 text-[#1A1A1A]">
                  {spotlight.type}
                </span>
                {(spotlight.statuses || []).map((st, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getBadgeClasses(st)}`}
                  >
                    {st}
                  </span>
                ))}
              </div>

              <div className="relative z-10 flex items-end justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/75 mb-1">
                    Featured Project Spotlight
                  </p>
                  <h3 className="text-3xl sm:text-5xl font-medium text-white">{spotlight.name}</h3>
                  <p className="text-sm sm:text-base text-white/80 mt-1">{spotlight.location}</p>
                </div>
                <span className="w-12 h-12 rounded-full bg-white text-[#1A1A1A] group-hover:bg-[#FF8200] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </span>
              </div>
            </div>
          </RevealOnScroll>
        </section>
      )}

      {/* 8. Let's Work Together Card */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-20">
        <RevealOnScroll variant="box">
          <div className="bg-white border border-black/[0.08] rounded-[22px] p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-medium text-[#FF8200]">{home.workTogether.eyebrow}</p>
              <h2 className="text-2xl sm:text-4xl font-medium leading-[1.2] text-[#1A1A1A]">
                {home.workTogether.body}
              </h2>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate(home.workTogether.primaryBtn.path)}
                  className="px-7 py-3.5 rounded-full bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#FF8200] hover:-translate-y-0.5 transition-all"
                >
                  {home.workTogether.primaryBtn.label}
                </button>
                <button
                  type="button"
                  onClick={() => navigate(home.workTogether.secondaryBtn.path)}
                  className="px-7 py-3.5 rounded-full bg-[#F0F2F1] text-[#1A1A1A] text-sm font-medium hover:bg-[#D4DDD9] hover:-translate-y-0.5 transition-all"
                >
                  {home.workTogether.secondaryBtn.label}
                </button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-[16px] overflow-hidden aspect-[16/10] bg-[#1A1A1A]">
                <img
                  src={home.workTogether.image}
                  alt="Work with Conwest"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
