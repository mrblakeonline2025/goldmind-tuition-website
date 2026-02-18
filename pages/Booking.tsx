
import * as React from 'react';
import { useState } from 'react';
import { useCMS } from '../App';
import { Calendar, Clock, CheckCircle2, ArrowRight, ShieldCheck, Star, Info } from 'lucide-react';
import { SUBJECTS_LIST } from '../constants';

const Booking: React.FC = () => {
  const { addBooking } = useCMS();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    subject: 'Mathematics',
    date: '',
    time: '16:00',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("https://formspree.io/f/xnjzerya", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          _subject: `Assessment Booking: ${formData.studentName} (${formData.subject})`,
          _message: `Requested Date: ${formData.date} at ${formData.time}. ${formData.message}`
        })
      });

      if (response.ok) {
        addBooking({
          subject: formData.subject,
          date: formData.date,
          time: formData.time
        });
        setSubmitted(true);
      } else {
        setError("There was a problem submitting your booking. Please try again or call us directly.");
      }
    } catch (err) {
      setError("Connection error. Please check your internet and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="bg-gold/10 text-gold w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner animate-bounce">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-4xl font-black text-slate-900">Booking Requested</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Your assessment request for <span className="font-bold text-slate-900">{formData.studentName}</span> has been sent. We will confirm the <span className="text-gold font-bold">{formData.date}</span> slot with you shortly.
          </p>
          <button 
            onClick={() => window.location.href = '#/'}
            className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-slate-50 py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-gold/10 text-gold px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            <Star size={14} fill="currentColor" />
            <span>Secure Your Place</span>
          </div>
          <h1 className="text-5xl font-black text-slate-900 mb-6">Book an Assessment</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            The first step toward guaranteed improvement. Choose your preferred subject and time for a baseline academic evaluation.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4 space-y-8 mb-12 lg:mb-0">
              <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <Info className="text-gold mr-3" size={24} />
                  <span>Why Assess First?</span>
                </h3>
                <ul className="space-y-4 text-sm text-slate-300">
                  <li className="flex items-start space-x-3">
                    <CheckCircle2 size={18} className="text-gold shrink-0 mt-0.5" />
                    <span>Identify specific learning gaps</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle2 size={18} className="text-gold shrink-0 mt-0.5" />
                    <span>Verify current baseline levels</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle2 size={18} className="text-gold shrink-0 mt-0.5" />
                    <span>Tailor the GoldMind roadmap</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gold/5 p-8 rounded-[2.5rem] border border-gold/10">
                <ShieldCheck className="text-gold mb-4" size={32} />
                <h4 className="font-bold text-slate-900 mb-2">Grade 5 Guarantee</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Assessments are required to activate our results guarantee, ensuring we have a verified starting point for your child.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="bg-white p-8 md:p-12 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-100/50">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {error && <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm">{error}</div>}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Student Name</label>
                      <input 
                        required
                        type="text"
                        className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl outline-none focus:ring-4 focus:ring-gold/10 focus:border-gold transition-all"
                        placeholder="Student's Full Name"
                        value={formData.studentName}
                        onChange={e => setFormData({...formData, studentName: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Parent Name</label>
                      <input 
                        required
                        type="text"
                        className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl outline-none focus:ring-4 focus:ring-gold/10 focus:border-gold transition-all"
                        placeholder="Parent's Name"
                        value={formData.parentName}
                        onChange={e => setFormData({...formData, parentName: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                      <input 
                        required
                        type="email"
                        className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl outline-none focus:ring-4 focus:ring-gold/10 focus:border-gold transition-all"
                        placeholder="email@example.com"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number</label>
                      <input 
                        required
                        type="tel"
                        className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl outline-none focus:ring-4 focus:ring-gold/10 focus:border-gold transition-all"
                        placeholder="07XXX XXXXXX"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Assessment Subject</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {SUBJECTS_LIST.map(s => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setFormData({...formData, subject: s.name})}
                          className={`p-4 rounded-xl border text-center transition-all ${
                            formData.subject === s.name 
                            ? 'bg-slate-900 border-slate-900 text-white shadow-lg' 
                            : 'bg-white border-slate-200 text-slate-600 hover:border-gold'
                          }`}
                        >
                          <div className="text-xs font-bold">{s.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1 flex items-center">
                        <Calendar size={14} className="mr-1" /> Preferred Date
                      </label>
                      <input 
                        required
                        type="date"
                        className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl outline-none focus:ring-4 focus:ring-gold/10 focus:border-gold transition-all"
                        value={formData.date}
                        onChange={e => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1 flex items-center">
                        <Clock size={14} className="mr-1" /> Preferred Time
                      </label>
                      <select 
                        className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl outline-none focus:ring-4 focus:ring-gold/10 focus:border-gold transition-all appearance-none cursor-pointer"
                        value={formData.time}
                        onChange={e => setFormData({...formData, time: e.target.value})}
                      >
                        <option>16:00</option>
                        <option>17:00</option>
                        <option>18:00</option>
                        <option>19:00</option>
                        <option>20:00</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className="w-full bg-gold text-slate-900 py-6 rounded-2xl font-black text-xl hover:bg-slate-900 hover:text-white transition-all shadow-xl shadow-gold/10 flex items-center justify-center space-x-3 disabled:opacity-50"
                  >
                    {isSubmitting ? 'Requesting...' : (
                      <>
                        <span>Submit Booking Request</span>
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[10px] text-slate-400 uppercase tracking-widest font-black">
                    Response Guaranteed within 24 Hours
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
