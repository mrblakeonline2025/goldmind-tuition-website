
import * as React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Calendar, Mail, ArrowRight, PartyPopper, ShieldCheck, Sparkles } from 'lucide-react';

const PaymentSuccess: React.FC = () => {
  const [searchParams] = useSearchParams();
  const packageName = searchParams.get('package') || 'GCSE Programme';

  return (
    <div className="bg-white min-h-screen flex flex-col items-center">
      {/* Success Hero */}
      <section className="w-full bg-slate-50 py-24 border-b border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-green-100 text-green-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-green-200">
            <CheckCircle2 size={14} />
            <span>Enrollment Successful</span>
          </div>
          
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gold/20 rounded-full blur-2xl animate-pulse"></div>
              <div className="relative bg-white w-24 h-24 rounded-[2rem] shadow-2xl flex items-center justify-center border border-slate-100">
                <PartyPopper size={40} className="text-gold" />
              </div>
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Welcome to the GoldMind Family!</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            You have successfully enrolled in the <span className="text-slate-900 font-bold">{packageName}</span>. We're excited to start this academic journey with your child.
          </p>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">What happens next?</h2>
          <p className="text-slate-500">We follow a structured 48-hour onboarding process to ensure a perfect start.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              step: "01",
              icon: <Mail className="text-gold" />,
              title: "Onboarding Email",
              desc: "Check your inbox for a welcome pack and portal login details (sent within 2 hours)."
            },
            {
              step: "02",
              icon: <Calendar className="text-gold" />,
              title: "Tutor Matching",
              desc: "Our educational lead will match your child with the best subject specialist for their needs."
            },
            {
              step: "03",
              icon: <Sparkles className="text-gold" />,
              title: "First Session",
              desc: "Your first lesson time will be confirmed. We begin with mindset and baseline goal setting."
            }
          ].map((item, i) => (
            <div key={i} className="bg-white border border-slate-100 p-10 rounded-[3rem] shadow-sm hover:shadow-xl transition-all relative group">
              <div className="text-gold font-black text-5xl mb-6 opacity-10 group-hover:opacity-100 transition-opacity absolute top-8 right-8 leading-none">
                {item.step}
              </div>
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold transition-colors group-hover:text-white">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-slate-900 rounded-[4rem] p-12 md:p-16 text-white text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gold/5 rounded-full blur-3xl"></div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-3xl font-black mb-6">Need immediate assistance?</h3>
            <p className="text-slate-400 mb-10 leading-relaxed">
              Our support team is available from 9am to 6pm, Monday through Friday. If you have any urgent questions, feel free to reach out.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link 
                to="/contact" 
                className="bg-gold text-slate-900 px-10 py-5 rounded-2xl font-black text-lg hover:bg-white transition-all"
              >
                Contact Support
              </Link>
              <Link 
                to="/" 
                className="bg-transparent border-2 border-slate-700 text-white px-10 py-5 rounded-2xl font-black text-lg hover:border-gold transition-all flex items-center justify-center space-x-2"
              >
                <span>Back to Homepage</span>
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="mt-12 flex items-center justify-center space-x-3 text-slate-500 text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck size={14} className="text-gold" />
              <span>Secure Transaction Completed</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PaymentSuccess;
