import * as React from 'react';
import { useState } from 'react';
import { useCMS } from '../App';
import { Mail, Phone, MapPin, CheckCircle2, MessageCircle, ShieldCheck, ArrowRight, ClipboardCheck, Sparkles, UserCheck } from 'lucide-react';

const Contact: React.FC = () => {
  const { state, addEnquiry } = useCMS();
  const { settings } = state;
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    phone: '',
    studentName: '',
    yearGroup: 'Year 11',
    subject: 'Mathematics',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // Send to Formspree
      const response = await fetch("https://formspree.io/f/xnjzerya", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          _subject: `New GoldMind Lead: ${formData.studentName} (${formData.subject})`
        })
      });

      if (response.ok) {
        addEnquiry(formData);
        setSubmitted(true);
      } else {
        const data = await response.json();
        if (data && Object.prototype.hasOwnProperty.call(data, 'errors')) {
          setError(data['errors'].map((error: any) => error['message']).join(", "));
        } else {
          setError("Oops! There was a problem submitting your form. Please try again.");
        }
      }
    } catch (err) {
      setError("Unable to connect to the server. Please check your internet connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="bg-green-100 text-green-600 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-4xl font-black text-slate-900">Enquiry Received</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Thank you for reaching out. One of our educational consultants will review your information for <span className="font-bold text-slate-900">{formData.studentName}</span> and contact you within 24 hours.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Intro Header */}
      <section className="bg-slate-50 py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight">Get in Touch with GoldMind Tuition</h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Choosing the right tuition support is an important decision. We welcome conversations with parents who value progress, clarity, and accountability. Whether your child is struggling, underperforming, or aiming higher — we are here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16">
            
            {/* Info Side */}
            <div className="lg:col-span-5 space-y-12 mb-16 lg:mb-0">
              {/* Contact Details */}
              <div className="space-y-8">
                <div className="flex items-start space-x-6 group">
                  <div className="bg-slate-50 p-4 rounded-2xl text-gold group-hover:bg-gold group-hover:text-white transition-all shadow-sm">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Email Us</h4>
                    <p className="text-slate-500 font-medium">{settings.contactEmail}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6 group">
                  <div className="bg-slate-50 p-4 rounded-2xl text-gold group-hover:bg-gold group-hover:text-white transition-all shadow-sm">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Call Us</h4>
                    <p className="text-slate-500 font-medium">{settings.contactPhone}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6 group">
                  <div className="bg-slate-50 p-4 rounded-2xl text-gold group-hover:bg-gold group-hover:text-white transition-all shadow-sm">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Location</h4>
                    <p className="text-slate-500 font-medium">{settings.address}</p>
                  </div>
                </div>
              </div>

              {/* Who Should Get in Touch */}
              <div className="bg-slate-900 p-10 rounded-[3rem] text-white relative overflow-hidden shadow-2xl">
                 <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-6">Who Should Get in Touch</h3>
                    <ul className="space-y-4 mb-8">
                      {[
                        "Parents of GCSE students (Years 9–11)",
                        "Students needing Grade 5+ progression",
                        "Families seeking structured academic support"
                      ].map((item, i) => (
                        <li key={i} className="flex items-start space-x-3">
                          <CheckCircle2 size={18} className="text-gold shrink-0 mt-1" />
                          <span className="text-slate-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-6 border-t border-slate-800">
                       <h4 className="text-sm font-bold uppercase tracking-widest text-gold mb-3 flex items-center space-x-2">
                         <ShieldCheck size={16} />
                         <span>Professional Standards</span>
                       </h4>
                       <ul className="space-y-2 text-xs text-slate-400 font-medium">
                         <li>• Safeguarding as a priority</li>
                         <li>• Trained, vetted tutors</li>
                         <li>• UK best practice standards</li>
                       </ul>
                    </div>
                 </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="lg:col-span-7">
              <div className="bg-slate-50 p-10 lg:p-16 rounded-[4rem] border border-slate-100 shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm border border-red-100">
                      {error}
                    </div>
                  )}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Parent Name</label>
                      <input 
                        required
                        type="text" 
                        className="w-full bg-white border border-slate-200 p-5 rounded-2xl outline-none focus:ring-4 focus:ring-gold/10 focus:border-gold transition-all"
                        placeholder="Jane Doe"
                        value={formData.parentName}
                        onChange={e => setFormData({...formData, parentName: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Contact Email</label>
                      <input 
                        required
                        type="email" 
                        className="w-full bg-white border border-slate-200 p-5 rounded-2xl outline-none focus:ring-4 focus:ring-gold/10 focus:border-gold transition-all"
                        placeholder="jane@goldmind.co.uk"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Student Name</label>
                      <input 
                        required
                        type="text" 
                        className="w-full bg-white border border-slate-200 p-5 rounded-2xl outline-none focus:ring-4 focus:ring-gold/10 focus:border-gold transition-all"
                        placeholder="Sam Doe"
                        value={formData.studentName}
                        onChange={e => setFormData({...formData, studentName: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Year Group</label>
                      <select 
                        className="w-full bg-white border border-slate-200 p-5 rounded-2xl outline-none focus:ring-4 focus:ring-gold/10 focus:border-gold transition-all appearance-none cursor-pointer"
                        value={formData.yearGroup}
                        onChange={e => setFormData({...formData, yearGroup: e.target.value})}
                      >
                        <option>Year 9</option>
                        <option>Year 10</option>
                        <option>Year 11</option>
                        <option>Year 12/13</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Primary Subject Needs</label>
                    <select 
                      className="w-full bg-white border border-slate-200 p-5 rounded-2xl outline-none focus:ring-4 focus:ring-gold/10 focus:border-gold transition-all appearance-none cursor-pointer"
                      value={formData.subject}
                      onChange={e => setFormData({...formData, subject: e.target.value})}
                    >
                      <option>Mathematics</option>
                      <option>English Language</option>
                      <option>English Literature</option>
                      <option>Combined Science</option>
                      <option>Triple Science</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Message / Key Goals</label>
                    <textarea 
                      rows={4}
                      className="w-full bg-white border border-slate-200 p-5 rounded-2xl outline-none focus:ring-4 focus:ring-gold/10 focus:border-gold transition-all"
                      placeholder="Tell us about your child's needs..."
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                    />
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black text-xl hover:bg-gold hover:text-slate-900 transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
                  >
                    {isSubmitting ? 'Sending...' : (
                      <>
                        <span>Complete the Enquiry Form</span>
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                    Encrypted & Secure Submission
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">How the Enquiry Process Works</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">A transparent, structured path to securing the right academic support.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                step: "01", 
                title: "Complete the Enquiry Form", 
                desc: "Share key details about your child and their needs via the form above.",
                icon: <ClipboardCheck className="text-gold" />
              },
              { 
                step: "02", 
                title: "Initial Review", 
                desc: "Our educational consultants review academic background, current level, and goals.",
                icon: <MessageCircle className="text-gold" />
              },
              { 
                step: "03", 
                title: "Assessment & Recommendation", 
                desc: "Where appropriate, we verify current ability and recommend a suitable programme.",
                icon: <UserCheck className="text-gold" />
              },
              { 
                step: "04", 
                title: "Start with Confidence", 
                desc: "Clear expectations, calm support, and measurable outcomes from the very first session.",
                icon: <Sparkles className="text-gold" />
              }
            ].map((step, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative group hover:border-gold transition-colors">
                 <div className="text-gold font-black text-4xl mb-4 opacity-20 group-hover:opacity-100 transition-opacity">{step.step}</div>
                 <div className="mb-4">{step.icon}</div>
                 <h4 className="font-bold text-slate-900 mb-3">{step.title}</h4>
                 <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="bg-slate-900 p-16 md:p-24 rounded-[4rem] text-white shadow-2xl">
             <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Begin?</h2>
             <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
               If you’re ready to support your child’s progress with clarity and confidence, complete the enquiry form today and take the first step toward guaranteed improvement.
             </p>
             <button 
               onClick={() => window.scrollTo({ top: 400, behavior: 'smooth' })}
               className="bg-gold text-slate-900 px-12 py-5 rounded-2xl font-black text-xl hover:bg-white transition-all shadow-lg"
             >
               Complete the Enquiry Form
             </button>
             <div className="mt-12 flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
               <span className="flex items-center space-x-2">
                 <ShieldCheck size={14} className="text-gold" />
                 <span>Safeguarding Priority</span>
               </span>
               <span className="flex items-center space-x-2">
                 <ShieldCheck size={14} className="text-gold" />
                 <span>DBS Vetted Tutors</span>
               </span>
               <span className="flex items-center space-x-2">
                 <ShieldCheck size={14} className="text-gold" />
                 <span>UK Standard Excellence</span>
               </span>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
