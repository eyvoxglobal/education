import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  setDoc,
  addDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../config/firebase';
import {
  DEFAULT_SITE_CONTENT,
  DEFAULT_PROJECTS,
  DEFAULT_GALLERY,
  DEFAULT_AWARDS
} from '../data/defaultContent';

const STORAGE_KEY = 'conwest_cms_local_v2';

const CMSContext = createContext(null);

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return null;
}

function saveLocalState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function CMSProvider({ children }) {
  const cached = loadLocalState();

  const [siteContent, setSiteContent] = useState(cached?.siteContent || DEFAULT_SITE_CONTENT);
  const [projects, setProjects] = useState(cached?.projects || DEFAULT_PROJECTS);
  const [gallery, setGallery] = useState(cached?.gallery || DEFAULT_GALLERY);
  const [awards, setAwards] = useState(cached?.awards || DEFAULT_AWARDS);
  const [mediaLibrary, setMediaLibrary] = useState(cached?.mediaLibrary || []);

  // Submissions (admin-visible)
  const [inquiries, setInquiries] = useState(cached?.inquiries || []);
  const [serviceRequests, setServiceRequests] = useState(cached?.serviceRequests || []);
  const [subscribers, setSubscribers] = useState(cached?.subscribers || []);

  // Auth state
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(isFirebaseConfigured);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 3400 ? null : prev));
    }, 3600);
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      saveLocalState({
        siteContent,
        projects,
        gallery,
        awards,
        mediaLibrary,
        inquiries,
        serviceRequests,
        subscribers
      });
    }
  }, [
    siteContent,
    projects,
    gallery,
    awards,
    mediaLibrary,
    inquiries,
    serviceRequests,
    subscribers
  ]);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setIsAdmin(false);
        setAuthLoading(false);
        return;
      }
      try {
        const token = await firebaseUser.getIdTokenResult();
        if (token.claims?.admin === true) {
          setIsAdmin(true);
        } else {
          const adminDoc = await getDoc(doc(db, 'admins', firebaseUser.uid));
          setIsAdmin(adminDoc.exists());
        }
      } catch {
        setIsAdmin(false);
      }
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    const unsubSite = onSnapshot(doc(db, 'cms', 'siteContent'), (snap) => {
      if (snap.exists()) setSiteContent((prev) => ({ ...prev, ...snap.data() }));
    });

    const unsubMedia = onSnapshot(doc(db, 'cms', 'mediaLibrary'), (snap) => {
      if (snap.exists() && Array.isArray(snap.data().items)) setMediaLibrary(snap.data().items);
    });

    const unsubProjects = onSnapshot(
      query(collection(db, 'projects'), orderBy('order', 'asc')),
      (snap) => {
        if (!snap.empty) setProjects(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      }
    );

    const unsubGallery = onSnapshot(
      query(collection(db, 'gallery'), orderBy('order', 'asc')),
      (snap) => {
        if (!snap.empty) setGallery(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      }
    );

    const unsubAwards = onSnapshot(collection(db, 'awards'), (snap) => {
      if (!snap.empty) setAwards(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    return () => {
      unsubSite();
      unsubMedia();
      unsubProjects();
      unsubGallery();
      unsubAwards();
    };
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !db || !isAdmin) return;

    const unsubInq = onSnapshot(
      query(collection(db, 'inquiries'), orderBy('createdAt', 'desc')),
      (snap) => setInquiries(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    const unsubSrv = onSnapshot(
      query(collection(db, 'serviceRequests'), orderBy('createdAt', 'desc')),
      (snap) => setServiceRequests(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    const unsubSub = onSnapshot(
      query(collection(db, 'subscribers'), orderBy('createdAt', 'desc')),
      (snap) => setSubscribers(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );

    return () => {
      unsubInq();
      unsubSrv();
      unsubSub();
    };
  }, [isAdmin]);

  const loginAdmin = async (email, password) => {
    if (!isFirebaseConfigured) {
      if (email && password) {
        setUser({ email, uid: 'demo-admin', isDemo: true });
        setIsAdmin(true);
        showToast('Signed in to Admin CMS (Local Demo Mode)');
        return true;
      }
      throw new Error('Please enter an email and password.');
    }
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const adminDoc = await getDoc(doc(db, 'admins', cred.user.uid));
    const token = await cred.user.getIdTokenResult();
    if (!adminDoc.exists() && token.claims?.admin !== true) {
      await signOut(auth);
      throw new Error('Account authenticated, but not authorized in Firestore admins/{uid}.');
    }
    setIsAdmin(true);
    showToast('Authenticated with Firebase Admin CMS');
    return true;
  };

  const logoutAdmin = async () => {
    if (isFirebaseConfigured && auth) await signOut(auth);
    setUser(null);
    setIsAdmin(false);
    showToast('Signed out of Admin Dashboard', 'info');
  };

  const updateSiteContent = async (updatedContent) => {
    setSiteContent(updatedContent);
    if (isFirebaseConfigured && db && isAdmin) {
      await setDoc(doc(db, 'cms', 'siteContent'), updatedContent, { merge: true });
    }
    showToast('Website content saved & published');
  };

  const saveProject = async (project) => {
    const id = project.id || `proj-${Date.now()}`;
    const payload = { ...project, id, order: Number(project.order) || projects.length + 1 };
    setProjects((prev) => {
      const exists = prev.some((p) => p.id === id);
      const next = exists ? prev.map((p) => (p.id === id ? payload : p)) : [...prev, payload];
      return next.sort((a, b) => (a.order || 99) - (b.order || 99));
    });
    if (isFirebaseConfigured && db && isAdmin) {
      await setDoc(doc(db, 'projects', id), payload, { merge: true });
    }
    showToast(`Project "${payload.name}" saved`);
  };

  const deleteProject = async (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (isFirebaseConfigured && db && isAdmin) await deleteDoc(doc(db, 'projects', id));
    showToast('Project removed', 'info');
  };

  const saveGalleryItem = async (item) => {
    const id = item.id || `gal-${Date.now()}`;
    const payload = { ...item, id, order: Number(item.order) || gallery.length + 1 };
    setGallery((prev) => {
      const exists = prev.some((g) => g.id === id);
      const next = exists ? prev.map((g) => (g.id === id ? payload : g)) : [...prev, payload];
      return next.sort((a, b) => (a.order || 99) - (b.order || 99));
    });
    if (isFirebaseConfigured && db && isAdmin) {
      await setDoc(doc(db, 'gallery', id), payload, { merge: true });
    }
    showToast(`Gallery item "${payload.title}" saved`);
  };

  const deleteGalleryItem = async (id) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
    if (isFirebaseConfigured && db && isAdmin) await deleteDoc(doc(db, 'gallery', id));
    showToast('Gallery item removed', 'info');
  };

  const saveAward = async (award) => {
    const id = award.id || `aw-${Date.now()}`;
    const payload = { ...award, id };
    setAwards((prev) => {
      const exists = prev.some((a) => a.id === id);
      return exists ? prev.map((a) => (a.id === id ? payload : a)) : [...prev, payload];
    });
    if (isFirebaseConfigured && db && isAdmin) {
      await setDoc(doc(db, 'awards', id), payload, { merge: true });
    }
    showToast('Award saved');
  };

  const deleteAward = async (id) => {
    setAwards((prev) => prev.filter((a) => a.id !== id));
    if (isFirebaseConfigured && db && isAdmin) await deleteDoc(doc(db, 'awards', id));
    showToast('Award deleted', 'info');
  };

  const registerMedia = async (asset) => {
    const item = { ...asset, uploadedAt: new Date().toISOString() };
    const next = [item, ...mediaLibrary].slice(0, 60);
    setMediaLibrary(next);
    if (isFirebaseConfigured && db && isAdmin) {
      await setDoc(doc(db, 'cms', 'mediaLibrary'), { items: next }, { merge: true });
    }
  };

  const submitInquiry = async (form) => {
    const record = { ...form, status: 'new', createdAt: new Date().toISOString() };
    if (isFirebaseConfigured && db) {
      await addDoc(collection(db, 'inquiries'), { ...record, createdAt: serverTimestamp() });
    } else {
      setInquiries((prev) => [{ id: `inq-${Date.now()}`, ...record }, ...prev]);
    }
    showToast('Thank you! Your inquiry has been received.');
  };

  const submitServiceRequest = async (form) => {
    const record = { ...form, status: 'open', createdAt: new Date().toISOString() };
    if (isFirebaseConfigured && db) {
      await addDoc(collection(db, 'serviceRequests'), { ...record, createdAt: serverTimestamp() });
    } else {
      setServiceRequests((prev) => [{ id: `srv-${Date.now()}`, ...record }, ...prev]);
    }
    showToast('Service request submitted to Homeowner Care.');
  };

  const subscribeNewsletter = async (email) => {
    const record = { email, createdAt: new Date().toISOString() };
    if (isFirebaseConfigured && db) {
      await addDoc(collection(db, 'subscribers'), { ...record, createdAt: serverTimestamp() });
    } else {
      setSubscribers((prev) => [{ id: `sub-${Date.now()}`, ...record }, ...prev]);
    }
    showToast('Subscribed to Conwest updates.');
  };

  const seedDefaultDataToFirestore = async () => {
    setSiteContent(DEFAULT_SITE_CONTENT);
    setProjects(DEFAULT_PROJECTS);
    setGallery(DEFAULT_GALLERY);
    setAwards(DEFAULT_AWARDS);
    if (isFirebaseConfigured && db && isAdmin) {
      await setDoc(doc(db, 'cms', 'siteContent'), DEFAULT_SITE_CONTENT);
      for (const p of DEFAULT_PROJECTS) await setDoc(doc(db, 'projects', p.id), p);
      for (const g of DEFAULT_GALLERY) await setDoc(doc(db, 'gallery', g.id), g);
      for (const a of DEFAULT_AWARDS) await setDoc(doc(db, 'awards', a.id), a);
      showToast('Seeded all default content into Firebase Firestore');
    } else {
      showToast('Restored default Conwest content locally');
    }
  };

  return (
    <CMSContext.Provider
      value={{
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
        isAdmin,
        authLoading,
        toast,
        showToast,
        loginAdmin,
        logoutAdmin,
        updateSiteContent,
        saveProject,
        deleteProject,
        saveGalleryItem,
        deleteGalleryItem,
        saveAward,
        deleteAward,
        registerMedia,
        submitInquiry,
        submitServiceRequest,
        subscribeNewsletter,
        seedDefaultDataToFirestore
      }}
    >
      {children}
    </CMSContext.Provider>
  );
}

export function useCMS() {
  const ctx = useContext(CMSContext);
  if (!ctx) throw new Error('useCMS must be used inside CMSProvider');
  return ctx;
}
