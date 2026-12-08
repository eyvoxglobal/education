import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import Logo from './Logo';

export default function Header({ currentPath, navigate }) {
  const { siteContent } = useCMS();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = currentPath === '/' || currentPath === '';
  const showFloatingBar = !isHome || scrolled || menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 110);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNav = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      {/* Giant Full-Width Wordmark on Homepage Initial Load */}
      {isHome && !showFloatingBar && (
        <div className="fixed top-0 left-0 right-0 z-40 px-5 sm:px-8 pt-6 pointer-events-none transition-all duration-500">
          <div className="max-w-[1440px] mx-auto">
            <Logo variant="giant" color="#FFFFFF" />
          </div>
        </div>
      )}

      {/* Sticky Floating Frosted-Glass Header (no Admin button in menu) */}
      <header
        className={`fixed top-4 left-4 right-4 z-50 transition-all duration-500 ${
          showFloatingBar
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="max-w-[1380px] mx-auto bg-white/80 backdrop-blur-xl border border-black/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-[14px] px-5 sm:px-7 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center focus:outline-none hover:opacity-80 transition-opacity"
            aria-label="Home"
          >
            <Logo variant="compact" color="#1A1A1A" />
          </button>

          <nav className="flex items-center gap-6 md:gap-8">
            <div className="hidden md:flex items-center gap-7">
              {siteContent.navigation.headerLinks.map((item) => {
                const active = currentPath === item.path;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.path)}
                    className={`text-[14px] font-medium transition-colors ${
                      active ? 'text-[#FF8200]' : 'text-[#1A1A1A] hover:text-[#6B6E6D]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Conwest Two-Line Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="w-10 h-10 rounded-full bg-[#F0F2F1] hover:bg-[#1A1A1A] hover:text-white flex flex-col items-center justify-center gap-1.5 transition-colors group"
            >
              {menuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <>
                  <span className="w-4 h-[1.5px] bg-current rounded-full transition-transform" />
                  <span className="w-4 h-[1.5px] bg-current rounded-full transition-transform" />
                </>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Full-Screen Frosted-Glass Overlay Menu */}
      <div
        className={`fixed inset-0 z-40 bg-white/92 backdrop-blur-2xl transition-all duration-500 flex flex-col justify-between pt-28 pb-10 px-6 sm:px-12 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-[1380px] w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 flex-1 items-center">
          <div className="md:col-span-7 flex flex-col gap-2 sm:gap-3">
            {siteContent.navigation.overlayLinks.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.path)}
                style={{ transitionDelay: menuOpen ? `${idx * 40}ms` : '0ms' }}
                className={`text-left text-3xl sm:text-5xl font-medium tracking-tight transition-all duration-300 ${
                  currentPath === item.path
                    ? 'text-[#FF8200] translate-x-2'
                    : 'text-[#1A1A1A] hover:text-[#FF8200] hover:translate-x-2'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="md:col-span-5 flex flex-col justify-end gap-6 border-t md:border-t-0 md:border-l border-black/10 pt-6 md:pt-0 md:pl-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#6B6E6D] mb-2">
                {siteContent.contactInfo.officeLabel}
              </p>
              <p className="text-base font-medium text-[#1A1A1A]">
                {siteContent.contactInfo.addressLine1}, {siteContent.contactInfo.addressLine2}
              </p>
              <p className="text-base text-[#6B6E6D]">{siteContent.contactInfo.cityPostal}</p>
            </div>
            <div className="flex flex-col gap-1">
              <a
                href={`tel:${siteContent.contactInfo.phone}`}
                className="text-lg font-medium hover:text-[#FF8200] transition-colors"
              >
                {siteContent.contactInfo.phone}
              </a>
              <a
                href={`mailto:${siteContent.contactInfo.email}`}
                className="text-lg font-medium hover:text-[#FF8200] transition-colors"
              >
                {siteContent.contactInfo.email}
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-[1380px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-black/10">
          <div className="flex flex-wrap items-center gap-6">
            {siteContent.navigation.socialLinks.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#1A1A1A] hover:text-[#FF8200] transition-colors"
              >
                {soc.label}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
          <span className="text-xs text-[#6B6E6D]">{siteContent.contactInfo.copyright}</span>
        </div>
      </div>
    </>
  );
}
