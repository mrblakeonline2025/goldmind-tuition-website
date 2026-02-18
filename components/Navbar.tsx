
import * as React from 'react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Calculator, MessageSquare, BookOpen, FlaskConical } from 'lucide-react';
import { useCMS } from '../App';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const { state } = useCMS();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { 
      name: 'Subjects', 
      path: '/subjects', 
      submenu: [
        { name: 'Mathematics', path: '/mathematics', icon: <Calculator size={14} /> },
        { name: 'English Language', path: '/english-language', icon: <MessageSquare size={14} /> },
        { name: 'English Literature', path: '/english-literature', icon: <BookOpen size={14} /> },
        { name: 'Science', path: '/science', icon: <FlaskConical size={14} /> },
      ]
    },
    { name: 'Resources', path: '/resources' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Guarantee', path: '/guarantee' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center group">
            <Logo className="h-10 md:h-12 w-auto transition-transform group-hover:scale-105 duration-300" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link
                  to={link.path}
                  className={`flex items-center text-sm font-semibold transition-colors hover:text-gold ${
                    isActive(link.path) ? 'text-gold' : 'text-slate-600'
                  }`}
                >
                  {link.name}
                  {link.submenu && <ChevronDown className="ml-1 w-4 h-4" />}
                </Link>
                {link.submenu && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-100 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-1 group-hover:translate-y-0 p-1">
                    {link.submenu.map((sub: any) => (
                      <Link
                        key={sub.name}
                        to={sub.path}
                        className="flex items-center px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-gold rounded-md"
                      >
                        <span className="mr-3 text-gold/60">{sub.icon}</span>
                        <span>{sub.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              to="/book-assessment"
              className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-all shadow-md active:scale-95 border border-slate-900"
            >
              Book Assessment
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2 rounded-lg bg-slate-50" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-50 px-4 py-8 space-y-6 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <div key={link.name} className="space-y-4">
              <Link
                to={link.path}
                className={`block text-xl font-bold ${isActive(link.path) ? 'text-gold' : 'text-slate-900'}`}
                onClick={() => !link.submenu && setIsOpen(false)}
              >
                {link.name}
              </Link>
              {link.submenu && (
                <div className="pl-4 space-y-4 border-l-2 border-slate-100">
                  {link.submenu.map((sub: any) => (
                    <Link
                      key={sub.name}
                      to={sub.path}
                      className="flex items-center text-slate-600 font-medium text-lg"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="mr-3 text-gold">{sub.icon}</span>
                      <span>{sub.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            to="/book-assessment"
            className="block w-full bg-slate-900 text-white text-center py-4 rounded-xl font-black text-lg"
            onClick={() => setIsOpen(false)}
          >
            Book Assessment
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
