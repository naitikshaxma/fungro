import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  const location = useLocation();
  const isTeenPage = location.pathname.startsWith('/teen');
  
  // Choose styling depending on page theme
  const isDarkFooter = isTeenPage;

  const currentYear = new Date().getFullYear();

  return (
    <footer className={`transition-colors duration-300 border-t ${
      isDarkFooter 
        ? 'bg-brand-darkest text-slate-400 border-slate-800' 
        : 'bg-slate-50 text-slate-600 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Logo & Pitch */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <svg className="w-8 h-8 text-brand-primary" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="40" height="40" rx="12" fill="currentColor" fillOpacity="0.1"/>
                <path d="M12 28V12L20 20L28 12V28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="20" cy="20" r="3" fill="#5FDD96"/>
              </svg>
              <span className={`font-heading font-bold text-2xl tracking-tight transition-colors ${
                isDarkFooter ? 'text-white' : 'text-slate-900'
              }`}>
                funn<span className="text-brand-primary">gro</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm">
              India's first professional gig portal for teenagers. Connecting smart companies with smart youth. Learn real skills, work with top brands, and secure early financial independence.
            </p>
            {/* Trust Validation Panel */}
            <div className={`p-4 rounded-2xl flex items-center gap-3 border ${
              isDarkFooter ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <Award className="w-6 h-6 text-brand-primary flex-shrink-0" />
              <div className="text-xs">
                <span className={`block font-bold ${isDarkFooter ? 'text-white' : 'text-slate-850'}`}>Featured on Shark Tank India</span>
                <span>Backed by India's top investors & mentors.</span>
              </div>
            </div>
          </div>

          {/* Links for Companies */}
          <div className="space-y-4">
            <span className={`block font-heading text-sm font-semibold tracking-wider uppercase ${
              isDarkFooter ? 'text-white' : 'text-slate-900'
            }`}>
              For Businesses
            </span>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/company" className="hover:text-brand-primary transition-colors">Hire Teenlancers</Link>
              </li>
              <li>
                <a href="#how-hiring-works" className="hover:text-brand-primary transition-colors">How it Works</a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-brand-primary transition-colors">ROI Calculator</a>
              </li>
              <li>
                <a href="#categories" className="hover:text-brand-primary transition-colors">Work Categories</a>
              </li>
            </ul>
          </div>

          {/* Links for Teens */}
          <div className="space-y-4">
            <span className={`block font-heading text-sm font-semibold tracking-wider uppercase ${
              isDarkFooter ? 'text-white' : 'text-slate-900'
            }`}>
              For Teenagers
            </span>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/teen" className="hover:text-brand-primary transition-colors">Start Earning</Link>
              </li>
              <li>
                <a href="#calculator" className="hover:text-brand-primary transition-colors">Earnings Calculator</a>
              </li>
              <li>
                <a href="#roadmap" className="hover:text-brand-primary transition-colors">Learning Tracks</a>
              </li>
              <li>
                <a href="#safety" className="hover:text-brand-primary transition-colors">Parent Safety Center</a>
              </li>
            </ul>
          </div>

          {/* Legal / Social */}
          <div className="space-y-4">
            <span className={`block font-heading text-sm font-semibold tracking-wider uppercase ${
              isDarkFooter ? 'text-white' : 'text-slate-900'
            }`}>
              Trust & Legal
            </span>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-primary transition-colors">Trust Escrow Terms</a>
              </li>
            </ul>
            <div className="flex gap-4 pt-2">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={`p-2 rounded-full transition-colors ${
                isDarkFooter ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-200 text-slate-500 hover:text-slate-900'
              }`} aria-label="LinkedIn">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={`p-2 rounded-full transition-colors ${
                isDarkFooter ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-200 text-slate-500 hover:text-slate-900'
              }`} aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={`p-2 rounded-full transition-colors ${
                isDarkFooter ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-200 text-slate-500 hover:text-slate-900'
              }`} aria-label="Instagram">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className={`p-2 rounded-full transition-colors ${
                isDarkFooter ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-200 text-slate-500 hover:text-slate-900'
              }`} aria-label="YouTube">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className={`mt-16 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4 text-xs ${
          isDarkFooter ? 'border-slate-800' : 'border-slate-200'
        }`}>
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-brand-primary" />
            <span>Parental control & safety guidelines fully implemented.</span>
          </div>
          <span>&copy; {currentYear} Funngro Technologies Private Limited. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};
