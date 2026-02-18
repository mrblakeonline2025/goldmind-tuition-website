
import * as React from 'react';
import { useCMS } from '../App';
import { Link } from 'react-router-dom';
import { Download, Lock, CheckCircle2, ArrowRight, FileText, ShoppingCart, Zap } from 'lucide-react';

const Resources: React.FC = () => {
  const { state } = useCMS();
  const page = state.pages.find(p => p.id === 'resources');

  if (!page) return null;

  const freeResources = state.resources.filter(r => !r.isPremium);
  const premiumResources = state.resources.filter(r => r.isPremium);

  const handleDownload = (res: any) => {
    if (res.fileUrl) {
      // Check if it's base64 data
      if (res.fileUrl.startsWith('data:')) {
        const link = document.createElement('a');
        link.href = res.fileUrl;
        link.download = `${res.title.replace(/\s+/g, '_').toLowerCase()}.${res.type.toLowerCase()}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        // Standard URL download
        window.open(res.fileUrl, '_blank');
      }
    } else {
      alert("This resource is currently being updated. Please try again later.");
    }
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-slate-50 py-24 border-b border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter leading-none">{page.title}</h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-8 max-w-2xl font-medium">{page.subtitle}</p>
            <div className="flex flex-wrap gap-4">
               <button 
                 onClick={() => document.getElementById('free-section')?.scrollIntoView({ behavior: 'smooth' })}
                 className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold flex items-center space-x-2 shadow-lg hover:bg-gold hover:text-slate-900 transition-all"
               >
                 <span>Explore Catalog</span>
                 <ArrowRight size={18} />
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24" id="free-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Free Section */}
            <div>
              <div className="inline-flex items-center space-x-2 text-gold font-bold uppercase tracking-widest text-[10px] mb-4">
                <CheckCircle2 size={16} />
                <span>Immediate Support</span>
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">Free Learning Resources</h2>
              <p className="text-slate-500 mb-10 leading-relaxed font-medium">
                Ideal for parents wanting to assess suitability and students needing immediate support. These are genuine high-value tools to kickstart progress.
              </p>
              
              <div className="space-y-4">
                {freeResources.map((res) => (
                  <div key={res.id} className="group p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex items-center justify-between hover:bg-white hover:shadow-2xl hover:border-gold transition-all duration-500">
                    <div className="flex items-center space-x-6">
                      <div className="p-4 bg-white rounded-2xl text-gold group-hover:bg-gold group-hover:text-white transition-colors shadow-sm">
                        <FileText size={28} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-lg">{res.title}</h4>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{res.type} • {res.size}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDownload(res)}
                      className="p-4 bg-white rounded-full text-slate-400 hover:text-gold hover:shadow-lg hover:scale-110 transition-all border border-slate-100"
                      title="Download Resource"
                    >
                      <Download size={24} />
                    </button>
                  </div>
                ))}
                {freeResources.length === 0 && (
                  <div className="p-20 text-center border-2 border-dashed border-slate-100 rounded-[3rem]">
                    <p className="text-slate-400 font-bold">New resources coming soon.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Premium Section */}
            <div className="bg-slate-900 rounded-[4rem] p-12 md:p-16 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-gold/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000"></div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center space-x-2 text-gold font-bold uppercase tracking-widest text-[10px] mb-4">
                  <Lock size={16} />
                  <span>Targeted Mastery</span>
                </div>
                <h2 className="text-4xl font-black mb-6 tracking-tight">Premium Study Packs</h2>
                <p className="text-slate-400 mb-10 leading-relaxed font-medium">
                  Developed by curriculum leads to focus on high-yield exam topics and mark-maximization strategies.
                </p>
                
                <div className="space-y-6">
                  {premiumResources.map((res) => (
                    <div key={res.id} className="p-8 bg-slate-800 rounded-[2.5rem] border border-slate-700 hover:border-gold transition-colors group/item">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-bold text-xl">{res.title}</h4>
                        <span className="text-gold font-black bg-gold/10 px-3 py-1 rounded-lg text-sm">{res.price}</span>
                      </div>
                      <p className="text-sm text-slate-400 mb-6 leading-relaxed">{res.desc}</p>
                      <div className="flex items-center justify-between">
                        <div className="text-[9px] font-black uppercase tracking-widest text-slate-500">
                          {res.type} • {res.size}
                        </div>
                        <Link 
                          to={`/contact?resource=${res.id}`}
                          className="bg-gold text-slate-900 px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all flex items-center space-x-2"
                        >
                          <ShoppingCart size={14} />
                          <span>Purchase</span>
                        </Link>
                      </div>
                    </div>
                  ))}
                  {premiumResources.length === 0 && (
                    <div className="p-20 text-center border-2 border-dashed border-slate-800 rounded-[3rem]">
                       <p className="text-slate-600 font-bold uppercase tracking-widest text-xs">Library Update in Progress</p>
                    </div>
                  )}
                </div>
                
                <div className="mt-12 p-8 bg-gold/5 rounded-[2rem] border border-gold/10 flex items-start space-x-4">
                  <Zap size={24} className="text-gold shrink-0 mt-1" />
                  <p className="text-sm font-bold italic text-slate-400 leading-relaxed">
                    Note: Premium resources are complimentary for students enrolled in our <span className="text-gold">Excellence</span> and <span className="text-gold">Elite Triple</span> programmes.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">Structured for Independent Mastery</h3>
          <p className="text-xl text-slate-600 leading-relaxed mb-12 font-medium">
            GoldMind resources are not generic worksheets. They are integrated components of our 'Mindset-First' path, designed to reinforce weekly coaching.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { title: "Digital Native", desc: "Optimised for tablet and desktop annotation." },
               { title: "Always Current", desc: "Reflecting 2024/25 specification changes." },
               { title: "Parent Guided", desc: "Includes keys for effective home support." }
             ].map((feature, i) => (
               <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:scale-105 transition-transform">
                 <h5 className="font-black text-slate-900 mb-3 uppercase tracking-tighter">{feature.title}</h5>
                 <p className="text-sm text-slate-500 font-medium">{feature.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
