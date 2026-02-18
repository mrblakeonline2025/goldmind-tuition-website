
import * as React from 'react';
import { useCMS } from '../App';
import { 
  Lock, 
  Scale, 
  ShieldCheck, 
  FileText, 
  Cookie, 
  ChevronRight, 
  AlertCircle,
  Gavel,
  ShieldAlert,
  Info,
  ArrowRight,
  // Fix: Import the missing Award icon from lucide-react to resolve the error on line 143
  Award
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'safeguarding' | 'guarantee' | 'gdpr' | 'complaints' | 'payment-security' | 'cookies';
}

const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const { state } = useCMS();
  const page = state.legalPages.find(p => p.id === type) || {
    title: 'Legal Information',
    subtitle: '',
    content: 'Content coming soon.'
  };

  const getIcon = () => {
    switch(type) {
      case 'privacy': return <Lock size={40} className="text-gold" />;
      case 'terms': return <Scale size={40} className="text-gold" />;
      case 'guarantee': return <ShieldCheck size={40} className="text-gold" />;
      case 'cookies': return <Cookie size={40} className="text-gold" />;
      case 'safeguarding': return <ShieldAlert size={40} className="text-gold" />;
      case 'gdpr': return <Gavel size={40} className="text-gold" />;
      case 'complaints': return <AlertCircle size={40} className="text-gold" />;
      default: return <FileText size={40} className="text-gold" />;
    }
  };

  const parseInlineStyles = (text: string) => {
    let parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={i} className="h-4" />;
      
      // Handle Major Section Headings (The Guarantee, Eligibility, Remedy)
      if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
        return (
          <h3 key={i} className="text-3xl font-black text-slate-900 mt-16 mb-8 tracking-tighter flex items-center group">
            <span className="w-8 h-1 bg-gold mr-4 rounded-full group-hover:w-12 transition-all" />
            {trimmed.replace(/\*\*/g, '')}
          </h3>
        );
      }
      
      // Handle Bullet Points
      if (trimmed.startsWith('•') || trimmed.startsWith('* ')) {
        const bulletText = trimmed.startsWith('•') ? trimmed.substring(1).trim() : trimmed.substring(2).trim();
        return (
          <div key={i} className="flex items-start space-x-5 text-slate-700 mb-6 ml-2 bg-slate-50/50 p-4 rounded-2xl border border-transparent hover:border-gold/10 transition-colors">
            <div className="w-2 h-2 rounded-full bg-gold mt-2.5 shrink-0 shadow-sm" />
            <span className="text-lg leading-relaxed font-medium">{parseInlineStyles(bulletText)}</span>
          </div>
        );
      }
      
      // Regular Paragraphs
      return (
        <p key={i} className="text-xl leading-relaxed text-slate-600 mb-8 max-w-3xl font-medium">
          {parseInlineStyles(trimmed)}
        </p>
      );
    });
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Policy Header */}
      <header className="bg-slate-50 py-24 border-b border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="flex justify-center mb-10 transform hover:scale-110 transition-transform duration-500">{getIcon()}</div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter leading-none">{page.title}</h1>
          <p className="text-xl text-slate-500 font-bold max-w-2xl mx-auto leading-relaxed">{page.subtitle}</p>
        </div>
      </header>

      {/* Structured Legal Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="lg:grid lg:grid-cols-12 lg:gap-24">
          
          <div className="lg:col-span-8">
            <div className="bg-white">
              {renderContent(page.content)}
            </div>
            
            <div className="mt-20 pt-10 border-t border-slate-100 flex items-center space-x-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <ShieldCheck size={16} className="text-gold" />
              <span>GoldMind Excellence Standard • Ref: GM-L-{type.toUpperCase()}</span>
            </div>
          </div>

          {/* Policy Navigation Sidebar */}
          <div className="lg:col-span-4 mt-20 lg:mt-0">
            <div className="sticky top-28 space-y-10">
              <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-8 flex items-center">
                  <Info size={16} className="mr-2 text-gold" />
                  Policy Registry
                </h4>
                <nav className="space-y-2">
                  {state.legalPages.map(lp => (
                    <Link 
                      key={lp.id} 
                      to={`/${lp.id}`} 
                      className={`flex items-center justify-between p-4 rounded-2xl transition-all ${
                        lp.id === type 
                        ? 'bg-slate-900 text-white font-black shadow-lg shadow-black/10' 
                        : 'text-slate-500 hover:bg-white hover:text-slate-900 hover:border-slate-200 border border-transparent'
                      }`}
                    >
                      <span className="text-sm">{lp.title}</span>
                      <ArrowRight size={14} className={lp.id === type ? 'text-gold' : 'opacity-0'} />
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="bg-gold p-10 rounded-[3.5rem] shadow-2xl shadow-gold/10 group overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform">
                  <Award size={100} />
                </div>
                <h4 className="text-2xl font-black mb-4 relative z-10 text-slate-900">Academic Peace of Mind</h4>
                <p className="text-slate-900/60 text-sm mb-10 font-bold relative z-10">
                  Our guarantee ensures your investment is focused purely on student outcomes.
                </p>
                <Link to="/contact" className="inline-flex items-center bg-slate-900 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:scale-105 transition-all">
                  Consult a Specialist
                  <ChevronRight size={14} className="ml-2 text-gold" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LegalPage;
