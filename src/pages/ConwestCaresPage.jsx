import React from 'react';
import { useCMS } from '../context/CMSContext';
import ScrollRevealText from '../components/ScrollRevealText';

export default function ConwestCaresPage() {
  const { siteContent } = useCMS();
  const { conwestCares } = siteContent;

  return (
    <div className="page-transition pt-24 pb-16">
      {/* 1. Hero */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-6">
        <div className="relative rounded-[22px] overflow-hidden min-h-[380px] sm:min-h-[460px] flex flex-col justify-end p-6 sm:p-12 bg-[#1A1A1A]">
          <img
            src={conwestCares.heroImage}
            alt="Conwest Cares"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
          <div className="relative z-10 max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF8200] text-white text-xs font-medium mb-5">
              {conwestCares.badge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-medium text-white leading-[1.1]">
              {conwestCares.heroHeadline}
            </h1>
          </div>
        </div>
      </section>

      {/* 2. Community Commitment Split */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <div className="rounded-[20px] overflow-hidden aspect-[4/3] bg-[#F0F2F1]">
            <img
              src={conwestCares.commitmentImage}
              alt="Community Commitment"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-6 space-y-6">
          <ScrollRevealText
            text={conwestCares.commitmentHeadline}
            className="text-3xl sm:text-5xl font-medium leading-[1.12] tracking-tight"
          />
          <p className="text-base sm:text-lg text-[#6B6E6D] leading-relaxed">
            {conwestCares.commitmentBody}
          </p>
        </div>
      </section>

      {/* 3. Three Colour-Blocked Initiatives */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 py-10">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-widest text-[#6B6E6D] mb-2">
            {conwestCares.initiativesEyebrow}
          </p>
          <h2 className="text-3xl sm:text-5xl font-medium text-[#1A1A1A]">
            {conwestCares.initiativesHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(conwestCares.initiatives || []).map((item) => {
            const bg =
              item.theme === 'olive'
                ? 'bg-[#787860]'
                : item.theme === 'orange'
                ? 'bg-[#FF8200]'
                : 'bg-[#1A1A1A]';
            return (
              <div
                key={item.id}
                className={`${bg} text-white rounded-[22px] p-6 sm:p-7 flex flex-col justify-between gap-6`}
              >
                <div className="space-y-4">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/20 text-xs font-semibold">
                    {item.number}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-medium">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-white/90">{item.description}</p>
                </div>
                <div className="rounded-[14px] overflow-hidden aspect-[4/3] bg-black/20">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Impact Snapshot (#D4DDD9 Sage-Grey Card) */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-14">
        <div className="bg-[#D4DDD9] rounded-[22px] p-8 sm:p-14 space-y-10">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#1A1A1A]/70 mb-2">
              {conwestCares.impactEyebrow}
            </p>
            <h2 className="text-3xl sm:text-5xl font-medium text-[#1A1A1A]">
              {conwestCares.impactHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(conwestCares.impactStats || []).map((st) => (
              <div key={st.id} className="bg-[#F7F7F6] rounded-[18px] p-8">
                <p className="text-4xl sm:text-5xl font-semibold text-[#1A1A1A] tracking-tight">
                  {st.value}
                </p>
                <p className="text-sm sm:text-base text-[#6B6E6D] mt-2">{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
