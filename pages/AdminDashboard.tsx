
import * as React from 'react';
import { useState, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCMS } from '../App';
import { GoogleGenAI } from "@google/genai";
import * as LucideIcons from 'lucide-react';
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Settings, 
  ChevronRight,
  ArrowLeft,
  Save,
  Trash2,
  Sparkles,
  LogOut,
  Plus,
  Upload,
  CheckCircle2,
  Loader2,
  Star,
  Bold,
  Italic,
  Underline as UnderlineIcon,
  List,
  Heading,
  Eye,
  EyeOff,
  Copy,
  Image as ImageIcon,
  Video as VideoIcon,
  Globe,
  DollarSign,
  Zap,
  ShoppingBag,
  Link as LinkIcon,
  Inbox,
  Calendar as CalendarIcon,
  Phone,
  Mail,
  User,
  Clock,
  ExternalLink,
  MoreHorizontal,
  TrendingUp,
  BookOpen,
  Target,
  Brain,
  Users,
  Cloud,
  Database,
  Wifi,
  HelpCircle,
  AlertTriangle,
  Info,
  Download,
  FileDown,
  Lock,
  Search,
  Server,
  ShieldCheck,
  Award,
  X,
  CreditCard
} from 'lucide-react';
import { PageContent, CMSState, Enquiry, Booking, FirebaseConfig, Testimonial, Benefit, PricingPackage, ResourceItem } from '../types';
import Logo from '../components/Logo';

