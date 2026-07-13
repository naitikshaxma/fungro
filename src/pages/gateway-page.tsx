import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, Sparkles, Shield, GraduationCap, DollarSign, Users } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export const GatewayPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-darkest text-slate-100 flex flex-col justify-between relative overflow-hidden">
      <Helmet>
        <title>Funngro | Welcome - Earning meets Learning</title>
        <meta name="description" content="Select your portal on Funngro. Hire smart teenagers for business projects, or start earning pocket money as a teen freelancer." />
      </Helmet>

      {/* Grid Overlay & Glowing Orbs */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-brand-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-80 h-80 rounded-full bg-brand-secondary/15 blur-[120px] pointer-events-none" />

      {/* Small Header */}
      <header className="relative z-10 max-w-7xl mx-auto w-full px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="w-8 h-8 text-brand-primary" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="12" fill="currentColor" fillOpacity="0.1"/>
            <path d="M12 28V12L20 20L28 12V28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="20" cy="20" r="3" fill="#5FDD96"/>
          </svg>
          <span className="font-heading font-bold text-2xl tracking-tight text-white">
            funn<span className="text-brand-primary">gro</span>
          </span>
        </div>
        <div className="text-xs text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-brand-primary" />
          <span>India's Safest Youth Marketplace</span>
        </div>
      </header>

      {/* Main Gateway Split Area */}
      <main className="relative z-10 max-w-6xl mx-auto w-full px-6 py-12 flex-grow flex flex-col justify-center">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight"
          >
            Where Earning Meets <span className="text-gradient-green">Learning</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl"
          >
            Choose your journey. Are you looking to hire vetted Gen Z talent, or ready to build your profile and earn pocket money?
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Card 1: Teenager Portal */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="relative group cursor-pointer"
          >
            <Link to="/teen" className="block h-full">
              <div className="h-full bg-slate-900/40 border border-slate-800 rounded-3xl p-8 md:p-10 transition-all duration-300 group-hover:border-brand-secondary/40 group-hover:shadow-glow-vibrant flex flex-col justify-between gap-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-brand-secondary/10 flex items-center justify-center text-brand-secondary">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-3xl font-heading font-bold text-white group-hover:text-brand-secondary transition-colors">
                      I am a Teenager
                    </h2>
                    <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                      Earn real money by working on cool brand campaigns. Gain hands-on work experience, get mentored, and build your professional resume.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 relative z-10">
                  <div className="flex flex-col gap-2.5 text-sm text-slate-350">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-brand-secondary" />
                      <span>Earn pocket money securely via UPI</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-brand-secondary" />
                      <span>Learn Copywriting, Video Editing, & design</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-brand-secondary" />
                      <span>100% Free, no hidden fees or investments</span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-secondary pt-2 group-hover:underline">
                    Enter Teen Portal &rarr;
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Card 2: Company Portal */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="relative group cursor-pointer"
          >
            <Link to="/company" className="block h-full">
              <div className="h-full bg-slate-900/40 border border-slate-800 rounded-3xl p-8 md:p-10 transition-all duration-300 group-hover:border-brand-primary/40 group-hover:shadow-glow flex flex-col justify-between gap-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-3xl font-heading font-bold text-white group-hover:text-brand-primary transition-colors">
                      I am a Company
                    </h2>
                    <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                      Scale your operations with vetted student freelancers. Outsource social media content, editing, testing, and micro-influencer campaigns.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 relative z-10">
                  <div className="flex flex-col gap-2.5 text-sm text-slate-350">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-brand-primary" />
                      <span>Access 70L+ eager, digitally native creators</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-brand-primary" />
                      <span>Mentor-supervised outputs for high quality</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-brand-primary" />
                      <span>Secure escrow payment release structure</span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-primary pt-2 group-hover:underline">
                    Enter Company Portal &rarr;
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

        </div>
      </main>

      {/* Small Footer */}
      <footer className="relative z-10 text-center py-8 text-xs text-slate-500 border-t border-slate-900/60 max-w-7xl mx-auto w-full px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>&copy; {new Date().getFullYear()} Funngro Technologies. Backed by Shark Tank India.</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
};
