
import * as React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCMS } from '../App';
import { SUBJECTS_LIST } from '../constants';
import * as LucideIcons from 'lucide-react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  Quote, 
  TrendingUp, 
  UserCheck, 
  Play, 
  Video,
  Award,
  Globe,
  Lock,
  Zap
} from 'lucide-react';

const Home: React.FC = () => {
  const { state } = useCMS();
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const page = state.pages.find(p => p.id === 'home');

  if (!page) return null;

  // Pull video config from CMS Settings
  const { videoSourceType, videoValue } = state.settings;

  const testimonials = state.testimonials;
  const stats = state.stats;
  
  // Helper to get Lucide icon component by name
  const getIcon = (name?: string) => {
    if (!name) return <Sparkles className="text-gold" />;
    const IconComponent = (LucideIcons as any)[name];
    return IconComponent ? <IconComponent className="text-gold" /> : <Sparkles className="text-gold" />;
  };

  const parseInlineStyles = (text: string) => {
    let parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-extrabold text-slate-900">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const benefits = state.benefits;

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 lg:pt-32 lg:pb-40 overflow-hidden bg-slate-50">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-7 lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-gold/10 text-gold px-4 py-2 rounded-full text-sm font-bold mb-8">
                <Star size={16} fill="currentColor" />
                <span>UK Specialist GCSE Online Tuition</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1] mb-6">
                {page.title}
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
                {page.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-slate-800 transition-all shadow-lg hover:-translate-y-1"
                >
                  <span>Complete Enquiry Form</span>
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/pricing"
                  className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold flex items-center justify-center border border-slate-200 hover:border-gold transition-all"
                >
                  View Programmes
                </Link>
              </div>
            </div>
            
            <div className="mt-12 lg:mt-0 lg:col-span-5 relative">
              <div className="bg-white p-2 rounded-[2rem] shadow-2xl rotate-2 relative overflow-hidden group">
                <img 
                  src={page.heroImage || "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800"} 
                  alt={page.title} 
                  className="rounded-[1.8rem] grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 w-full h-auto aspect-square object-cover"
                />
                <div className="absolute bottom-6 right-6 bg-white p-4 rounded-2xl shadow-xl flex items-center space-x-3 -rotate-3">
                  <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-white">
                    <UserCheck size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-900 uppercase tracking-widest leading-none">Verified Results</div>
                    <div className="text-[10px] text-slate-500 font-bold">2.1 Grade Jump Avg.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white border-y border-slate-100 py-8 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-4">
            <div className="flex items-center space-x-3 opacity-60 hover:opacity-100 transition-opacity">
              <ShieldCheck className="text-gold" size={24} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">DBS Vetted Tutors</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-slate-100"></div>
            <div className="flex items-center space-x-3 opacity-60 hover:opacity-100 transition-opacity">
              <Award className="text-gold" size={24} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">Grade 5 Guarantee</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-slate-100"></div>
            <div className="flex items-center space-x-3 opacity-60 hover:opacity-100 transition-opacity">
              <Lock className="text-gold" size={24} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">ICO Registered</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-slate-100"></div>
            <div className="flex items-center space-x-3 opacity-60 hover:opacity-100 transition-opacity">
              <Globe className="text-gold" size={24} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">UK Wide Coverage</span>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8 flex justify-center">
             <div className="w-16 h-1 bg-gold rounded-full"></div>
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-8 tracking-tight">Welcome to GoldMind Tuition</h2>
          <div className="text-slate-600 text-lg space-y-6 leading-relaxed">
            {page.content.split('\n').map((para, i) => {
              const trimmed = para.trim();
              if (!trimmed) return null;
              return (
                <p key={i}>
                  {parseInlineStyles(trimmed)}
                </p>
              );
            })}
          </div>
        </div>
      </section>

      {/* Different Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-start">
            <div>
              <div className="inline-flex items-center space-x-2 text-gold font-black uppercase tracking-widest text-[10px] mb-4">
                <Zap size={14} fill="currentColor" />
                <span>The GoldMind Advantage</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 tracking-tight">What Makes GoldMind Tuition Different</h2>
              <div className="grid grid-cols-1 gap-6 mt-12">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start space-x-6 p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors">
                    <div className="shrink-0 text-gold">{getIcon(benefit.iconName)}</div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{benefit.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-16 lg:mt-0 space-y-8">
               {/* Proven Pathway Card */}
               <div className="bg-slate-800 p-8 rounded-[3rem] border border-slate-700 relative group overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 p-8 text-gold opacity-10 group-hover:opacity-20 transition-opacity">
                    <Star size={120} fill="currentColor" />
                  </div>
                  <h4 className="text-2xl font-bold mb-6">Proven Pathway</h4>
                  <ul className="space-y-6">
                    <li className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold font-black">1</div>
                      <span className="text-slate-300">Baseline diagnostic assessment</span>
                    </li>
                    <li className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold font-black">2</div>
                      <span className="text-slate-300">Personalised Mindset Roadmap</span>
                    </li>
                    <li className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold font-black">3</div>
                      <span className="text-slate-300">Weekly specialist coaching sessions</span>
                    </li>
                    <li className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold font-black">4</div>
                      <span className="text-slate-300">Guaranteed grade improvement</span>
                    </li>
                  </ul>
               </div>

               {/* Methodology Video - NEW POSITION UNDER PATHWAY */}
               <div className="bg-slate-800 p-8 rounded-[3rem] border border-slate-700 shadow-2xl relative group overflow-hidden">
                  <div className="mb-6 flex items-center justify-between">
                    <h4 className="text-xl font-bold text-white tracking-tight">Methodology in Action</h4>
                    <div className="p-2 bg-gold/10 rounded-lg text-gold">
                      <Video size={20} />
                    </div>
                  </div>
                  
                  <div className="relative aspect-[9/16] bg-slate-900 rounded-[2rem] overflow-hidden shadow-inner border border-slate-700/50">
                    {!isVideoPlaying ? (
                      <div className="absolute inset-0 z-10 cursor-pointer" onClick={() => setIsVideoPlaying(true)}>
                        {videoSourceType === 'youtube' ? (
                          <img src={`https://img.youtube.com/vi/${videoValue}/maxresdefault.jpg`} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900">
                              <Play size={48} className="text-gold/20 mb-4" />
                          </div>
                        )}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-500">
                            <Play size={28} className="text-slate-900 ml-1" fill="currentColor" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        {videoSourceType === 'youtube' ? (
                          <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${videoValue}?autoplay=1`} frameBorder="0" allowFullScreen></iframe>
                        ) : (
                          <video className="w-full h-full object-cover" controls autoPlay>
                              <source src={videoValue} type="video/mp4" />
                              Your browser does not support the video tag.
                          </video>
                        )}
                      </>
                    )}
                  </div>
                  <div className="mt-6 text-center">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Introduction to GoldMind Mastery</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Social Proof Section */}
      <section className="py-24 bg-white overflow-hidden border-b border-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-gold/10 text-gold px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
              <UserCheck size={14} />
              <span>Real Parents, Real Results</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">The GoldMind Impact</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Discover how our methodology has transformed academic journeys across the UK.</p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 flex flex-col hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative group">
                <Quote size={48} className="text-gold opacity-10 mb-4 absolute top-8 right-10 group-hover:opacity-20 transition-opacity" />
                <div className="flex items-center space-x-1 mb-6 text-gold">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-slate-700 leading-relaxed mb-8 italic relative z-10 font-medium">"{t.text}"</p>
                <div className="mt-auto flex items-center space-x-4 border-t border-slate-200 pt-8">
                  <div className="w-12 h-12 bg-slate-200 rounded-2xl flex items-center justify-center text-slate-400">
                    <UserCheck size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 leading-none mb-1">{t.name}</h4>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Outcomes Grid */}
          <div className="bg-slate-900 rounded-[4rem] p-10 md:p-20 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[400px] h-[400px] bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center relative z-10">
              {stats.map((stat, i) => (
                <div key={i} className="space-y-2 group">
                  <div className="text-5xl md:text-6xl font-black text-white mb-1 tracking-tighter group-hover:text-gold transition-colors">{stat.value}</div>
                  <div className="h-0.5 w-8 bg-gold mx-auto mb-3 opacity-30 group-hover:w-12 group-hover:opacity-100 transition-all"></div>
                  <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-20 pt-10 border-t border-slate-800 text-center">
              <p className="text-slate-500 text-sm font-medium mb-8">Ready to join our success stories?</p>
              <Link 
                to="/book-assessment" 
                className="inline-flex items-center space-x-3 bg-gold text-slate-900 px-10 py-5 rounded-2xl font-black text-lg hover:bg-white transition-all shadow-xl shadow-gold/20"
              >
                <span>Book Free Assessment</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
