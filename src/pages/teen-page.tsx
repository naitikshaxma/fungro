import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { 
  Plus, Minus, ArrowRight, ShieldCheck, Sparkles, BookOpen, 
  Smartphone, Award, Coins, Compass, CheckCircle2, Zap
} from 'lucide-react';
import { Button } from '../components/button';
import { Card } from '../components/card';

interface FAQItem {
  question: string;
  answer: string;
}

export const TeenPage: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // Earnings Calculator States
  const [skillSelected, setSkillSelected] = useState<string>('video');
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(10);
  const [estimatedEarnings, setEstimatedEarnings] = useState<number>(5000);

  // Live Earning Ticker States
  const [tickerIndex, setTickerIndex] = useState(0);
  const tickers = [
    "Rahul (17) just earned ₹1,500 for Reel Editing from Zomato",
    "Sanya (16) just earned ₹800 for Writing from Adobe",
    "Preet (18) just earned ₹1,200 for Beta Testing from Paytm",
    "Priya (15) just earned ₹2,000 for Graphic Design from BookMyShow"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % tickers.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [tickers.length]);

  // Handle calculator earnings computation
  useEffect(() => {
    const ratePerHour: Record<string, number> = {
      video: 120,
      writing: 80,
      design: 100,
      testing: 60,
      campaigns: 150
    };
    
    const baseRate = ratePerHour[skillSelected] || 80;
    const computedMonthly = baseRate * hoursPerWeek * 4; // Hours * Rate * 4 weeks
    setEstimatedEarnings(computedMonthly);
  }, [skillSelected, hoursPerWeek]);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqData: FAQItem[] = [
    {
      question: "Is Funngro completely free to use?",
      answer: "Yes, it is 100% free for teenagers. There are no registration fees, no application charges, and no hidden costs. You will never be asked to pay any money to get work on Funngro."
    },
    {
      question: "How do I receive my earnings?",
      answer: "Once the company approves your completed task, the money is instantly credited to your Funngro wallet inside the app. You can transfer it directly to your bank account or UPI wallet whenever you want."
    },
    {
      question: "Do I need my parents' consent to work?",
      answer: "Yes, since you are under 18, parental consent is required. When registering on the Funngro app, your parents will receive a secure OTP code to authorize your profile creation and payouts, ensuring a fully supervised, safe environment."
    },
    {
      question: "What skills do I need to start?",
      answer: "No professional experience is required! If you are active on social media, like writing, enjoy creating videos, or playing around with graphics, we have matching categories. We also offer expert learning modules inside the app to guide you from scratch."
    }
  ];

  const skillOptions = [
    { value: 'video', label: 'Reels & Video Editing' },
    { value: 'writing', label: 'Content & Copywriting' },
    { value: 'design', label: 'Graphic Design' },
    { value: 'testing', label: 'App Testing' },
    { value: 'campaigns', label: 'Brand Promotions' }
  ];

  return (
    <div className="bg-brand-darkest text-slate-100 min-h-screen pt-20 relative overflow-hidden">
      <Helmet>
        <title>Earn Money & Gain Work Experience Online for Teens | Funngro</title>
        <meta name="description" content="Build your professional portfolio, work with top brands, and earn pocket money. Verified brands only. Receive secure payouts via UPI." />
        <link rel="canonical" href="https://funngro.com/teen" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Earn Money & Gain Work Experience Online for Teens | Funngro" />
        <meta property="og:description" content="Build your professional portfolio, work with top brands, and earn pocket money. Verified brands only. Receive secure payouts via UPI." />
        <meta property="og:image" content="https://funngro.com/assets/og-teen.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Earn Money & Gain Work Experience Online for Teens | Funngro" />
        <meta name="twitter:description" content="Build your professional portfolio, work with top brands, and earn pocket money. Verified brands only. Receive secure payouts via UPI." />
        <meta name="twitter:image" content="https://funngro.com/assets/og-teen.png" />

        {/* Structured Data (Schema.org JSON-LD) */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Funngro Teen Portal",
            "description": "Student work opportunities marketplace under expert guidance and safe parent controls.",
            "offers": {
              "@type": "AggregateOffer",
              "priceCurrency": "INR",
              "lowPrice": "500",
              "highPrice": "5000"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "12000"
            }
          })}
        </script>
      </Helmet>

      {/* Radiant Glowing Orbs */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-brand-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] bg-brand-secondary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 text-left relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-secondary/10 border border-brand-secondary/20 text-brand-secondary text-xs font-semibold rounded-full uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Earn Your First Paycheck</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-white leading-tight">
            Turn Your Skills into Real <span className="text-gradient-green">Pocket Money</span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-lg">
            Work with top brands like Adobe and Paytm. Complete fun projects, build a real resume, and get paid directly to your UPI wallet. <span className="text-white font-semibold">100% safe & free.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Button 
              variant="secondary" 
              size="lg"
              onClick={() => window.open('https://play.google.com/store', '_blank')}
              icon={ArrowRight}
            >
              Start Earning Now
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-slate-800 text-slate-350 hover:bg-slate-900 hover:text-white"
              onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Calculate Earnings
            </Button>
          </div>

          <div className="flex items-center gap-6 pt-4 text-xs text-slate-500 border-t border-slate-900">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-brand-secondary" />
              <span>Parent Approved</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-brand-secondary" />
              <span>Direct UPI Transfers</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-brand-secondary" />
              <span>No Investment Needed</span>
            </div>
          </div>
        </div>

        {/* Visual Phone Mockup */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-secondary/20 rounded-full blur-[100px] -z-10" />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-72 h-[550px] bg-slate-900 border-[8px] border-slate-800 rounded-[48px] shadow-2xl p-4 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Camera notch */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-4 bg-slate-800 rounded-full" />
            
            <div className="space-y-6 pt-8 text-left">
              <div className="flex justify-between items-center px-2">
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">Student Wallet</span>
                  <span className="text-xl font-heading font-extrabold text-white">₹4,250.00</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-brand-secondary font-bold text-xs">
                  A
                </div>
              </div>

              {/* Transactions List */}
              <div className="space-y-2">
                <span className="text-[10px] text-slate-500 block uppercase px-2">Recent Gigs</span>
                
                <div className="p-3 bg-slate-800/60 border border-slate-800 rounded-2xl space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-white">Video Edit Campaign</span>
                    <span className="text-brand-secondary font-bold">+₹1,200</span>
                  </div>
                  <span className="text-[10px] text-slate-400 block">Zomato campaign approved</span>
                </div>

                <div className="p-3 bg-slate-800/60 border border-slate-800 rounded-2xl space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-white">Logo Revision</span>
                    <span className="text-brand-secondary font-bold">+₹800</span>
                  </div>
                  <span className="text-[10px] text-slate-400 block">Adobe project completed</span>
                </div>
              </div>
            </div>

            {/* Bottom notification */}
            <div className="p-3 bg-brand-primary text-white text-xs font-semibold rounded-2xl flex items-center justify-between shadow-lg">
              <span>Payout released to UPI</span>
              <Coins className="w-4 h-4 animate-bounce" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Stream Completions Banner */}
      <section className="bg-slate-900 border-y border-slate-800 py-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-secondary"></span>
            </span>
            <span className="text-xs uppercase tracking-widest font-heading font-bold text-slate-400">Live Earnings Feed</span>
          </div>

          <div className="h-6 overflow-hidden flex-grow flex justify-start pl-4 md:pl-10">
            <AnimatePresence mode="wait">
              <motion.span
                key={tickerIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-xs md:text-sm font-semibold text-slate-200"
              >
                {tickers[tickerIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
          
          <span className="text-[10px] bg-slate-800 text-brand-secondary px-2 py-1 rounded font-bold uppercase hidden md:inline-block">
            Escrow Released
          </span>
        </div>
      </section>

      {/* Interactive Earning Calculator Widget */}
      <section className="py-24 max-w-7xl mx-auto px-6" id="calculator">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-secondary/10 border border-brand-secondary/20 text-brand-secondary text-xs font-semibold rounded-full uppercase">
              <Coins className="w-3.5 h-3.5" />
              <span>Earnings Calculator</span>
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white leading-tight">
              Calculate Your Pocket Money Potential
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Select your favorite skill and adjust your available hours per week to calculate your estimated monthly payout. Get rewarded according to your competence and speed.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-secondary" />
                <span className="text-sm text-slate-350">Work according to your school or college schedules</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-secondary" />
                <span className="text-sm text-slate-350">Increase your earning rate by learning skills inside the app</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-8">
            <h3 className="text-xl font-heading font-bold text-left">Configure Your Settings</h3>

            <div className="space-y-6 text-left">
              {/* Skill select */}
              <div className="space-y-2">
                <label id="skill-selector-label" className="text-xs text-slate-400 block uppercase font-semibold">Select Your Skill</label>
                <div role="tablist" aria-labelledby="skill-selector-label" className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {skillOptions.map((opt) => (
                    <button
                      key={opt.value}
                      role="tab"
                      aria-selected={skillSelected === opt.value}
                      onClick={() => setSkillSelected(opt.value)}
                      className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all duration-300 ${
                        skillSelected === opt.value
                          ? 'bg-brand-secondary text-brand-darkest border-brand-secondary'
                          : 'bg-slate-850 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hours range slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <label htmlFor="hours-slider" className="font-semibold text-slate-300">Hours / Week</label>
                  <span className="font-extrabold text-brand-secondary tabular-nums">{hoursPerWeek} hrs</span>
                </div>
                <input 
                  id="hours-slider"
                  type="range" 
                  min="2" 
                  max="20" 
                  value={hoursPerWeek} 
                  onChange={(e) => setHoursPerWeek(parseInt(e.target.value))}
                  aria-label="Available hours per week"
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
                />
              </div>
            </div>

            {/* Computation Display */}
            <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
              <div>
                <span className="text-[10px] text-slate-450 block uppercase font-bold">Estimated Monthly Pocket Money</span>
                <span className="text-3xl font-heading font-extrabold text-brand-secondary tabular-nums">
                  ₹{estimatedEarnings.toLocaleString('en-IN')}
                </span>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => window.open('https://play.google.com/store', '_blank')}
              >
                Claim This Rate
              </Button>
            </div>
          </div>

        </div>
      </section>

      {/* Why Join Funngro Grid (Bento Panels) */}
      <section className="py-24 bg-slate-900/40 border-t border-slate-900" id="benefits">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white">
              Why 70 Lakh+ Teenagers Use Funngro
            </h2>
            <p className="text-slate-400">
              Unlock independence and level up your career early while having fun.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card variant="glass-dark" className="p-8 space-y-4" hoverEffect={true}>
              <div className="w-10 h-10 rounded-xl bg-brand-secondary/15 flex items-center justify-center text-brand-secondary">
                <Coins className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-heading font-bold text-white">Real Cash Payments</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                No gift cards, coupons, or surveys. Earn actual money for actual projects and withdraw directly to your bank account via UPI.
              </p>
            </Card>

            <Card variant="glass-dark" className="p-8 space-y-4" hoverEffect={true}>
              <div className="w-10 h-10 rounded-xl bg-brand-secondary/15 flex items-center justify-center text-brand-secondary">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-heading font-bold text-white">Build a Real Portfolio</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Add projects done for top national brands to your digital portfolio page. Skip the queue and stand out to premium colleges and future jobs.
              </p>
            </Card>

            <Card variant="glass-dark" className="p-8 space-y-4" hoverEffect={true}>
              <div className="w-10 h-10 rounded-xl bg-brand-secondary/15 flex items-center justify-center text-brand-secondary">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-heading font-bold text-white">Mentor-Led Growth</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                You are never alone. Professional mentors guide you through project specifications, verifying quality standards before delivery.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Parental Safety & Security Shields */}
      <section className="py-24 max-w-7xl mx-auto px-6 border-t border-slate-900" id="safety">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-5 text-left space-y-4">
            <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-white">
              Built with Safety First
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              We design every feature under parental guidance constraints to provide teens with a safe environment.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-secondary" />
                <span className="font-semibold text-white text-sm">Parent Consent Lock</span>
              </div>
              <p className="text-xs text-slate-450">Secure OTP sent directly to parents during registration to approve work.</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-secondary" />
                <span className="font-semibold text-white text-sm">Verified Brands Only</span>
              </div>
              <p className="text-xs text-slate-450">We manually vet every company posting projects on Funngro.</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-secondary" />
                <span className="font-semibold text-white text-sm">No Investment Required</span>
              </div>
              <p className="text-xs text-slate-450">Funngro is free to use. Never pay money to secure a job.</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-secondary" />
                <span className="font-semibold text-white text-sm">Escrow Protection</span>
              </div>
              <p className="text-xs text-slate-450">Payouts are deposited in escrow before you start. Guaranteed payout upon delivery.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Accessible Teen FAQ Accordion */}
      <section className="py-24 max-w-4xl mx-auto px-6 border-t border-slate-900">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white">
            Teen FAQ
          </h2>
          <p className="text-slate-400">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div 
                key={index} 
                className="border border-slate-800 rounded-2xl bg-slate-900/60 overflow-hidden transition-all duration-300"
              >
                <button
                  id={`teen-faq-btn-${index}`}
                  onClick={() => toggleFaq(index)}
                  className="w-full p-6 text-left flex justify-between items-center gap-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/50"
                  aria-expanded={isOpen}
                  aria-controls={`teen-faq-answer-${index}`}
                >
                  <span className="font-heading font-bold text-white md:text-lg">{faq.question}</span>
                  <span className={`p-1.5 rounded-full bg-slate-800 border border-slate-700 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    {isOpen ? <Minus className="w-4 h-4 text-slate-400" /> : <Plus className="w-4 h-4 text-slate-400" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`teen-faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`teen-faq-btn-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-0 text-slate-400 text-sm leading-relaxed border-t border-slate-800/40 mt-1">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final Teen CTA Callout */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-slate-900 border border-slate-800 rounded-[32px] p-8 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,var(--tw-gradient-stops))] from-brand-secondary/5 via-transparent to-transparent opacity-50 pointer-events-none" />
          <div className="max-w-2xl mx-auto space-y-8 relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold leading-tight">
              Ready to Claim Your Independence?
            </h2>
            <p className="text-slate-400 text-base md:text-lg max-w-md mx-auto">
              Download the Funngro App now and apply to live micro-gigs from leading brands.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => window.open('https://play.google.com/store', '_blank')}
                icon={Smartphone}
              >
                Download App
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-slate-800 text-slate-350 hover:bg-slate-950 hover:text-white"
                onClick={() => document.getElementById('benefits')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See Benefits
              </Button>
            </div>
            <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
              <Zap className="w-4 h-4 text-brand-secondary animate-pulse" />
              <span>Available for Android & iOS. Average rating 4.8★</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
