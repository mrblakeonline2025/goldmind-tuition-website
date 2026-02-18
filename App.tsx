
import * as React from 'react';
import { useState, useEffect, createContext, useContext, useRef } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CMSState, Enquiry, Booking as BookingType, PageContent, SiteSettings } from './types';
import { INITIAL_CMS_STATE } from './constants';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Subjects from './pages/Subjects';
import PageTemplate from './pages/PageTemplate';
import Contact from './pages/Contact';
import Pricing from './pages/Pricing';
import AdminDashboard from './pages/AdminDashboard';
import LegalPage from './pages/LegalPage';
import Resources from './pages/Resources';
import Booking from './pages/Booking';
import PaymentSuccess from './pages/PaymentSuccess';

interface CMSContextType {
  state: CMSState;
  updateSettings: (settings: SiteSettings) => void;
  updatePage: (page: PageContent) => void;
  updateCMSState: (newState: CMSState) => void;
  addEnquiry: (enquiry: Omit<Enquiry, 'id' | 'createdAt' | 'status'>) => void;
  updateEnquiryStatus: (id: string, status: Enquiry['status']) => void;
  addBooking: (booking: Omit<BookingType, 'id' | 'createdAt' | 'status'>) => void;
  isSyncing: boolean;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) throw new Error('useCMS must be used within CMSProvider');
  return context;
};

const MetaManager: React.FC = () => {
  const { state } = useCMS();
  const location = useLocation();

  useEffect(() => {
    const currentPath = location.pathname;
    const page = state.pages.find(p => p.slug === currentPath);
    const legal = state.legalPages.find(lp => `/${lp.id}` === currentPath);

    const siteName = state.settings.siteName;
    const defaultTitle = `${siteName} | Premium GCSE Online Tuition`;
    const defaultDesc = `GoldMind Tuition provides structured, mindset-first online tutoring for GCSE English, Maths, and Science.`;

    if (page) {
      document.title = page.seoTitle || `${page.title} | ${siteName}`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', page.seoDescription || page.subtitle || defaultDesc);
    } else if (legal) {
      document.title = `${legal.title} | ${siteName}`;
    } else {
      document.title = defaultTitle;
    }
  }, [location, state.pages, state.legalPages, state.settings]);

  return null;
};

const App: React.FC = () => {
  const [state, setState] = useState<CMSState>(() => {
    const saved = localStorage.getItem('goldmind_cms_state');
    return saved ? JSON.parse(saved) : INITIAL_CMS_STATE;
  });
  const [isSyncing, setIsSyncing] = useState(false);
  const firebaseRef = useRef<any>(null);

  // Persistence and Firebase Sync Logic
  useEffect(() => {
    localStorage.setItem('goldmind_cms_state', JSON.stringify(state));

    const config = state.settings.firebaseConfig;
    if (config && config.apiKey && !firebaseRef.current) {
      initFirebase(config);
    }
  }, [state]);

  const initFirebase = async (config: any) => {
    try {
      setIsSyncing(true);
      const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js');
      const { getFirestore, doc, onSnapshot, setDoc } = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js');
      
      const app = initializeApp(config);
      const db = getFirestore(app);
      firebaseRef.current = { db, doc, setDoc };

      const cmsDocRef = doc(db, 'cms', 'production');
      
      // Subscribe to remote changes
      const unsubscribe = onSnapshot(cmsDocRef, (snapshot: any) => {
        if (snapshot.exists()) {
          const remoteData = snapshot.data() as CMSState;
          setState(remoteData);
          setIsSyncing(false);
        } else {
          // Initialize remote with current local if empty
          setDoc(cmsDocRef, state);
          setIsSyncing(false);
        }
      });

      return () => unsubscribe();
    } catch (err) {
      console.error("Firebase Sync Failed:", err);
      setIsSyncing(false);
    }
  };

  const syncToCloud = async (newState: CMSState) => {
    if (firebaseRef.current) {
      const { db, doc, setDoc } = firebaseRef.current;
      await setDoc(doc(db, 'cms', 'production'), newState);
    }
  };

  const updateSettings = (settings: SiteSettings) => {
    const newState = { ...state, settings };
    setState(newState);
    syncToCloud(newState);
  };

  const updatePage = (page: PageContent) => {
    const newState = {
      ...state,
      pages: state.pages.map(p => p.id === page.id ? page : p)
    };
    setState(newState);
    syncToCloud(newState);
  };

  const updateCMSState = (newState: CMSState) => {
    setState(newState);
    syncToCloud(newState);
  };

  const addEnquiry = (data: Omit<Enquiry, 'id' | 'createdAt' | 'status'>) => {
    const newEnquiry: Enquiry = {
      ...data,
      id: crypto.randomUUID(),
      status: 'new',
      createdAt: new Date().toISOString()
    };
    const newState = { ...state, enquiries: [newEnquiry, ...state.enquiries] };
    setState(newState);
    syncToCloud(newState);
  };

  const updateEnquiryStatus = (id: string, status: Enquiry['status']) => {
    const newState = {
      ...state,
      enquiries: state.enquiries.map(e => e.id === id ? { ...e, status } : e)
    };
    setState(newState);
    syncToCloud(newState);
  };

  const addBooking = (data: Omit<BookingType, 'id' | 'createdAt' | 'status'>) => {
    const newBooking: BookingType = {
      ...data,
      id: crypto.randomUUID(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    const newState = { ...state, bookings: [newBooking, ...state.bookings] };
    setState(newState);
    syncToCloud(newState);
  };

  return (
    <CMSContext.Provider value={{ state, updateSettings, updatePage, updateCMSState, addEnquiry, updateEnquiryStatus, addBooking, isSyncing }}>
      <HashRouter>
        <MetaManager />
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          <Routes>
            <Route path="/admin/*" element={<AdminDashboard />} />
            
            <Route path="*" element={
              <>
                <Navbar />
                <main className="flex-grow">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/subjects" element={<Subjects />} />
                    <Route path="/about" element={<PageTemplate pageId="about" />} />
                    <Route path="/mathematics" element={<PageTemplate pageId="maths" />} />
                    <Route path="/english-language" element={<PageTemplate pageId="english-lang" />} />
                    <Route path="/english-literature" element={<PageTemplate pageId="english-lit" />} />
                    <Route path="/science" element={<PageTemplate pageId="science" />} />
                    <Route path="/resources" element={<Resources />} />
                    <Route path="/pricing" element={<Pricing />} />
                    <Route path="/payment-success" element={<PaymentSuccess />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/book-assessment" element={<Booking />} />
                    <Route path="/guarantee" element={<LegalPage type="guarantee" />} />
                    <Route path="/privacy" element={<LegalPage type="privacy" />} />
                    <Route path="/terms" element={<LegalPage type="terms" />} />
                    <Route path="/safeguarding" element={<LegalPage type="safeguarding" />} />
                    <Route path="/gdpr" element={<LegalPage type="gdpr" />} />
                    <Route path="/complaints" element={<LegalPage type="complaints" />} />
                    <Route path="/payment-security" element={<LegalPage type="payment-security" />} />
                    <Route path="/cookies" element={<LegalPage type="cookies" />} />
                  </Routes>
                </main>
                <Footer />
              </>
            } />
          </Routes>
        </div>
      </HashRouter>
    </CMSContext.Provider>
  );
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default App;