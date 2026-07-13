import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { Button } from '../../components/button';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const drawerRef = React.useRef<HTMLDivElement>(null);

  const isTeenPage = location.pathname.startsWith('/teen');
  
  // Decide navigation styling based on location
  const isDarkNav = isTeenPage;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Focus trap & Escape key listener for Mobile Drawer
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusableElements = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, select, textarea'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (focusableElements.length === 0) {
          e.preventDefault();
          return;
        }

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    
    // Focus the first element inside the drawer
    const focusTimeout = setTimeout(() => {
      if (drawerRef.current) {
        const focusableElements = drawerRef.current.querySelectorAll('a[href], button:not([disabled])');
        if (focusableElements.length > 0) {
          (focusableElements[0] as HTMLElement).focus();
        }
      }
    }, 100);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(focusTimeout);
    };
  }, [isOpen]);

  const navLinks = [
    { label: 'Company Portal', path: '/company', target: 'company' },
    { label: 'Teen Earning', path: '/teen', target: 'teen' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? isDarkNav 
            ? 'bg-brand-darkest/80 backdrop-blur-md border-b border-slate-800/80 py-4 shadow-lg' 
            : 'bg-white/80 backdrop-blur-md border-b border-slate-200/80 py-4 shadow-md'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* SVG Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <svg className="w-8 h-8 text-brand-primary" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="12" fill="currentColor" fillOpacity="0.1"/>
            <path d="M12 28V12L20 20L28 12V28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="20" cy="20" r="3" fill="#5FDD96"/>
          </svg>
          <span className={`font-heading font-bold text-2xl tracking-tight transition-colors ${
            isDarkNav ? 'text-white' : 'text-slate-900'
          }`}>
            funn<span className="text-brand-primary">gro</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`font-heading text-sm font-medium transition-colors hover:text-brand-primary relative py-1 ${
                  isActive 
                    ? 'text-brand-primary' 
                    : isDarkNav ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-4">
          {isTeenPage ? (
            <>
              <a href="#calculator" className="text-slate-300 hover:text-white text-sm font-heading font-medium">
                Earnings Calculator
              </a>
              <Button 
                variant="secondary" 
                size="sm"
                onClick={() => window.open('https://play.google.com/store', '_blank')}
                icon={ArrowUpRight}
              >
                Download App
              </Button>
            </>
          ) : (
            <>
              <Link to="/teen" className="text-slate-600 hover:text-slate-900 text-sm font-heading font-medium">
                Switch to Teen Earning
              </Link>
              <Button 
                variant="primary" 
                size="sm"
                onClick={() => document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' })}
                icon={ArrowUpRight}
              >
                Post a Project
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 rounded-full transition-colors ${
            isDarkNav ? 'text-white hover:bg-slate-800' : 'text-slate-800 hover:bg-slate-100'
          }`}
          aria-expanded={isOpen}
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 top-[73px] bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        ref={drawerRef}
        className={`fixed top-[73px] right-0 w-4/5 max-w-sm h-[calc(100vh-73px)] z-50 shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } ${isDarkNav ? 'bg-brand-darkest text-white border-l border-slate-800' : 'bg-white text-slate-900 border-l border-slate-200'}`}
      >
        <div className="p-6 flex flex-col justify-between h-full">
          <div className="space-y-6">
            <span className={`block text-xs font-semibold tracking-widest uppercase ${
              isDarkNav ? 'text-slate-500' : 'text-slate-400'
            }`}>
              Navigation
            </span>
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xl font-heading font-semibold hover:text-brand-primary transition-colors py-2 ${
                    location.pathname === link.path ? 'text-brand-primary' : ''
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            
            <div className={`h-[1px] ${isDarkNav ? 'bg-slate-800' : 'bg-slate-150'}`} />

            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-brand-primary" />
              <span className="text-xs font-medium text-slate-400">100% Safe Parent-Approved Platform</span>
            </div>
          </div>

          <div className="pb-8">
            {isTeenPage ? (
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => window.open('https://play.google.com/store', '_blank')}
                icon={ArrowUpRight}
              >
                Download Teen App
              </Button>
            ) : (
              <Button
                variant="primary"
                className="w-full"
                onClick={() => {
                  setIsOpen(false);
                  setTimeout(() => {
                    document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                icon={ArrowUpRight}
              >
                Post a Project
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
