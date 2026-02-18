import * as React from 'react';
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCMS } from '../App';
import { Check, ShieldCheck, ArrowRight, Star, Lock, Loader2, CreditCard, Zap, Users, ShieldAlert, BadgeCheck } from 'lucide-react';

type Category = 'standard' | 'enhanced' | 'multi' | 'custom';

const Pricing: React.FC = () => {
  const { state } = useCMS();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Category>('standard');
  const [redirecting, setRedirecting] = useState<string | null>(null);

  const packages = state.pricing;

  const filteredPackages = useMemo(() => {
    return packages.filter(pkg => (pkg.category || 'standard') === activeTab);
  }, [packages, activeTab]);

  const handlePayment = (pkg: typeof packages[0]) => {
    if (!pkg.stripeUrl) {
      navigate(`/contact?package=${pkg.id}`);
      return;
    }
    
    setRedirecting(pkg.id);
    setTimeout(() => {
      window.location.href = pkg.stripeUrl;
    }, 1200);
  };

  const tabs: { id: Category, label: string, icon: any }[] = [
    { id: 'standard', label: 'Standard Tuition', icon: Users },
    { id: 'enhanced', label: 'Enhanced Support', icon: Zap },
    { id: 'multi', label: 'Multi-Subject', icon: ShieldCheck },
    { id: 'custom', label: 'Bespoke Plans', icon: ShieldAlert },
  ];

  const checkoutReassurances = [
    "Secure card payment via Stripe",
    "Cancel future sessions at agreed break points",
    "UK-based tutors, DBS checked",
    "Exam-board aligned teaching",
    "Covered by our GCSE Progress Guarantee"
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-24 bg-slate-50 border-b border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-gold/10 text-gold px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
              <Zap size={14} fill="currentColor" />
              <span>Investment in Excellence</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-none">Tuition Programmes</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
              Select the structured support your child needs to unlock their full academic potential.
            </p>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 overflow-x-auto">
          <div className="flex justify-between py-4 min-w-[500px]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                  activeTab === tab.id 
                  ? 'bg-slate-900 text-gold shadow-lg' 
                  : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <tab.icon size={14} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 items-stretch">
            {filteredPackages.map((pkg) => (
              <div 
                key={pkg.id} 
                className={`relative p-10 rounded-[3rem] flex flex-col transition-all duration-500 group border ${
                  pkg.popular 
                  ? 'bg-slate-900 text-white shadow-2xl border-gold ring-4 ring-gold/10' 
                  : 'bg-white text-slate-900 border-slate-100 shadow-sm hover:border-gold/30 hover:shadow-xl'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-slate-900 px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-8">
                  <div className="flex justify-between items-start mb-2">
                     <h3 className="text-xl font-black tracking-tight group-hover:text-gold transition-colors">{pkg.name}</h3>
                     <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${pkg.popular ? 'bg-gold text-slate-900' : 'bg-slate-100 text-slate-500'}`}>
                        {pkg.category === 'standard' ? 'Group (10-14)' : pkg.category === 'enhanced' ? 'Small Group (5-8)' : 'Specialist'}
                     </span>
                  </div>
                  <div className="flex items-baseline mb-4">
                    <span className="text-4xl font-black tracking-tighter">{pkg.price}</span>
                    <div className="ml-2 flex flex-col">
                      <span className={`text-[10px] font-black uppercase tracking-widest leading-none mb-1 ${pkg.popular ? 'text-slate-500' : 'text-slate-400'}`}>
                        {pkg.period}
                      </span>
                    </div>
                  </div>
                  <p className={`text-sm leading-relaxed font-medium ${pkg.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                    {pkg.desc}
                  </p>
                </div>

                <div className="space-y-4 mb-10 flex-grow">
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <div className={`mt-0.5 shrink-0 ${pkg.popular ? 'text-gold' : 'text-gold'}`}>
                        <Check size={16} />
                      </div>
                      <span className={`text-xs font-bold leading-relaxed ${pkg.popular ? 'text-slate-300' : 'text-slate-600'}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Checkout Section Wrapper */}
                <div className="space-y-4">
                  {/* Microcopy Above Button */}
                  <p className={`text-[10px] text-center font-black uppercase tracking-widest italic ${pkg.popular ? 'text-gold' : 'text-slate-400'}`}>
                    “You’re not just booking tuition — you’re investing in measurable progress.”
                  </p>

                  <button 
                    onClick={() => handlePayment(pkg)}
                    disabled={redirecting !== null}
                    className={`w-full py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all transform active:scale-95 flex items-center justify-center space-x-3 ${
                      pkg.popular 
                      ? 'bg-gold text-slate-900 hover:bg-white shadow-xl shadow-gold/20' 
                      : 'bg-slate-900 text-white hover:bg-gold hover:text-slate-900 shadow-xl'
                    }`}
                  >
                    {redirecting === pkg.id ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <span>{pkg.category === 'custom' ? 'Pay Now' : 'Enrol Now'}</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>

                  {/* Microcopy Below Button */}
                  <p className={`text-[9px] text-center font-black uppercase tracking-widest ${pkg.popular ? 'text-slate-500' : 'text-slate-400'}`}>
                    Safe, secure checkout. No hidden fees. Full transparency.
                  </p>

                  {/* Reassurances List */}
                  <div className={`pt-6 border-t ${pkg.popular ? 'border-slate-800' : 'border-slate-100'} space-y-2`}>
                    {checkoutReassurances.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-[9px] font-black uppercase tracking-widest">
                        <BadgeCheck size={14} className="text-gold shrink-0" />
                        <span className={pkg.popular ? 'text-slate-400' : 'text-slate-500'}>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className={`flex items-center justify-center space-x-2 text-[10px] font-black uppercase tracking-widest ${pkg.popular ? 'text-slate-700' : 'text-slate-400'}`}>
                    <Lock size={12} />
                    <span>Secure SSL Checkout</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredPackages.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-slate-400 font-black uppercase tracking-widest text-sm">Selection Coming Soon</p>
            </div>
          )}
        </div>
      </section>

      {/* Trust & Policy Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center mb-8">
                <ShieldCheck size={28} className="text-gold" />
              </div>
              <h4 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">No Long-Term Contracts</h4>
              <p className="text-slate-500 text-base leading-relaxed font-medium">
                We believe in results over lock-ins. You can adjust your plan or pause tuition with just 14 days' notice. Your academic journey remains flexible.
              </p>
            </div>
            <div className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center mb-8">
                <CreditCard size={28} className="text-gold" />
              </div>
              <h4 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Secure Billing</h4>
              <p className="text-slate-500 text-base leading-relaxed font-medium">
                Billing is handled automatically via Stripe. We accept all major credit cards, Apple Pay, and Google Pay for a seamless experience.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
