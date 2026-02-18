
import * as React from 'react';
import { Link } from 'react-router-dom';
import { useCMS } from '../App';
import { Instagram, Facebook, Linkedin, ShieldCheck, Lock, ChevronRight } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  const { state } = useCMS();
  const { settings } = state;

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="inline-block group">
              <Logo className="h-12 md:h-14 w-auto transition-transform group-hover:scale-105 duration-300" variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Leading UK online tuition provider specialising in GCSE core subjects. Our mindset-first teaching system guarantees academic progression and student confidence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-gold hover:text-white transition-all"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-gold hover:text-white transition-all"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-gold hover:text-white transition-all"><Linkedin size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Subject Support</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/subjects" className="text-gold hover:text-white transition-colors flex items-center">View All Subjects <ChevronRight size={12} className="ml-1" /></Link></li>
              <li><Link to="/mathematics" className="hover:text-gold transition-colors">GCSE Mathematics</Link></li>
              <li><Link to="/english-language" className="hover:text-gold transition-colors">GCSE English Language</Link></li>
              <li><Link to="/english-literature" className="hover:text-gold transition-colors">GCSE English Literature</Link></li>
              <li><Link to="/science" className="hover:text-gold transition-colors">GCSE Science</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Legal & Compliance</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-gold transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/gdpr" className="hover:text-gold transition-colors">GDPR Statement</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Trust & Safety</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/guarantee" className="hover:text-gold transition-colors">The Results Guarantee</Link></li>
              <li className="pt-4">
                <div className="flex items-center space-x-2 text-xs text-gold uppercase tracking-widest font-black">
                  <ShieldCheck size={14} />
                  <span>DBS Vetted Tutors</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-widest uppercase font-black">
          <p className="max-w-4xl text-center md:text-left leading-relaxed">
            © 2026 BLAKE PARTNERSHIP GROUP LTD - Company number 15886406. Registered Office: 20 Swan Street, First Floor, Swan Buildings, Manchester, England, M4 5JW
          </p>
          <div className="mt-4 md:mt-0 flex flex-wrap justify-center md:justify-end gap-6 items-center">
             <Link to="/admin" className="flex items-center space-x-1 text-slate-600 hover:text-gold transition-colors group">
                <Lock size={10} className="group-hover:animate-pulse" />
                <span>Admin Portal</span>
             </Link>
             <span className="text-slate-700">|</span>
             <span className="text-slate-500 whitespace-nowrap">ICO Registration: ZC071549</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
