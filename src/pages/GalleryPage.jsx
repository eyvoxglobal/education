import React, { useState } from 'react';
import { MapPin, Maximize2, X } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import RevealOnScroll from '../components/RevealOnScroll';

export default function GalleryPage() {
  const { siteContent, gallery } = useCMS();
  const { galleryPage } = siteContent;
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <div className="page-transition pt-24 pb-24">
      {/* 1. Animated Hero */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-6">
        <RevealOnScroll variant="image">
          <div className="relative rounded-[22px] overflow-hidden min-h-[380px] sm:min-h-[460px] flex flex-col justify-end p-6 sm:p-12 bg-[#1A1A1A]">
            <img
              src={galleryPage.heroImage}
              alt="Conwest Gallery"
              className="absolute inset-0 w-full h-full object-cover animate-hero-kenburns"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
            <div className="relative z-10 max-w-3xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF8200] text-white text-xs font-medium mb-5">
                {galleryPage.badge}
              </span>
              <h1 className="text-3xl sm:text-5xl font-medium text-white leading-[1.1]">
                {galleryPage.heroHeadline}
              </h1>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 2. Architectural Bento Gallery Grid */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-16">
        <RevealOnScroll variant="heading" className="mb-12">
          <p className="text-xs uppercase tracking-widest text-[#6B6E6D] mb-2">Visual Archive</p>
          <h2 className="text-3xl sm:text-5xl font-medium text-[#1A1A1A]">
            {galleryPage.sectionHeading}
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {gallery.map((item, idx) => {
            const isWide = item.span === 'wide' || idx % 3 === 0;
            return (
              <RevealOnScroll
                key={item.id}
                variant="box"
                delay={(idx % 3) * 90}
                className={isWide ? 'md:col-span-7' : 'md:col-span-5'}
              >
                <div
                  onClick={() => setLightboxItem(item)}
                  className="group cursor-pointer relative rounded-[20px] overflow-hidden bg-[#1A1A1A] aspect-[16/11] shadow-[0_6px_24px_rgba(0,0,0,0.06)]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />

                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#1A1A1A] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="inline-flex items-center gap-1 text-xs text-white/75 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-[#FF8200]" />
                      {item.location}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-medium">{item.title}</h3>
                    {item.caption && (
                      <p className="text-xs sm:text-sm text-white/80 mt-1 line-clamp-2">
                        {item.caption}
                      </p>
                    )}
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-[#1A1A1A] text-white rounded-[22px] max-w-5xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-h-[72vh] overflow-hidden bg-black">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full max-h-[72vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close Lightbox"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#1A1A1A] hover:bg-[#FF8200] hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#FF8200]">
                  {lightboxItem.location}
                </p>
                <h3 className="text-2xl font-medium mt-1">{lightboxItem.title}</h3>
                {lightboxItem.caption && (
                  <p className="text-sm text-white/75 mt-1">{lightboxItem.caption}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="px-6 py-2.5 rounded-full bg-white/15 hover:bg-white hover:text-[#1A1A1A] text-sm font-medium transition-colors self-start sm:self-center"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
