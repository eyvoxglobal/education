import React, { useState } from 'react';
import {
  Building2,
  CloudUpload,
  Copy,
  Database,
  Download,
  ExternalLink,
  FileText,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu as MenuIcon,
  Palette,
  Phone,
  Plus,
  Save,
  Trash2,
  Trophy
} from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { isCloudinaryConfigured } from '../config/cloudinary';
import ImageUploader from '../components/ImageUploader';

const TABS = [
  { id: 'brand', label: 'Brand & Logo', icon: Palette },
  { id: 'menus', label: 'Menus & Links', icon: MenuIcon },
  { id: 'pages', label: 'Pages & Banners', icon: FileText },
  { id: 'allImages', label: 'All Website Images', icon: CloudUpload },
  { id: 'projects', label: 'Projects', icon: Building2 },
  { id: 'gallery', label: 'Gallery Manager', icon: Images },
  { id: 'awards', label: 'Awards', icon: Trophy },
  { id: 'contact', label: 'Contact & Footer', icon: Phone },
  { id: 'inbox', label: 'Submissions Inbox', icon: Inbox },
  { id: 'media', label: 'Cloudinary Media', icon: CloudUpload },
  { id: 'database', label: 'Database & Backup', icon: Database }
];

export default function AdminDashboard({ navigate }) {
  const {
    isFirebaseConfigured,
    siteContent,
    projects,
    gallery,
    awards,
    mediaLibrary,
    inquiries,
    serviceRequests,
    subscribers,
    user,
    logoutAdmin,
    updateSiteContent,
    saveProject,
    deleteProject,
    saveGalleryItem,
    deleteGalleryItem,
    saveAward,
    deleteAward,
    seedDefaultDataToFirestore,
    showToast
  } = useCMS();

  const [activeTab, setActiveTab] = useState('brand');
  const [draft, setDraft] = useState(siteContent);
  const [pageSubTab, setPageSubTab] = useState('home');

  const [editingProject, setEditingProject] = useState(null);
  const [editingGallery, setEditingGallery] = useState(null);
  const [editingAward, setEditingAward] = useState(null);

  const syncDraft = (next) => setDraft(next);

  const handleSaveAllContent = async () => {
    await updateSiteContent(draft);
  };

  const handleExportJson = () => {
    const payload = JSON.stringify({ siteContent: draft, projects, gallery, awards }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `conwest-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported CMS JSON backup');
  };

  const totalSubmissions = inquiries.length + serviceRequests.length + subscribers.length;

  return (
    <div className="min-h-screen bg-[#F0F2F1] pt-24 pb-16 px-4 sm:px-8">
      <div className="max-w-[1400px] mx-auto space-y-6">
        {/* Top Admin Bar */}
        <div className="bg-[#1A1A1A] text-white rounded-[20px] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FF8200] flex items-center justify-center shrink-0">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-medium">Conwest CMS Admin Dashboard</h1>
              <p className="text-xs text-white/65">
                Signed in as {user?.email || 'Admin'} ·{' '}
                {isFirebaseConfigured ? 'Firebase Firestore Live' : 'Local Demo Persistence'} ·{' '}
                {isCloudinaryConfigured ? 'Cloudinary Live' : 'Cloudinary Demo Mode'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleSaveAllContent}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF8200] text-white text-xs sm:text-sm font-medium hover:bg-white hover:text-[#1A1A1A] transition-colors"
            >
              <Save className="w-4 h-4" />
              Save & Publish Changes
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 text-white text-xs sm:text-sm font-medium hover:bg-white/20 transition-colors"
            >
              View Live Site
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 text-white/80 text-xs sm:text-sm hover:bg-red-500 hover:text-white transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 bg-white rounded-[20px] p-3 border border-black/[0.06] space-y-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    active ? 'bg-[#1A1A1A] text-white' : 'text-[#1A1A1A] hover:bg-[#F0F2F1]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </span>
                  {tab.id === 'inbox' && totalSubmissions > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#FF8200] text-white text-[11px]">
                      {totalSubmissions}
                    </span>
                  )}
                </button>
              );
            })}
          </aside>

          {/* Main Panel */}
          <main className="lg:col-span-9 bg-white rounded-[20px] p-6 sm:p-8 border border-black/[0.06] space-y-6">
            {/* 1. BRAND */}
            {activeTab === 'brand' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-medium">Brand Identity & Logo</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium uppercase text-[#6B6E6D] mb-1.5">
                      Brand Wordmark Name
                    </label>
                    <input
                      type="text"
                      value={draft.brand.name}
                      onChange={(e) =>
                        syncDraft({ ...draft, brand: { ...draft.brand, name: e.target.value } })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F0F2F1] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase text-[#6B6E6D] mb-1.5">
                      SEO Tagline
                    </label>
                    <input
                      type="text"
                      value={draft.brand.tagline}
                      onChange={(e) =>
                        syncDraft({ ...draft, brand: { ...draft.brand, tagline: e.target.value } })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F0F2F1] text-sm"
                    />
                  </div>
                </div>
                <ImageUploader
                  label="Custom Logo Image (leave blank to use geometric CONWEST wordmark)"
                  value={draft.brand.logoUrl}
                  onChange={(url) =>
                    syncDraft({ ...draft, brand: { ...draft.brand, logoUrl: url } })
                  }
                  folder="conwest-cms/brand"
                />
              </div>
            )}

            {/* 2. MENUS */}
            {activeTab === 'menus' && (
              <div className="space-y-8">
                <h2 className="text-2xl font-medium">Header, Overlay & Social Menus</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold uppercase text-[#6B6E6D]">Top Header Links</h3>
                    <button
                      type="button"
                      onClick={() =>
                        syncDraft({
                          ...draft,
                          navigation: {
                            ...draft.navigation,
                            headerLinks: [
                              ...draft.navigation.headerLinks,
                              { id: `nav-${Date.now()}`, label: 'New Link', path: '/gallery' }
                            ]
                          }
                        })
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1A1A1A] text-white text-xs"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Link
                    </button>
                  </div>
                  {draft.navigation.headerLinks.map((link, idx) => (
                    <div key={link.id} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                      <input
                        value={link.label}
                        onChange={(e) => {
                          const next = [...draft.navigation.headerLinks];
                          next[idx] = { ...link, label: e.target.value };
                          syncDraft({ ...draft, navigation: { ...draft.navigation, headerLinks: next } });
                        }}
                        className="sm:col-span-5 px-3 py-2 rounded-lg bg-[#F0F2F1] text-sm"
                      />
                      <input
                        value={link.path}
                        onChange={(e) => {
                          const next = [...draft.navigation.headerLinks];
                          next[idx] = { ...link, path: e.target.value };
                          syncDraft({ ...draft, navigation: { ...draft.navigation, headerLinks: next } });
                        }}
                        className="sm:col-span-6 px-3 py-2 rounded-lg bg-[#F0F2F1] text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = draft.navigation.headerLinks.filter((_, i) => i !== idx);
                          syncDraft({ ...draft, navigation: { ...draft.navigation, headerLinks: next } });
                        }}
                        className="sm:col-span-1 p-2 text-red-600 hover:bg-red-50 rounded-lg justify-self-end"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 pt-4 border-t border-black/10">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold uppercase text-[#6B6E6D]">Social Links</h3>
                    <button
                      type="button"
                      onClick={() =>
                        syncDraft({
                          ...draft,
                          navigation: {
                            ...draft.navigation,
                            socialLinks: [
                              ...draft.navigation.socialLinks,
                              { id: `soc-${Date.now()}`, label: 'Platform', url: 'https://' }
                            ]
                          }
                        })
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1A1A1A] text-white text-xs"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Social
                    </button>
                  </div>
                  {draft.navigation.socialLinks.map((soc, idx) => (
                    <div key={soc.id} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                      <input
                        value={soc.label}
                        onChange={(e) => {
                          const next = [...draft.navigation.socialLinks];
                          next[idx] = { ...soc, label: e.target.value };
                          syncDraft({ ...draft, navigation: { ...draft.navigation, socialLinks: next } });
                        }}
                        className="sm:col-span-4 px-3 py-2 rounded-lg bg-[#F0F2F1] text-sm"
                      />
                      <input
                        value={soc.url}
                        onChange={(e) => {
                          const next = [...draft.navigation.socialLinks];
                          next[idx] = { ...soc, url: e.target.value };
                          syncDraft({ ...draft, navigation: { ...draft.navigation, socialLinks: next } });
                        }}
                        className="sm:col-span-7 px-3 py-2 rounded-lg bg-[#F0F2F1] text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = draft.navigation.socialLinks.filter((_, i) => i !== idx);
                          syncDraft({ ...draft, navigation: { ...draft.navigation, socialLinks: next } });
                        }}
                        className="sm:col-span-1 p-2 text-red-600 hover:bg-red-50 rounded-lg justify-self-end"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. PAGES & BANNERS */}
            {activeTab === 'pages' && (
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {[
                    ['home', 'Home'],
                    ['about', 'About'],
                    ['projectsPage', 'Projects'],
                    ['galleryPage', 'Gallery'],
                    ['contactPage', 'Contact'],
                    ['conwestCares', 'Conwest Cares']
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPageSubTab(key)}
                      className={`px-4 py-2 rounded-full text-xs font-medium ${
                        pageSubTab === key ? 'bg-[#FF8200] text-white' : 'bg-[#F0F2F1] text-[#1A1A1A]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {pageSubTab === 'home' ? (
                  <div className="space-y-5">
                    <ImageUploader
                      label="Homepage Hero Banner"
                      value={draft.home.heroImage}
                      onChange={(url) => syncDraft({ ...draft, home: { ...draft.home, heroImage: url } })}
                    />
                    <div>
                      <label className="block text-xs uppercase text-[#6B6E6D] mb-1">Hero Headline Lines</label>
                      <textarea
                        rows={3}
                        value={(draft.home.heroLines || []).join('\n')}
                        onChange={(e) =>
                          syncDraft({ ...draft, home: { ...draft.home, heroLines: e.target.value.split('\n') } })
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F0F2F1] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase text-[#6B6E6D] mb-1">40-Year Scroll Statement</label>
                      <textarea
                        rows={4}
                        value={draft.home.fortyYearStatement}
                        onChange={(e) =>
                          syncDraft({ ...draft, home: { ...draft.home, fortyYearStatement: e.target.value } })
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F0F2F1] text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase text-[#6B6E6D] mb-1">Home Gallery Heading</label>
                        <input
                          value={draft.home.gallerySection?.heading || 'Gallery'}
                          onChange={(e) =>
                            syncDraft({
                              ...draft,
                              home: {
                                ...draft.home,
                                gallerySection: { ...draft.home.gallerySection, heading: e.target.value }
                              }
                            })
                          }
                          className="w-full px-4 py-2.5 rounded-xl bg-[#F0F2F1] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase text-[#6B6E6D] mb-1">Home Gallery CTA Label</label>
                        <input
                          value={draft.home.gallerySection?.ctaLabel || 'Explore Full Gallery'}
                          onChange={(e) =>
                            syncDraft({
                              ...draft,
                              home: {
                                ...draft.home,
                                gallerySection: { ...draft.home.gallerySection, ctaLabel: e.target.value }
                              }
                            })
                          }
                          className="w-full px-4 py-2.5 rounded-xl bg-[#F0F2F1] text-sm"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <ImageUploader
                      label={`${pageSubTab} Hero Banner`}
                      value={draft[pageSubTab]?.heroImage || ''}
                      onChange={(url) =>
                        syncDraft({ ...draft, [pageSubTab]: { ...draft[pageSubTab], heroImage: url } })
                      }
                    />
                    <div>
                      <label className="block text-xs uppercase text-[#6B6E6D] mb-1">Orange Hero Pill Badge</label>
                      <input
                        value={draft[pageSubTab]?.badge || ''}
                        onChange={(e) =>
                          syncDraft({ ...draft, [pageSubTab]: { ...draft[pageSubTab], badge: e.target.value } })
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F0F2F1] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase text-[#6B6E6D] mb-1">Hero Headline</label>
                      <textarea
                        rows={3}
                        value={draft[pageSubTab]?.heroHeadline || ''}
                        onChange={(e) =>
                          syncDraft({ ...draft, [pageSubTab]: { ...draft[pageSubTab], heroHeadline: e.target.value } })
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F0F2F1] text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3B. ALL WEBSITE IMAGES MASTER MANAGER */}
            {activeTab === 'allImages' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-medium">All Website Images</h2>
                  <p className="text-xs text-[#6B6E6D] mt-1">
                    Change any image across the entire website by pasting an Image URL or uploading via Cloudinary, then click Save & Publish Changes.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                    <ImageUploader label="Brand Custom Logo" value={draft.brand.logoUrl} onChange={(url) => syncDraft({ ...draft, brand: { ...draft.brand, logoUrl: url } })} folder="conwest-cms/brand" />
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                    <ImageUploader label="Home — Hero Banner" value={draft.home.heroImage} onChange={(url) => syncDraft({ ...draft, home: { ...draft.home, heroImage: url } })} folder="conwest-cms/home" />
                  </div>
                  {(draft.home.staggeredGallery || []).map((sg, idx) => (
                    <div key={sg.id || idx} className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                      <ImageUploader
                        label={`Home — Staggered Card ${idx + 1}`}
                        value={sg.image}
                        onChange={(url) => {
                          const next = [...draft.home.staggeredGallery];
                          next[idx] = { ...sg, image: url };
                          syncDraft({ ...draft, home: { ...draft.home, staggeredGallery: next } });
                        }}
                        folder="conwest-cms/home"
                      />
                    </div>
                  ))}
                  <div className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                    <ImageUploader label="Home — Industry-Leading Team Photo" value={draft.home.teamSection.image} onChange={(url) => syncDraft({ ...draft, home: { ...draft.home, teamSection: { ...draft.home.teamSection, image: url } } })} folder="conwest-cms/home" />
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                    <ImageUploader label="Home — Let's Work Together Photo" value={draft.home.workTogether.image} onChange={(url) => syncDraft({ ...draft, home: { ...draft.home, workTogether: { ...draft.home.workTogether, image: url } } })} folder="conwest-cms/home" />
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                    <ImageUploader label="About — Hero Photo" value={draft.about.heroImage} onChange={(url) => syncDraft({ ...draft, about: { ...draft.about, heroImage: url } })} folder="conwest-cms/about" />
                  </div>
                  {(draft.about.storySlides || []).map((sl, idx) => (
                    <div key={sl.id || idx} className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                      <ImageUploader
                        label={`About — Story Slide ${sl.number}`}
                        value={sl.image}
                        onChange={(url) => {
                          const next = [...draft.about.storySlides];
                          next[idx] = { ...sl, image: url };
                          syncDraft({ ...draft, about: { ...draft.about, storySlides: next } });
                        }}
                        folder="conwest-cms/about"
                      />
                    </div>
                  ))}
                  {(draft.about.teamGallery || []).map((imgUrl, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                      <ImageUploader
                        label={`About — Team Collage Photo ${idx + 1}`}
                        value={imgUrl}
                        onChange={(url) => {
                          const next = [...draft.about.teamGallery];
                          next[idx] = url;
                          syncDraft({ ...draft, about: { ...draft.about, teamGallery: next } });
                        }}
                        folder="conwest-cms/about"
                      />
                    </div>
                  ))}
                  <div className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                    <ImageUploader label="About — Values in Practice Banner" value={draft.about.valuesBannerImage} onChange={(url) => syncDraft({ ...draft, about: { ...draft.about, valuesBannerImage: url } })} folder="conwest-cms/about" />
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                    <ImageUploader label="Projects Page — Hero Banner" value={draft.projectsPage.heroImage} onChange={(url) => syncDraft({ ...draft, projectsPage: { ...draft.projectsPage, heroImage: url } })} folder="conwest-cms/projects" />
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                    <ImageUploader label="Gallery Page — Hero Banner" value={draft.galleryPage.heroImage} onChange={(url) => syncDraft({ ...draft, galleryPage: { ...draft.galleryPage, heroImage: url } })} folder="conwest-cms/gallery" />
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                    <ImageUploader label="Contact Page — Hero Banner" value={draft.contactPage.heroImage} onChange={(url) => syncDraft({ ...draft, contactPage: { ...draft.contactPage, heroImage: url } })} folder="conwest-cms/contact" />
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                    <ImageUploader label="Conwest Cares — Hero Banner" value={draft.conwestCares.heroImage} onChange={(url) => syncDraft({ ...draft, conwestCares: { ...draft.conwestCares, heroImage: url } })} folder="conwest-cms/cares" />
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                    <ImageUploader label="Conwest Cares — Commitment Photo" value={draft.conwestCares.commitmentImage} onChange={(url) => syncDraft({ ...draft, conwestCares: { ...draft.conwestCares, commitmentImage: url } })} folder="conwest-cms/cares" />
                  </div>
                  {(draft.conwestCares.initiatives || []).map((init, idx) => (
                    <div key={init.id || idx} className="p-4 rounded-2xl bg-[#F7F7F6] border border-black/[0.06]">
                      <ImageUploader
                        label={`Conwest Cares — ${init.title} Photo`}
                        value={init.image}
                        onChange={(url) => {
                          const next = [...draft.conwestCares.initiatives];
                          next[idx] = { ...init, image: url };
                          syncDraft({ ...draft, conwestCares: { ...draft.conwestCares, initiatives: next } });
                        }}
                        folder="conwest-cms/cares"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. PROJECTS */}
            {activeTab === 'projects' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-medium">Projects Portfolio ({projects.length})</h2>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProject({
                        id: '',
                        name: '',
                        location: 'Vancouver',
                        type: 'Industrial',
                        statuses: ['Now Selling'],
                        size: '',
                        clearHeight: "32' Clear",
                        image: './assets/project-fortitude.jpg',
                        summary: '',
                        order: projects.length + 1
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1A1A1A] text-white text-xs font-medium hover:bg-[#FF8200]"
                  >
                    <Plus className="w-4 h-4" /> New Project
                  </button>
                </div>

                {editingProject && (
                  <div className="bg-[#F0F2F1] rounded-2xl p-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        placeholder="Project Name *"
                        value={editingProject.name}
                        onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })}
                        className="px-4 py-2.5 rounded-xl bg-white text-sm"
                      />
                      <input
                        placeholder="City / Location *"
                        value={editingProject.location}
                        onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                        className="px-4 py-2.5 rounded-xl bg-white text-sm"
                      />
                      <input
                        placeholder="Size (e.g. 50,000 sq. ft.)"
                        value={editingProject.size}
                        onChange={(e) => setEditingProject({ ...editingProject, size: e.target.value })}
                        className="px-4 py-2.5 rounded-xl bg-white text-sm"
                      />
                      <input
                        placeholder="Clear Height / Spec"
                        value={editingProject.clearHeight}
                        onChange={(e) => setEditingProject({ ...editingProject, clearHeight: e.target.value })}
                        className="px-4 py-2.5 rounded-xl bg-white text-sm"
                      />
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Project Description"
                      value={editingProject.summary}
                      onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white text-sm"
                    />
                    <ImageUploader
                      label="Project Cover Photo"
                      value={editingProject.image}
                      onChange={(url) => setEditingProject({ ...editingProject, image: url })}
                      folder="conwest-cms/projects"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          if (!editingProject.name.trim()) return;
                          await saveProject(editingProject);
                          setEditingProject(null);
                        }}
                        className="px-5 py-2.5 rounded-full bg-[#1A1A1A] text-white text-xs font-medium hover:bg-[#FF8200]"
                      >
                        Save Project
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingProject(null)}
                        className="px-5 py-2.5 rounded-full bg-white text-xs font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-4 p-4 rounded-xl border border-black/[0.07]"
                    >
                      <div className="flex items-center gap-4">
                        <img src={p.image} alt={p.name} className="w-16 h-12 rounded-lg object-cover" />
                        <div>
                          <p className="font-medium text-sm">{p.name}</p>
                          <p className="text-xs text-[#6B6E6D]">{p.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingProject(p)}
                          className="px-3.5 py-1.5 rounded-full bg-[#F0F2F1] text-xs font-medium hover:bg-[#1A1A1A] hover:text-white"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProject(p.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-full"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. GALLERY MANAGER (CRUD) */}
            {activeTab === 'gallery' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-medium">Gallery Manager ({gallery.length})</h2>
                    <p className="text-xs text-[#6B6E6D] mt-0.5">
                      Controls both the Homepage Gallery section and the dedicated /gallery page.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingGallery({
                        id: '',
                        title: '',
                        location: 'Vancouver, BC',
                        caption: '',
                        image: './assets/hero-dusk.jpg',
                        span: 'normal',
                        order: gallery.length + 1
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1A1A1A] text-white text-xs font-medium hover:bg-[#FF8200]"
                  >
                    <Plus className="w-4 h-4" /> Add Gallery Photo
                  </button>
                </div>

                {editingGallery && (
                  <div className="bg-[#F0F2F1] rounded-2xl p-6 space-y-4">
                    <h3 className="text-sm font-semibold">
                      {editingGallery.id ? `Edit "${editingGallery.title}"` : 'New Gallery Photo'}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <input
                        placeholder="Photo Title *"
                        value={editingGallery.title}
                        onChange={(e) => setEditingGallery({ ...editingGallery, title: e.target.value })}
                        className="px-4 py-2.5 rounded-xl bg-white text-sm"
                      />
                      <input
                        placeholder="Location"
                        value={editingGallery.location}
                        onChange={(e) => setEditingGallery({ ...editingGallery, location: e.target.value })}
                        className="px-4 py-2.5 rounded-xl bg-white text-sm"
                      />
                      <select
                        value={editingGallery.span || 'normal'}
                        onChange={(e) => setEditingGallery({ ...editingGallery, span: e.target.value })}
                        className="px-4 py-2.5 rounded-xl bg-white text-sm"
                      >
                        <option value="normal">Standard Card</option>
                        <option value="wide">Wide Feature Card</option>
                      </select>
                    </div>
                    <textarea
                      rows={2}
                      placeholder="Caption / architectural note..."
                      value={editingGallery.caption}
                      onChange={(e) => setEditingGallery({ ...editingGallery, caption: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white text-sm"
                    />
                    <ImageUploader
                      label="Gallery Photograph (Cloudinary)"
                      value={editingGallery.image}
                      onChange={(url) => setEditingGallery({ ...editingGallery, image: url })}
                      folder="conwest-cms/gallery"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          if (!editingGallery.title.trim()) return;
                          await saveGalleryItem(editingGallery);
                          setEditingGallery(null);
                        }}
                        className="px-5 py-2.5 rounded-full bg-[#1A1A1A] text-white text-xs font-medium hover:bg-[#FF8200]"
                      >
                        Save Photo
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingGallery(null)}
                        className="px-5 py-2.5 rounded-full bg-white text-xs font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {gallery.map((g) => (
                    <div
                      key={g.id}
                      className="rounded-xl border border-black/[0.08] overflow-hidden bg-[#F7F7F6] flex flex-col"
                    >
                      <img src={g.image} alt={g.title} className="w-full aspect-[16/10] object-cover" />
                      <div className="p-4 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-medium text-sm truncate">{g.title}</p>
                          <p className="text-xs text-[#6B6E6D] truncate">{g.location}</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setEditingGallery(g)}
                            className="px-3 py-1 rounded-full bg-white text-xs font-medium hover:bg-[#1A1A1A] hover:text-white"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteGalleryItem(g.id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-full"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. AWARDS */}
            {activeTab === 'awards' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-medium">Recognition & Awards ({awards.length})</h2>
                  <button
                    type="button"
                    onClick={() => setEditingAward({ id: '', year: '2026', org: '', category: '', project: '' })}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#1A1A1A] text-white text-xs"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Award
                  </button>
                </div>
                {editingAward && (
                  <div className="bg-[#F0F2F1] rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input placeholder="Year" value={editingAward.year} onChange={(e) => setEditingAward({ ...editingAward, year: e.target.value })} className="px-3 py-2 rounded-lg bg-white text-sm" />
                    <input placeholder="Project" value={editingAward.project} onChange={(e) => setEditingAward({ ...editingAward, project: e.target.value })} className="px-3 py-2 rounded-lg bg-white text-sm" />
                    <input placeholder="Organization" value={editingAward.org} onChange={(e) => setEditingAward({ ...editingAward, org: e.target.value })} className="px-3 py-2 rounded-lg bg-white text-sm" />
                    <input placeholder="Category" value={editingAward.category} onChange={(e) => setEditingAward({ ...editingAward, category: e.target.value })} className="px-3 py-2 rounded-lg bg-white text-sm" />
                    <div className="sm:col-span-2 flex gap-2">
                      <button type="button" onClick={async () => { if (!editingAward.org.trim()) return; await saveAward(editingAward); setEditingAward(null); }} className="px-4 py-2 rounded-full bg-[#1A1A1A] text-white text-xs">Save Award</button>
                      <button type="button" onClick={() => setEditingAward(null)} className="px-4 py-2 rounded-full bg-white text-xs">Cancel</button>
                    </div>
                  </div>
                )}
                {awards.map((a) => (
                  <div key={a.id} className="flex items-center justify-between p-3.5 rounded-xl border border-black/[0.07]">
                    <div className="text-sm"><span className="font-semibold text-[#FF8200] mr-2">{a.year}</span><span className="font-medium">{a.org}</span> — <span className="text-[#6B6E6D]">{a.project}</span></div>
                    <button type="button" onClick={() => deleteAward(a.id)} className="p-1.5 text-red-600"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            )}

            {/* 7. CONTACT */}
            {activeTab === 'contact' && (
              <div className="space-y-5">
                <h2 className="text-2xl font-medium">Head Office & Footer Contact Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    ['companyName', 'Company Legal Name'],
                    ['officeLabel', 'Office Heading'],
                    ['addressLine1', 'Address Line 1'],
                    ['addressLine2', 'Address Line 2'],
                    ['cityPostal', 'City, Province & Postal Code'],
                    ['phone', 'Phone Number'],
                    ['email', 'Primary Contact Email'],
                    ['mapUrl', 'Google Maps Link'],
                    ['copyright', 'Footer Copyright Line']
                  ].map(([field, label]) => (
                    <div key={field}>
                      <label className="block text-xs uppercase text-[#6B6E6D] mb-1">{label}</label>
                      <input
                        value={draft.contactInfo[field] || ''}
                        onChange={(e) =>
                          syncDraft({
                            ...draft,
                            contactInfo: { ...draft.contactInfo, [field]: e.target.value }
                          })
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F0F2F1] text-sm"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 8. INBOX */}
            {activeTab === 'inbox' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-medium">Incoming Form Submissions</h2>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-[#F0F2F1] rounded-xl p-4"><p className="text-2xl font-semibold">{inquiries.length}</p><p className="text-xs text-[#6B6E6D]">General Inquiries</p></div>
                  <div className="bg-[#F0F2F1] rounded-xl p-4"><p className="text-2xl font-semibold">{serviceRequests.length}</p><p className="text-xs text-[#6B6E6D]">Service Requests</p></div>
                  <div className="bg-[#F0F2F1] rounded-xl p-4"><p className="text-2xl font-semibold">{subscribers.length}</p><p className="text-xs text-[#6B6E6D]">Subscribers</p></div>
                </div>
                {totalSubmissions === 0 ? (
                  <p className="text-sm text-[#6B6E6D] bg-[#F7F7F6] p-6 rounded-xl">No submissions yet.</p>
                ) : (
                  <div className="space-y-3">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="p-4 rounded-xl border border-black/10 space-y-1">
                        <div className="flex justify-between text-xs text-[#6B6E6D]"><span className="font-semibold text-[#FF8200]">{inq.inquiryType}</span><span>{inq.email}</span></div>
                        <p className="font-medium text-sm">{inq.firstName} {inq.lastName}</p>
                        <p className="text-sm text-[#6B6E6D]">{inq.message}</p>
                      </div>
                    ))}
                    {serviceRequests.map((srv) => (
                      <div key={srv.id} className="p-4 rounded-xl border border-black/10 space-y-1">
                        <div className="flex justify-between text-xs text-[#6B6E6D]"><span className="font-semibold text-[#787860]">Care · {srv.project}</span><span>{srv.email}</span></div>
                        <p className="font-medium text-sm">{srv.firstName} {srv.lastName}</p>
                        <p className="text-sm text-[#6B6E6D]">{srv.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 9. CLOUDINARY MEDIA */}
            {activeTab === 'media' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-medium">Cloudinary Media Library</h2>
                <ImageUploader label="Upload New Asset to Cloudinary" value="" onChange={() => {}} folder="conwest-cms/library" />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {mediaLibrary.map((asset, i) => (
                    <div key={asset.publicId || i} className="rounded-xl border border-black/10 overflow-hidden bg-[#F7F7F6]">
                      <img src={asset.url} alt={asset.name} className="w-full aspect-[4/3] object-cover" />
                      <div className="p-3 flex items-center justify-between gap-2">
                        <span className="text-xs truncate">{asset.name}</span>
                        <button type="button" onClick={() => { navigator.clipboard?.writeText(asset.url); showToast('Image URL copied'); }} className="p-1.5 rounded-lg bg-white hover:bg-[#1A1A1A] hover:text-white"><Copy className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 10. DATABASE */}
            {activeTab === 'database' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-medium">Firestore Seeding & JSON Backup</h2>
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={seedDefaultDataToFirestore} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#FF8200]"><Database className="w-4 h-4" /> Seed / Reset Default Content</button>
                  <button type="button" onClick={handleExportJson} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F0F2F1] text-[#1A1A1A] text-sm font-medium hover:bg-[#D4DDD9]"><Download className="w-4 h-4" /> Export JSON Backup</button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
