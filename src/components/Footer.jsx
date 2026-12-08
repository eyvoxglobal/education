import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import Logo from './Logo';

export default function Footer({ navigate }) {
  const { siteContent } = useCMS();
  const { contactInfo, navigation } = siteContent;

  return (
    <footer className="bg-[#222222] text-white pt-16 pb-10 px-5 sm:px-10 mt-16">
      <div className="max-w-[1380px] mx-auto">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14">
          <div className="md:col-span-5 space-y-1.5">
            <p className="text-xs uppercase tracking-widest text-white/50 mb-3">
              {contactInfo.officeLabel}
            </p>
            <p className="text-base text-white/90">{contactInfo.addressLine1}</p>
            <p className="text-base text-white/90">{contactInfo.addressLine2}</p>
            <p className="text-base text-white/90">{contactInfo.cityPostal}</p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2.5">
            {navigation.overlayLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => navigate(link.path)}
                className="text-left text-sm text-white/80 hover:text-[#FF8200] transition-colors w-fit"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5 md:items-end">
            {navigation.socialLinks.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-white/80 hover:text-[#FF8200] transition-colors"
              >
                {soc.label}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/12 pt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex flex-col gap-1 text-sm text-white/80">
            <a href={`tel:${contactInfo.phone}`} className="hover:text-white transition-colors w-fit">
              {contactInfo.phone}
            </a>
            <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors w-fit">
              {contactInfo.email}
            </a>
          </div>

          <div className="md:col-span-4 flex justify-start md:justify-center">
            <button type="button" onClick={() => navigate('/')} aria-label="Conwest Home">
              <Logo variant="compact" color="#FFFFFF" className="h-6 md:h-7" />
            </button>
          </div>

          <div className="md:col-span-4 flex flex-col md:items-end gap-1 text-xs text-white/55">
            <span>{contactInfo.termsLabel}</span>
            <div className="flex items-center gap-2.5">
              <span>{contactInfo.copyright}</span>
              <span className="text-white/25">·</span>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="text-[11px] lowercase tracking-wide text-white/35 hover:text-white/80 transition-colors"
              >
                admin
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
