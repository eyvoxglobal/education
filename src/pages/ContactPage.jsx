import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

export default function ContactPage({ navigate }) {
  const { siteContent, submitInquiry, subscribeNewsletter } = useCMS();
  const { contactPage, contactInfo, navigation } = siteContent;

  const [form, setForm] = useState({
    inquiryType: 'General Inquiry',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitInquiry(form);
      setForm({
        inquiryType: 'General Inquiry',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        message: ''
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    await subscribeNewsletter(newsletterEmail.trim());
    setNewsletterEmail('');
  };

  return (
    <div className="page-transition pt-24 pb-16">
      {/* 1. Hero */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-6">
        <div className="relative rounded-[22px] overflow-hidden min-h-[340px] sm:min-h-[400px] flex flex-col justify-end p-6 sm:p-12 bg-[#1A1A1A]">
          <img
            src={contactPage.heroImage}
            alt="Contact Conwest"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/25" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF8200] text-white text-xs font-medium mb-5">
                {contactPage.badge}
              </span>
              <h1 className="text-3xl sm:text-5xl font-medium text-white leading-[1.1]">
                {contactPage.heroHeadline}
              </h1>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Two-Column Card Layout (#F0F2F1) */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Head Office */}
          <div className="lg:col-span-5 bg-[#F0F2F1] rounded-[22px] p-8 sm:p-10 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-widest text-[#6B6E6D]">
                {contactInfo.officeLabel}
              </p>
              <div>
                <h2 className="text-2xl font-medium text-[#1A1A1A]">{contactInfo.companyName}</h2>
                <p className="text-base text-[#6B6E6D] mt-2">
                  {contactInfo.addressLine1} - {contactInfo.addressLine2}
                  <br />
                  {contactInfo.cityPostal}
                </p>
              </div>
              <div className="space-y-1">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="block text-base font-medium text-[#1A1A1A] hover:text-[#FF8200]"
                >
                  {contactInfo.email}
                </a>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="block text-base font-medium text-[#1A1A1A] hover:text-[#FF8200]"
                >
                  {contactInfo.phone}
                </a>
              </div>
              <a
                href={contactInfo.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#FF8200] transition-colors"
              >
                View Map
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-8 border-t border-black/10">
              <p className="text-xs uppercase tracking-widest text-[#6B6E6D] mb-4">Follow Conwest</p>
              <div className="flex flex-wrap gap-3">
                {navigation.socialLinks.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white text-sm font-medium text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors"
                  >
                    {soc.label}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: General Inquiries Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-[#F0F2F1] rounded-[22px] p-8 sm:p-10 space-y-5"
          >
            <div>
              <p className="text-xs uppercase tracking-widest text-[#6B6E6D]">
                {contactPage.formHeading}
              </p>
              <h2 className="text-3xl font-medium text-[#1A1A1A] mt-1">
                {contactPage.formSubheading}
              </h2>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#6B6E6D] mb-1.5">Inquiry Type *</label>
              <select
                required
                value={form.inquiryType}
                onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white text-sm text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              >
                <option>General Inquiry</option>
                <option>Sales & Leasing</option>
                <option>Land Acquisitions</option>
                <option>Media & Press</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#6B6E6D] mb-1.5">First Name *</label>
                <input
                  required
                  type="text"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6B6E6D] mb-1.5">Last Name *</label>
                <input
                  required
                  type="text"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#6B6E6D] mb-1.5">Email Address *</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6B6E6D] mb-1.5">Phone Number *</label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#6B6E6D] mb-1.5">Company</label>
              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#6B6E6D] mb-1.5">
                How can we help? *
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="px-8 py-3.5 rounded-full bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#FF8200] transition-colors disabled:opacity-50"
            >
              {submitting ? 'Sending...' : 'Submit'}
            </button>
          </form>
        </div>
      </section>

      {/* 3. Dark Newsletter Block */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-10">
        <div className="bg-[#1A1A1A] text-white rounded-[22px] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#FF8200] mb-2">
              {contactPage.newsletterEyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium">{contactPage.newsletterHeading}</h2>
          </div>

          <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <input
              required
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Email Address"
              className="px-5 py-3.5 rounded-full bg-white/10 border border-white/15 text-sm text-white placeholder-white/50 sm:w-80 focus:outline-none focus:border-white"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full bg-white text-[#1A1A1A] text-sm font-medium hover:bg-[#FF8200] hover:text-white transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
