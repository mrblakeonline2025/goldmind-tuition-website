import * as React from 'react';
import { useCMS } from '../App';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  ChevronRight,
  Sparkles,
  CheckCircle2,
  BookOpen,
  ClipboardCheck,
  Award,
  ArrowRight,
  UserCheck,
  GraduationCap
} from 'lucide-react';

interface PageTemplateProps {
  pageId: string;
}

const PageTemplate: React.FC<PageTemplateProps> = ({ pageId }) => {
  const { state } = useCMS();
  const page = state.pages.find(p => p.id === pageId);

  if (!page) return <div className="py-24 text-center text-slate-400 font-black uppercase tracking-widest text-xs">Page not found</div>;

  const isSubjectPage = ['maths', 'english-lang', 'english-lit', 'science'].includes(pageId);
  
  const getExamBoards = () => {
    switch(pageId) {
      case 'maths': return ['Edexcel', 'AQA', 'OCR', 'IGCSE'];
      case 'english-lang': 
      case 'english-lit': return ['AQA', 'Edexcel', 'Eduqas'];
      case 'science': return ['AQA Trilogy', 'Triple Science', 'Edexcel'];
      default: return ['All Major UK Boards'];
    }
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

  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={i} className="h-4" />;
      if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
        return <h3 key={i} className="text-3xl font-black text-slate-900 mt-12 mb-6 tracking-tight">{trimmed.replace(/\*\*/g, '')}</h3>;
      }
      if (trimmed.startsWith('•') || trimmed.startsWith('* ')) {
        const bulletText = trimmed.startsWith('•') ? trimmed.substring(1).trim() : trimmed.substring(2).trim();
        return (
          <div key={i} className="flex items-start space-x-4 text-slate-700 mb-5 ml-2">
            <div className="w-2 h-2 rounded-full bg-gold mt-2.5 shrink-0 shadow-sm" />
            <span className="text-lg md:text-xl leading-relaxed">{parseInlineStyles(bulletText)}</span>
          </div>
        );
      }
      return <p key={i} className="text-lg md:text-xl leading-relaxed text-slate-700 mb-8">{parseInlineStyles(trimmed)}</p>;
    });
  };

  return (
    <div className="bg-white">
      {/* Dynamic Header Section */}
      <header className="bg-slate-50 py-24 border-b border-slate-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <nav className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8">
                <Link to="/subjects" className="hover:text-gold transition-colors">Subjects</Link>
                <ChevronRight size={10} />
                <span className="text-slate-900">{page.title}</span>
              </nav>
              <div className="inline-flex items-center space-x-2 bg-gold/10 text-gold px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-gold/5">
                <Sparkles size={14} />
                <span>Premium GCSE Curriculum</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tighter">{page.title}</h1>
              {page.subtitle && (
                <p className="text-xl md:text-2xl text-slate-500 leading-relaxed mb-10 max-w-2xl font-medium">{page.subtitle}</p>
              )}
            </div>

            <div className="mt-12 lg:mt-0 lg:col-span-5 relative">
              <div className="bg-white p-3 rounded-[3.5rem] shadow-2xl rotate-1 relative overflow-hidden group border border-slate-100">
                <img 
                  src={page.heroImage || "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800"} 
                  alt={page.title} 
                  className="rounded-[3rem] grayscale-[0.05] group-hover:grayscale-0 transition-all duration-700 w-full h-auto aspect-square object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="lg:grid lg:grid-cols-12 lg:gap-24">
          
          {/* Main Academic Content */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="max-w-none">
              {renderContent(page.content)}
            </div>
          </div>

          {/* Dedicated Sidebar */}
          <div className="lg:col-span-5 xl:col-span-4 mt-20 lg:mt-0">
            <div className="sticky top-28 space-y-10">
              
              {/* Exam Boards Card */}
              {isSubjectPage && (
                <div className="bg-white border border-slate-100 p-10 rounded-[3rem] shadow-sm">
                   <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center">
                     <GraduationCap size={16} className="mr-2 text-gold" />
                     Exam Boards Supported
                   </h4>
                   <div className="flex flex-wrap gap-3">
                     {getExamBoards().map((board, i) => (
                       <span key={i} className="bg-slate-50 text-slate-900 px-4 py-2 rounded-xl text-sm font-bold border border-slate-100 hover:border-gold transition-colors">
                         {board}
                       </span>
                     ))}
                   </div>
                   <div className="mt-8 pt-8 border-t border-slate-50">
                     <div className="flex items-center space-x-3 text-slate-400">
                       <UserCheck size={20} className="text-gold" />
                       <span className="text-xs font-bold leading-tight">Matched with subject specialist tutors only.</span>
                     </div>
                   </div>
                </div>
              )}

              {/* Results Guarantee Section */}
              <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gold/20 rounded-2xl flex items-center justify-center mb-6 border border-gold/20">
                    <Award className="text-gold" size={24} />
                  </div>
                  <h4 className="text-2xl font-black mb-4 tracking-tight">The Results Guarantee</h4>
                  <p className="text-slate-400 text-sm mb-8 leading-relaxed font-medium">
                    We guarantee a Grade 5 or two-boundary improvement. If we miss, you get 12 weeks of free tuition.
                  </p>
                  <Link 
                    to="/guarantee" 
                    className="inline-flex items-center text-gold text-xs font-black uppercase tracking-widest hover:translate-x-2 transition-transform group-hover:text-white"
                  >
                    <span>Read Full Guarantee</span>
                    <ArrowRight size={14} className="ml-2" />
                  </Link>
                </div>
              </div>

              {/* Prominent Call to Action */}
              <div className="bg-gold p-10 rounded-[3.5rem] shadow-xl shadow-gold/10 text-center border-4 border-white">
                <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <ClipboardCheck className="text-slate-900" size={32} />
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Start with an Assessment</h4>
                <p className="text-slate-900/60 text-sm mb-8 font-bold leading-relaxed">
                  Identify learning gaps and verify your child's starting point before you commit.
                </p>
                <Link 
                  to="/book-assessment" 
                  className="w-full bg-slate-900 text-white py-5 rounded-[2rem] font-black text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-black/10 flex items-center justify-center space-x-2"
                >
                  <span>Book Assessment</span>
                  <ChevronRight size={18} />
                </Link>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PageTemplate;