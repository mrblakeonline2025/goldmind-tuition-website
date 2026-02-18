
import * as React from 'react';
import { Link } from 'react-router-dom';
import { useCMS } from '../App';
import { SUBJECTS_LIST } from '../constants';
import { ArrowRight, Sparkles, Star } from 'lucide-react';

const Subjects: React.FC = () => {
  const { state } = useCMS();

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-slate-50 py-24 border-b border-slate-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 bg-gold/10 text-gold px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            <Sparkles size={14} />
            <span>Curriculum Excellence</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Our GCSE Programmes</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Specialist tuition tailored to the UK national curriculum, delivered by experts who focus on both academic mastery and student confidence.
          </p>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {SUBJECTS_LIST.map((subject) => {
              const pageData = state.pages.find(p => p.id === subject.id);
              const path = pageData?.slug || `/${subject.id}`;
              
              return (
                <Link 
                  key={subject.id} 
                  to={path}
                  className="group relative bg-white rounded-[3rem] border border-slate-100 p-8 md:p-12 shadow-sm hover:shadow-2xl hover:border-gold/30 transition-all duration-500 overflow-hidden"
                >
                  {/* Decorative Background Icon */}
                  <div className="absolute -right-8 -bottom-8 text-slate-50 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none transform group-hover:-rotate-12">
                    {/* Fix: Explicitly cast to React.ReactElement<any> to allow 'size' prop injection during cloning */}
                    {React.cloneElement(subject.icon as React.ReactElement<any>, { size: 200 })}
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-16 h-16 bg-slate-900 text-gold rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-500">
                        {/* Fix: Explicitly cast to React.ReactElement<any> to allow 'size' prop injection during cloning */}
                        {React.cloneElement(subject.icon as React.ReactElement<any>, { size: 32 })}
                      </div>
                      <div className="flex items-center space-x-1 text-gold">
                        {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                      </div>
                    </div>

                    <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight group-hover:text-gold transition-colors">
                      {subject.name}
                    </h3>
                    
                    <p className="text-slate-600 text-lg leading-relaxed mb-10 min-h-[3rem]">
                      {pageData?.subtitle || `Specialist support for GCSE ${subject.name}.`}
                    </p>

                    <div className="flex items-center text-slate-900 font-black uppercase text-xs tracking-widest group-hover:translate-x-2 transition-transform duration-300">
                      <span>Explore Programme</span>
                      <ArrowRight size={16} className="ml-2 text-gold" />
                    </div>
                  </div>

                  {/* Visual Preview */}
                  <div className="mt-12 relative h-48 rounded-[2rem] overflow-hidden rotate-1 shadow-inner border border-slate-50">
                    <img 
                      src={pageData?.heroImage || "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800"} 
                      className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700" 
                      alt={subject.name}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>
          <h2 className="text-4xl md:text-5xl font-black mb-8 relative z-10">Not sure where to start?</h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed relative z-10">
            Book a free educational consultation. We'll discuss your child's current levels and recommend the best subjects to focus on for maximum impact.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
            <Link 
              to="/book-assessment" 
              className="bg-gold text-slate-900 px-10 py-5 rounded-2xl font-black text-lg hover:bg-white transition-all shadow-xl shadow-gold/10"
            >
              Book Free Assessment
            </Link>
            <Link 
              to="/contact" 
              className="bg-transparent text-white border-2 border-slate-700 px-10 py-5 rounded-2xl font-black text-lg hover:border-gold transition-all"
            >
              Contact Specialist
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Subjects;