const AdminDashboard: React.FC = () => {
  const { state, updateCMSState, updateSettings, updatePage, updateEnquiryStatus, isSyncing } = useCMS();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const logoUploadRef = useRef<HTMLInputElement>(null);
  const heroUploadRef = useRef<HTMLInputElement>(null);
  const resourceFileInputRef = useRef<HTMLInputElement>(null);
  
  const crmStats = useMemo(() => {
    const newEnquiries = state.enquiries.filter(e => e.status === 'new').length;
    const pendingBookings = state.bookings.filter(b => b.status === 'pending').length;
    const confirmedBookings = state.bookings.filter(b => b.status === 'confirmed').length;
    const totalLeads = state.enquiries.length;
    const bookedEnquiries = state.enquiries.filter(e => e.status === 'booked').length;
    const successRate = totalLeads > 0 ? Math.round((bookedEnquiries / totalLeads) * 100) : 0;

    return {
      newEnquiries,
      pendingBookings,
      confirmedBookings,
      totalLeads,
      successRate,
      totalBookings: state.bookings.length
    };
  }, [state.enquiries, state.bookings]);

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('goldmind_admin_auth') === 'true';
  });
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState(false);

  const [activeTab, setActiveTab] = useState<'overview' | 'pages' | 'testimonials' | 'offerings' | 'home-blocks' | 'settings' | 'enquiries' | 'bookings' | 'resources'>('overview');
  const [editingPage, setEditingPage] = useState<PageContent | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [editingResource, setEditingResource] = useState<string | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'GoldMind2025') {
      setIsAuthenticated(true);
      sessionStorage.setItem('goldmind_admin_auth', 'true');
      showToast('Welcome back, Admin.');
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('goldmind_admin_auth');
  };

  const updateStateField = (field: keyof CMSState, value: any) => {
    updateCMSState({ ...state, [field]: value });
  };

  const copyProductionData = () => {
    try {
      const dataStr = JSON.stringify(state, null, 2);
      navigator.clipboard.writeText(dataStr).then(() => {
        showToast('Full system state copied to clipboard');
      }).catch(err => {
        showToast('Failed to copy state to clipboard', 'error');
      });
    } catch (err) {
      showToast('Export failed', 'error');
    }
  };

  const exportToCSV = (type: 'enquiries' | 'bookings') => {
    const data = type === 'enquiries' ? state.enquiries : state.bookings;
    if (data.length === 0) return showToast('No data to export', 'error');
    
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(obj => Object.values(obj).map(val => `"${val}"`).join(',')).join('\n');
    const csvContent = "data:text/csv;charset=utf-8," + headers + "\n" + rows;
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `goldmind_${type}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`${type} exported as CSV`);
  };

  const triggerNetlifyDeploy = async () => {
    const url = state.settings.netlifyWebhookUrl;
    if (!url) return showToast('Please enter a Netlify Build Hook URL first', 'error');
    
    setIsDeploying(true);
    try {
      const response = await fetch(url, { method: 'POST' });
      if (response.ok) {
        showToast('Netlify deployment triggered successfully');
      } else {
        throw new Error('Deployment failed');
      }
    } catch (err) {
      showToast('Deployment failed: Verify your Webhook URL', 'error');
    } finally {
      setIsDeploying(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'hero' | 'logo' | 'resource', resourceId?: string) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === 'hero' && editingPage) {
          setEditingPage({ ...editingPage, heroImage: reader.result as string });
          showToast('Hero image updated');
        } else if (type === 'logo') {
          updateSettings({ ...state.settings, logoUrl: reader.result as string });
          showToast('Brand logo updated');
        } else if (type === 'resource' && resourceId) {
          const fileSize = (file.size / (1024 * 1024)).toFixed(1) + 'MB';
          const fileType = file.name.split('.').pop()?.toUpperCase() || 'FILE';
          const newList = state.resources.map(r => 
            r.id === resourceId ? { ...r, fileUrl: reader.result as string, size: fileSize, type: fileType } : r
          );
          updateStateField('resources', newList);
          showToast(`File "${file.name}" uploaded successfully`);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const generateAIContent = async () => {
    if (!editingPage) return;
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Act as an expert GCSE Tutor. Write an engaging, high-conversion page content for: "${editingPage.title}". Use markdown headings. Focus on Mindset-First teaching. Avoid clichés. Keep it professional and academic yet accessible.`;
      const response = await ai.models.generateContent({ 
        model: 'gemini-3-pro-preview', 
        contents: prompt,
        config: { temperature: 0.7 }
      });
      if (response.text) {
        setEditingPage({ ...editingPage, content: response.text });
        showToast('AI draft generated successfully');
      }
    } catch (err) {
      showToast('AI Error: check your key or quota', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const generateAIImage = async () => {
    if (!editingPage) return;
    setIsGeneratingImage(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `A clean, professional, high-end educational flat illustration or 3D render representing ${editingPage.title}. Minimalist style, scholarly atmosphere, soft studio lighting. No text. Colors: Slate, Gold, White.`;
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: prompt }] },
        config: { imageConfig: { aspectRatio: "16:9" } }
      });
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          setEditingPage({ ...editingPage, heroImage: imageUrl });
          showToast('AI Image generated');
          break;
        }
      }
    } catch (err) {
      showToast('Image API Error', 'error');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const addItem = (tab: typeof activeTab) => {
    const id = crypto.randomUUID();
    if (tab === 'testimonials') {
      const newItem: Testimonial = { id, name: 'New Client', role: 'Parent', text: 'Review text...', rating: 5, subject: 'General' };
      updateStateField('testimonials', [newItem, ...state.testimonials]);
    } else if (tab === 'offerings') {
      const newItem: PricingPackage = { id, name: 'New Plan', price: '£0', period: 'weekly', desc: 'Short desc...', features: ['Feature 1'], cta: 'Join Now', popular: false, stripeUrl: '', category: 'standard' };
      updateStateField('pricing', [newItem, ...state.pricing]);
    } else if (tab === 'home-blocks') {
      const newItem: Benefit = { id, title: 'New Advantage', description: 'Describe benefit...', iconName: 'Sparkles' };
      updateStateField('benefits', [newItem, ...state.benefits]);
    } else if (tab === 'resources') {
      const newItem: ResourceItem = { id, title: 'New Study Guide', type: 'PDF', size: '0MB', desc: 'Educational material description...', isPremium: false, fileUrl: '' };
      updateStateField('resources', [newItem, ...state.resources]);
      setEditingResource(id);
    }
    showToast('New item added to the list.');
  };

  const deleteItem = (field: keyof CMSState, id: string) => {
    if (confirm('Delete this item permanently?')) {
      const newList = (state[field] as any[]).filter(item => item.id !== id);
      updateStateField(field, newList);
      showToast('Item removed');
    }
  };

  const handleFirebaseUpdate = (key: keyof FirebaseConfig, value: string) => {
    const currentConfig = state.settings.firebaseConfig || { apiKey: '', authDomain: '', projectId: '', storageBucket: '', messagingSenderId: '', appId: '' };
    updateSettings({ ...state.settings, firebaseConfig: { ...currentConfig, [key]: value.trim() } });
  };

  const iconOptions = ['Sparkles', 'Zap', 'ShieldCheck', 'Award', 'Star', 'CheckCircle2', 'Target', 'Brain', 'Clock', 'Users', 'TrendingUp', 'BookOpen', 'Video', 'Globe', 'Lock', 'FlaskConical', 'Calculator', 'MessageSquare'];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white p-12 rounded-[3.5rem] shadow-2xl border text-center">
          <Logo className="mb-8 mx-auto" />
          <h2 className="text-2xl font-black text-slate-900 mb-8 tracking-tight">Back Office Access</h2>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="relative">
              <input type={showPassword ? "text" : "password"} className={`w-full border p-4 rounded-xl outline-none text-center font-bold ${loginError ? 'border-red-500 bg-red-50' : 'focus:border-gold'}`} placeholder="Admin Password" value={password} onChange={e => { setPassword(e.target.value); setLoginError(false); }} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-gold transition-all shadow-lg active:scale-95">Enter Dashboard</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {toast && (
        <div className={`fixed bottom-8 right-8 z-[100] px-6 py-4 rounded-2xl shadow-2xl flex items-center space-x-3 bg-slate-900 text-white animate-in slide-in-from-bottom duration-300`}>
          <CheckCircle2 size={20} className="text-gold" />
          <span className="font-bold">{toast.message}</span>
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-white p-6 flex flex-col shrink-0 sticky top-0 h-screen">
        <Logo variant="light" className="mb-8" />
        <Link to="/" className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-slate-800 text-gold mb-8 hover:bg-gold hover:text-slate-900 transition-all font-black uppercase text-[10px] tracking-widest">
           <ArrowLeft size={14} />
           <span>View Live Site</span>
        </Link>
        <nav className="flex-grow space-y-1 overflow-y-auto">
          {[
            { id: 'overview', name: 'Overview', icon: LayoutDashboard },
            { id: 'enquiries', name: 'Enquiries', icon: Inbox, count: crmStats.newEnquiries },
            { id: 'bookings', name: 'Bookings', icon: CalendarIcon, count: crmStats.pendingBookings },
            { id: 'pages', name: 'Site Pages', icon: FileText },
            { id: 'resources', name: 'Resources', icon: BookOpen },
            { id: 'home-blocks', name: 'Home Blocks', icon: Zap },
            { id: 'testimonials', name: 'Reviews', icon: Star },
            { id: 'offerings', name: 'Tuition Plans', icon: ShoppingBag },
            { id: 'settings', name: 'System Settings', icon: Settings },
          ].map(tab => (
            <button key={tab.id} onClick={() => { setActiveTab(tab.id as any); setEditingPage(null); }} className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${activeTab === tab.id ? 'bg-gold text-slate-900 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
              <div className="flex items-center space-x-3">
                <tab.icon size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest">{tab.name}</span>
              </div>
              {tab.count !== undefined && tab.count > 0 && (
                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-md ${activeTab === tab.id ? 'bg-slate-900 text-white' : 'bg-gold text-slate-900'}`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
        <button onClick={handleLogout} className="text-slate-500 hover:text-red-400 flex items-center space-x-2 text-[10px] mt-10 uppercase font-black tracking-widest border-t border-slate-800 pt-6">
          <LogOut size={14} /> <span>Sign Out</span>
        </button>
      </aside>

      <main className="flex-grow p-12 overflow-y-auto">
        <header className="mb-12 flex justify-between items-center text-slate-900">
          <h1 className="text-4xl font-black capitalize tracking-tighter">{activeTab.replace('-', ' ')}</h1>
          <div className="flex items-center space-x-4">
             {['enquiries', 'bookings'].includes(activeTab) && (
                <button onClick={() => exportToCSV(activeTab as any)} className="bg-slate-200 text-slate-700 px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center space-x-2 hover:bg-slate-300">
                   <Download size={16} />
                   <span>Export CSV</span>
                </button>
             )}
             {['testimonials', 'offerings', 'home-blocks', 'resources'].includes(activeTab) && (
                <button onClick={() => addItem(activeTab as any)} className="bg-slate-900 text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center space-x-2 hover:bg-gold hover:text-slate-900 transition-all">
                   <Plus size={16} />
                   <span>Add New Item</span>
                </button>
             )}
          </div>
        </header>

        {activeTab === 'overview' && (
          <div className="space-y-12">
             <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               <div className="bg-white p-8 rounded-[2.5rem] border shadow-sm">
                  <div className="p-3 bg-slate-50 rounded-xl text-slate-400 w-fit mb-4"><Inbox size={20} /></div>
                  <div className="text-4xl font-black text-slate-900 mb-1">{crmStats.newEnquiries}</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">New Leads</div>
               </div>
               <div className="bg-white p-8 rounded-[2.5rem] border shadow-sm">
                  <div className="p-3 bg-slate-50 rounded-xl text-slate-400 w-fit mb-4"><CalendarIcon size={20} /></div>
                  <div className="text-4xl font-black text-slate-900 mb-1">{crmStats.pendingBookings}</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pending Bookings</div>
               </div>
               <div className="bg-white p-8 rounded-[2.5rem] border shadow-sm">
                  <div className="p-3 bg-slate-50 rounded-xl text-slate-400 w-fit mb-4"><TrendingUp size={20} /></div>
                  <div className="text-4xl font-black text-slate-900 mb-1">{crmStats.successRate}%</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Success Rate</div>
               </div>
               <div className="bg-white p-8 rounded-[2.5rem] border shadow-sm">
                  <div className="p-3 bg-slate-50 rounded-xl text-slate-400 w-fit mb-4"><User size={20} /></div>
                  <div className="text-4xl font-black text-slate-900 mb-1">{crmStats.totalLeads}</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Enquiries</div>
               </div>
            </div>
          </div>
        )}

        {/* Tuition Plans (Pricing) Management */}
        {activeTab === 'offerings' && (
           <div className="space-y-8">
             {state.pricing.map((pkg) => (
                <div key={pkg.id} className="bg-white p-10 rounded-[3.5rem] border shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10">
                   <div className="lg:col-span-4 space-y-6">
                      <div className="flex justify-between items-center">
                         <h3 className="text-xl font-black text-slate-900">Plan Identity</h3>
                         <button onClick={() => deleteItem('pricing', pkg.id)} className="text-red-400 hover:text-red-600 transition-colors"><Trash2 size={20} /></button>
                      </div>
                      <div className="space-y-4">
                         <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Display Category</label>
                            <select 
                              className="w-full p-4 bg-slate-50 rounded-2xl font-black"
                              value={pkg.category || 'standard'}
                              onChange={(e) => {
                                const newList = state.pricing.map(p => p.id === pkg.id ? { ...p, category: e.target.value as any } : p);
                                updateStateField('pricing', newList);
                              }}
                            >
                              <option value="standard">Standard Tuition</option>
                              <option value="enhanced">Enhanced Support</option>
                              <option value="multi">Multi-Subject</option>
                              <option value="custom">Bespoke Plans</option>
                            </select>
                         </div>
                         <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Plan Name</label>
                            <input className="w-full p-4 bg-slate-50 rounded-2xl font-black" value={pkg.name} onChange={(e) => {
                               const newList = state.pricing.map(p => p.id === pkg.id ? { ...p, name: e.target.value } : p);
                               updateStateField('pricing', newList);
                            }} />
                         </div>
                         <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                               <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Price</label>
                               <input className="w-full p-4 bg-slate-50 rounded-2xl font-black text-gold" value={pkg.price} onChange={(e) => {
                                  const newList = state.pricing.map(p => p.id === pkg.id ? { ...p, price: e.target.value } : p);
                                  updateStateField('pricing', newList);
                               }} />
                            </div>
                            <div className="space-y-1">
                               <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Period</label>
                               <input className="w-full p-4 bg-slate-50 rounded-2xl font-bold text-slate-400" value={pkg.period} onChange={(e) => {
                                  const newList = state.pricing.map(p => p.id === pkg.id ? { ...p, period: e.target.value } : p);
                                  updateStateField('pricing', newList);
                               }} />
                            </div>
                         </div>
                         <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                            <span className="text-xs font-black uppercase tracking-widest text-slate-500">Most Popular Badge</span>
                            <button 
                              onClick={() => {
                                const newList = state.pricing.map(p => p.id === pkg.id ? { ...p, popular: !p.popular } : { ...p, popular: false });
                                updateStateField('pricing', newList);
                              }}
                              className={`w-12 h-6 rounded-full transition-all relative ${pkg.popular ? 'bg-gold' : 'bg-slate-300'}`}
                            >
                               <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${pkg.popular ? 'left-7' : 'left-1'}`} />
                            </button>
                         </div>
                      </div>
                   </div>
                   <div className="lg:col-span-8 space-y-6">
                      <div className="space-y-1">
                         <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Features List (One per line)</label>
                         <textarea 
                           className="w-full p-6 bg-slate-50 rounded-[2.5rem] outline-none h-40 font-medium text-slate-600 leading-loose"
                           value={pkg.features.join('\n')}
                           onChange={(e) => {
                              const newList = state.pricing.map(p => p.id === pkg.id ? { ...p, features: e.target.value.split('\n') } : p);
                              updateStateField('pricing', newList);
                           }}
                         />
                      </div>
                      <div className="space-y-1">
                         <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Stripe Checkout URL</label>
                         <div className="relative">
                            <CreditCard size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input className="w-full p-4 pl-12 bg-slate-50 rounded-2xl font-mono text-xs" value={pkg.stripeUrl} onChange={(e) => {
                               const newList = state.pricing.map(p => p.id === pkg.id ? { ...p, stripeUrl: e.target.value } : p);
                               updateStateField('pricing', newList);
                            }} />
                         </div>
                      </div>
                   </div>
                </div>
             ))}
           </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
