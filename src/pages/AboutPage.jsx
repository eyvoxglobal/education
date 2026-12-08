import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import ScrollRevealText from '../components/ScrollRevealText';
import FloatingSubNav from '../components/FloatingSubNav';

export default function AboutPage() {
  const { siteContent, awards } = useCMS();
  const { about } = siteContent;
  const [activeSlide, setActiveSlide] = useState(0);
  const [openValueId, setOpenValueId] = useState(about.values?.[0]?.id || null);
  const [activeSection, setActiveSection] = useState('story');

  const subNavItems = [
    { id: 'story', label: 'Story' },
    { id: 'recognition', label: 'Recognition' },
    { id: 'team', label: 'Team' },
    { id: 'values', label: 'Values' }
  ];

  const slides = about.storySlides || [];
  const currentSlide = slides[activeSlide] || slides[0];

  return (
    <div className="page-transition pt-24">
      {/* 1. Hero */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-8 pb-16">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF8200] text-white text-xs font-medium mb-6">
          {about.badge}
        </span>
        <div className="max-w-5xl mb-12">
          <ScrollRevealText
            text={about.heroHeadline}
            className="text-3xl sm:text-5xl lg:text-[54px] font-medium leading-[1.1] tracking-tight"
          />
        </div>
        <div className="rounded-[20px] overflow-hidden aspect-[16/8] bg-[#F0F2F1]">
          <img src={about.heroImage} alt="About Conwest" className="w-full h-full object-cover" />
        </div>
      </section>

      {/* 2. Brand Story (#CFD8D5 Sage-Grey Band with Interactive 01 / 02 Narrative) */}
      <section id="story" className="px-4 sm:px-8 scroll-mt-24">
        <div className="max-w-[1380px] mx-auto bg-[#CFD8D5] rounded-[22px] p-6 sm:p-12 lg:p-16">
          <div className="flex flex-wrap gap-2 mb-10">
            {slides.map((s, idx) => (
              <button
                key={s.id || idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeSlide === idx
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-white/60 text-[#1A1A1A] hover:bg-white'
                }`}
              >
                {s.number} {s.label}
              </button>
            ))}
          </div>

          {currentSlide && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block px-3.5 py-1 rounded-full bg-white/80 text-xs font-medium text-[#1A1A1A]">
                  {currentSlide.period}
                </span>
                <h2 className="text-3xl sm:text-5xl font-medium text-[#1A1A1A] leading-[1.1]">
                  {currentSlide.heading}
                </h2>
                <p className="text-base sm:text-lg text-[#1A1A1A]/80 leading-relaxed">
                  {currentSlide.body}
                </p>
              </div>
              <div className="lg:col-span-6">
                <div className="rounded-[18px] overflow-hidden aspect-[4/3] shadow-md">
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.heading}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Recognition Marquee */}
      <section id="recognition" className="py-24 overflow-hidden scroll-mt-24">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-10 mb-10">
          <p className="text-xs uppercase tracking-widest text-[#6B6E6D] mb-2">
            {about.recognitionEyebrow}
          </p>
          <h2 className="text-3xl sm:text-5xl font-medium text-[#1A1A1A]">
            {about.recognitionHeading}
          </h2>
        </div>

        <div className="relative w-full overflow-hidden py-4">
          <div className="animate-conwest-marquee gap-5">
            {[...awards, ...awards].map((aw, idx) => (
              <div
                key={`${aw.id}-${idx}`}
                className="w-[320px] sm:w-[370px] shrink-0 bg-[#F0F2F1] rounded-[18px] p-6 border border-black/[0.05] flex flex-col justify-between min-h-[190px]"
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#1A1A1A] text-white text-xs font-medium">
                    {aw.year}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#D99B26]/15 text-[#9C6C0F] text-xs font-medium">
                    {aw.project}
                  </span>
                </div>
                <div className="mt-6">
                  <h3 className="text-lg font-medium text-[#1A1A1A]">{aw.org}</h3>
                  <p className="text-sm text-[#6B6E6D] mt-1">{aw.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Team Bento Collage */}
      <section id="team" className="max-w-[1380px] mx-auto px-5 sm:px-10 py-16 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-4">
            <h2 className="text-3xl sm:text-5xl font-medium text-[#1A1A1A]">{about.teamHeading}</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-lg sm:text-2xl text-[#6B6E6D] leading-relaxed">{about.teamBody}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
          {(about.teamGallery || []).map((img, i) => (
            <div
              key={i}
              className={`rounded-[18px] overflow-hidden bg-[#F0F2F1] ${
                i === 0
                  ? 'sm:col-span-7 aspect-[16/10]'
                  : i === 1
                  ? 'sm:col-span-5 aspect-[4/3]'
                  : i === 2
                  ? 'sm:col-span-5 aspect-[4/3]'
                  : 'sm:col-span-7 aspect-[16/10]'
              }`}
            >
              <img src={img} alt={`Conwest Team ${i + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* 5. The Values We Work By (4 Expandable Accordions) + Banner */}
      <section id="values" className="max-w-[1380px] mx-auto px-5 sm:px-10 py-20 scroll-mt-24">
        <h2 className="text-3xl sm:text-5xl font-medium text-[#1A1A1A] mb-10">
          {about.valuesHeading}
        </h2>

        <div className="divide-y divide-black/10 border-t border-b border-black/10">
          {(about.values || []).map((val) => {
            const isOpen = openValueId === val.id;
            return (
              <div key={val.id} className="py-6">
                <button
                  type="button"
                  onClick={() => setOpenValueId(isOpen ? null : val.id)}
                  className="w-full flex items-center justify-between gap-4 text-left group"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span className="text-sm font-medium text-[#FF8200]">{val.number}</span>
                    <span className="text-2xl sm:text-3xl font-medium text-[#1A1A1A] group-hover:text-[#FF8200] transition-colors">
                      {val.title}
                    </span>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-[#F0F2F1] group-hover:bg-[#1A1A1A] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-4 sm:pl-14 max-w-3xl text-base text-[#6B6E6D] leading-relaxed">
                    {val.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Values in Practice Banner */}
        <div className="mt-14 relative rounded-[22px] overflow-hidden min-h-[340px] flex items-end p-8 sm:p-12 bg-[#1A1A1A]">
          <img
            src={about.valuesBannerImage}
            alt={about.valuesBannerTitle}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <h3 className="relative z-10 text-3xl sm:text-5xl font-medium text-white">
            {about.valuesBannerTitle}
          </h3>
        </div>
      </section>

      <FloatingSubNav items={subNavItems} activeId={activeSection} onSelect={setActiveSection} />
    </div>
  );
}
