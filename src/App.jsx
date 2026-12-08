import React, { useEffect, useState } from 'react';
import { useCMS } from './context/CMSContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import CustomerCarePage from './pages/CustomerCarePage';
import ConwestCaresPage from './pages/ConwestCaresPage';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';

function getHashPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return hash || '/';
}

export default function App() {
  const { isAdmin, authLoading, toast, siteContent } = useCMS();
  const [currentPath, setCurrentPath] = useState(getHashPath);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPath(getHashPath());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = `${siteContent.brand.name} | ${siteContent.brand.tagline}`;
  }, [siteContent.brand.name, siteContent.brand.tagline]);

  const navigate = (path) => {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    window.location.hash = `#${normalized}`;
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage navigate={navigate} onOpenProject={setActiveProject} />;
      case '/about':
        return <AboutPage />;
      case '/projects':
        return <ProjectsPage onOpenProject={setActiveProject} />;
      case '/gallery':
        return <GalleryPage />;
      case '/contact':
        return <ContactPage navigate={navigate} />;
      case '/customer-care':
        return <CustomerCarePage navigate={navigate} />;
      case '/conwest-cares':
        return <ConwestCaresPage />;
      case '/admin':
        if (authLoading) {
          return (
            <div className="min-h-screen flex items-center justify-center text-sm text-[#6B6E6D]">
              Verifying administrator session...
            </div>
          );
        }
        return isAdmin ? (
          <AdminDashboard navigate={navigate} />
        ) : (
          <AdminLogin navigate={navigate} />
        );
      default:
        return <HomePage navigate={navigate} onOpenProject={setActiveProject} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <Header currentPath={currentPath} navigate={navigate} />

      <div className="flex-1">{renderPage()}</div>

      {currentPath !== '/admin' && <Footer navigate={navigate} />}

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        navigate={navigate}
      />

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm">
          <div
            className={`px-5 py-3.5 rounded-2xl shadow-xl text-sm font-medium text-white ${
              toast.type === 'error'
                ? 'bg-red-600'
                : toast.type === 'info'
                ? 'bg-[#222222]'
                : 'bg-[#1A1A1A] border border-[#FF8200]/60'
            }`}
          >
            {toast.message}
          </div>
        </div>
      )}
    </div>
  );
}
