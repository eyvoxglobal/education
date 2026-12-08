import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, CloudUpload, Loader2 } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { uploadToCloudinary } from '../config/cloudinary';
import FloatingSubNav from '../components/FloatingSubNav';

export default function CustomerCarePage({ navigate }) {
  const { siteContent, projects, submitServiceRequest, showToast } = useCMS();
  const { customerCare } = siteContent;

  const [activeSection, setActiveSection] = useState('homeowner-care');
  const [uploadingSlot, setUploadingSlot] = useState(null);
  const [attachments, setAttachments] = useState([null, null, null, null, null]);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address1: '',
    address2: '',
    city: '',
    province: 'BC',
    postalCode: '',
    project: projects[0]?.name || 'Fortitude',
    message: ''
  });

  const subNavItems = [
    { id: 'homeowner-care', label: 'Homeowner Care' },
    { id: 'tenant-services', label: 'Tenant Services' }
  ];

  const handleAttachment = async (idx, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingSlot(idx);
    try {
      const res = await uploadToCloudinary(file, {
        folder: 'conwest-cms/customer-care',
        allowPdf: true
      });
      setAttachments((prev) => prev.map((item, i) => (i === idx ? res : item)));
      showToast(`Attachment ${idx + 1} uploaded`);
    } catch (err) {
      showToast(err.message || 'Upload failed', 'error');
    } finally {
      setUploadingSlot(null);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitServiceRequest({
      ...form,
      attachments: attachments.filter(Boolean).map((a) => ({ name: a.name, url: a.url }))
    });
    setForm({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address1: '',
      address2: '',
      city: '',
      province: 'BC',
      postalCode: '',
      project: projects[0]?.name || 'Fortitude',
      message: ''
    });
    setAttachments([null, null, null, null, null]);
  };

  return (
    <div className="page-transition pt-24 pb-20">
      {/* 1. Hero */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-6">
        <div className="relative rounded-[22px] overflow-hidden min-h-[340px] sm:min-h-[400px] flex flex-col justify-end p-6 sm:p-12 bg-[#1A1A1A]">
          <img
            src={customerCare.heroImage}
            alt="Customer Care"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
          <div className="relative z-10 max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF8200] text-white text-xs font-medium mb-5">
              {customerCare.badge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-medium text-white leading-[1.1]">
              {customerCare.heroHeadline}
            </h1>
          </div>
        </div>
      </section>

      {/* 2. Homeowner Service Requests (#F0F2F1 Card) */}
      <section id="homeowner-care" className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-14 scroll-mt-24">
        <form onSubmit={handleSubmit} className="bg-[#F0F2F1] rounded-[22px] p-6 sm:p-12 space-y-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-medium text-[#1A1A1A]">
              {customerCare.homeownerHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#6B6E6D] mt-2">{customerCare.homeownerBody}</p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-[#6B6E6D]">
              Contact Info
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                required
                placeholder="First Name *"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                className="px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
              <input
                required
                placeholder="Last Name *"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                className="px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
              <input
                required
                type="email"
                placeholder="Email Address *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
            </div>
          </div>

          {/* Address */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-[#6B6E6D]">Address</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                required
                placeholder="Address Line 1 *"
                value={form.address1}
                onChange={(e) => setForm({ ...form, address1: e.target.value })}
                className="px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
              <input
                placeholder="Address Line 2 (Unit / Suite)"
                value={form.address2}
                onChange={(e) => setForm({ ...form, address2: e.target.value })}
                className="px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                required
                placeholder="City *"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
              <input
                required
                placeholder="Province *"
                value={form.province}
                onChange={(e) => setForm({ ...form, province: e.target.value })}
                className="px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
              <input
                required
                placeholder="Postal Code *"
                value={form.postalCode}
                onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                className="px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
              />
            </div>
          </div>

          {/* Request Info */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-[#6B6E6D]">
              Request Info
            </h3>
            <select
              required
              value={form.project}
              onChange={(e) => setForm({ ...form, project: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} ({p.location})
                </option>
              ))}
            </select>
            <textarea
              required
              rows={4}
              placeholder="How can we help? *"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
            />
          </div>

          {/* 5 Dashed Attachment Boxes */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-[#6B6E6D]">
              Attachments (Image or PDF, Up to 5 MB each)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {attachments.map((att, idx) => (
                <label
                  key={idx}
                  className="cursor-pointer rounded-2xl border-2 border-dashed border-black/20 hover:border-[#FF8200] bg-white/70 p-4 flex flex-col items-center justify-center text-center min-h-[120px] transition-colors"
                >
                  {uploadingSlot === idx ? (
                    <Loader2 className="w-5 h-5 animate-spin text-[#FF8200]" />
                  ) : att ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 mb-1.5" />
                      <span className="text-xs font-medium text-[#1A1A1A] line-clamp-2">{att.name}</span>
                    </>
                  ) : (
                    <>
                      <CloudUpload className="w-5 h-5 text-[#6B6E6D] mb-1.5" />
                      <span className="text-xs font-medium text-[#1A1A1A]">Attachment {idx + 1}</span>
                      <span className="text-[11px] text-[#6B6E6D] mt-0.5">Add image or PDF</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={(e) => handleAttachment(idx, e)}
                    className="hidden"
                  />
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="px-8 py-3.5 rounded-full bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#FF8200] transition-colors"
          >
            Submit Service Request
          </button>
        </form>
      </section>

      {/* 3. Tenant Services */}
      <section id="tenant-services" className="max-w-[1380px] mx-auto px-5 sm:px-10 py-20 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-5xl font-medium text-[#1A1A1A]">
              {customerCare.tenantHeading}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <p className="text-base sm:text-lg text-[#6B6E6D] leading-relaxed">
              {customerCare.tenantBody}
            </p>
            <a
              href={customerCare.tenantPartnerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#FF8200] transition-colors"
            >
              {customerCare.tenantPartnerName}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {(customerCare.tenantGallery || []).map((img, i) => (
            <div key={i} className="rounded-[18px] overflow-hidden aspect-[4/3] bg-[#F0F2F1]">
              <img src={img} alt={`Tenant Property ${i + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* 4. Additional Support Dark Card */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10">
        <div className="bg-[#1A1A1A] text-white rounded-[22px] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-3xl sm:text-4xl font-medium">{customerCare.supportBannerHeading}</h2>
            <p className="text-base text-white/75">{customerCare.supportBannerBody}</p>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-7 py-3.5 rounded-full bg-white text-[#1A1A1A] text-sm font-medium hover:bg-[#FF8200] hover:text-white transition-colors"
            >
              {customerCare.supportBannerCta}
            </button>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[16px] overflow-hidden aspect-[16/10]">
              <img
                src={customerCare.supportBannerImage}
                alt="Additional Support"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <FloatingSubNav items={subNavItems} activeId={activeSection} onSelect={setActiveSection} />
    </div>
  );
}
