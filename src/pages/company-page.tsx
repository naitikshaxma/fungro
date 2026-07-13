import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { 
  Plus, Minus, ArrowRight, CheckCircle2, ShieldCheck, 
  Video, FileText, Sparkles, Laptop, TrendingUp, HelpCircle, Users, Percent, Wallet
} from 'lucide-react';
import { Button } from '../components/button';
import { Card } from '../components/card';

// FAQ Item Interface
interface FAQItem {
  question: string;
  answer: string;
}

export const CompanyPage: React.FC = () => {
  // Accordion active state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // ROI Calculator states
  const [videoCount, setVideoCount] = useState<number>(5);
  const [articleCount, setArticleCount] = useState<number>(8);
  const [campaignCount, setCampaignCount] = useState<number>(3);

  // ROI Calculation formulas
  const AGENCY_VIDEO_COST = 5000;
  const FUNNGRO_VIDEO_COST = 1200;
  const AGENCY_ARTICLE_COST = 3000;
  const FUNNGRO_ARTICLE_COST = 800;
  const AGENCY_CAMPAIGN_COST = 15000;
  const FUNNGRO_CAMPAIGN_COST = 4000;

  const agencyTotal = (videoCount * AGENCY_VIDEO_COST) + (articleCount * AGENCY_ARTICLE_COST) + (campaignCount * AGENCY_CAMPAIGN_COST);
  const funngroTotal = (videoCount * FUNNGRO_VIDEO_COST) + (articleCount * FUNNGRO_ARTICLE_COST) + (campaignCount * FUNNGRO_CAMPAIGN_COST);
  const savingsTotal = agencyTotal - funngroTotal;
  const savingsPercent = agencyTotal > 0 ? Math.round((savingsTotal / agencyTotal) * 100) : 0;

  // Toggle FAQ
  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqData: FAQItem[] = [
    {
      question: "Is hiring teenagers legal and safe on Funngro?",
      answer: "Yes, 100%. Funngro complies with all child labor and youth employment regulations. Teens on Funngro work on skill-based micro-gigs as freelancers (not formal employment) under parental consent. Every transaction is legally structured, and work is carried out inside our secure platform."
    },
    {
      question: "How is the quality of the work guaranteed?",
      answer: "Funngro assigns experienced industry mentors who review and verify every project before it is submitted to you. In addition, you have final approval over all deliverables and only release payment from our secure escrow once the work meets your exact standards."
    },
    {
      question: "What is the typical turnaround time for projects?",
      answer: "Micro-gigs such as social media graphics, video edits, and content articles are usually completed within 48 to 72 hours. Larger campaigns can take up to a week depending on the complexity of your custom requirements."
    },
    {
      question: "Are there any hidden subscription costs or fees?",
      answer: "No subscription required. Posting projects is completely free. Funngro handles payments securely through an escrow model with a nominal 10% marketplace fee added only when a project is completed successfully."
    }
  ];

  const categories = [
    {
      icon: Video,
      title: "Video & Reel Editing",
      description: "Get highly engaging Instagram reels, TikTok edits, or YouTube shorts optimized for social media trends.",
      rate: "Starting at ₹800/video",
      size: "col-span-1 md:col-span-2"
    },
    {
      icon: FileText,
      title: "Content & Copywriting",
      description: "SEO articles, social caption sets, newsletters, and blog posts written by digitally native writers.",
      rate: "Starting at ₹500/article",
      size: "col-span-1"
    },
    {
      icon: Laptop,
      title: "App & Beta Testing",
      description: "Get immediate usability feedback, bugs logging, and real user reviews from Gen Z testers.",
      rate: "Starting at ₹300/test",
      size: "col-span-1"
    },
    {
      icon: Sparkles,
      title: "Social Media Campaigns",
      description: "Brand promotion, user acquisition, referrals, and localized micro-influencer postings.",
      rate: "Starting at ₹2,500/campaign",
      size: "col-span-1 md:col-span-2"
    }
  ];

  return (
    <div className="bg-brand-lightSurface text-slate-900 min-h-screen pt-20">
      <Helmet>
        <title>Hire Teenlancers for Content, Design & Gigs | Funngro</title>
        <meta name="description" content="Scale your business operations with vetted Teenlancer talent. Save up to 70% on video editing, writing, & marketing with secure escrow payments." />
        <link rel="canonical" href="https://funngro.com/company" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Hire Teenlancers for Content, Design & Gigs | Funngro" />
        <meta property="og:description" content="Scale your business operations with vetted Teenlancer talent. Save up to 70% on video editing, writing, & marketing with secure escrow payments." />
        <meta property="og:image" content="https://funngro.com/assets/og-company.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hire Teenlancers for Content, Design & Gigs | Funngro" />
        <meta name="twitter:description" content="Scale your business operations with vetted Teenlancer talent. Save up to 70% on video editing, writing, & marketing with secure escrow payments." />
        <meta name="twitter:image" content="https://funngro.com/assets/og-company.png" />

        {/* Structured Data (Schema.org JSON-LD) */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Funngro Company Portal",
            "description": "On-demand student freelancer marketplace for content writing, editing, and campaigns.",
            "offers": {
              "@type": "AggregateOffer",
              "priceCurrency": "INR",
              "lowPrice": "500",
              "highPrice": "15000"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "5200"
            }
          })}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-white border-b border-slate-100">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-emerald-50 via-transparent to-transparent opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-semibold rounded-full uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Shark Tank Backed & Secure</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-slate-950 leading-tight">
              Scale Your Business with <span className="text-brand-primary">Teenlancer</span> Talent
            </h1>
            
            <p className="text-slate-600 text-lg md:text-xl leading-relaxed max-w-xl">
              Tap into India's largest network of 70L+ smart Gen Z creators. Get high-quality content, reels editing, and social media campaigns done for <span className="font-semibold text-slate-950">50% less cost</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button 
                variant="primary" 
                size="lg"
                onClick={() => document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' })}
                icon={ArrowRight}
              >
                Hire Teenlancers
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => document.getElementById('roi-calculator')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Estimate ROI Savings
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-4 text-xs text-slate-500 border-t border-slate-100">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-primary" />
                <span>Verified Portfolios</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-primary" />
                <span>Mentor QA Review</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-primary" />
                <span>Safe Escrow Payments</span>
              </div>
            </div>
          </div>

          {/* Interactive Hero Dashboard Mockup */}
          <div className="relative">
            <div className="absolute inset-0 bg-brand-primary/10 blur-[80px] rounded-full -z-10" />
            <Card variant="default" className="shadow-2xl border-slate-150 p-6 md:p-6 space-y-6 bg-white hover:transform-none hover:shadow-2xl">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Active Campaigns</span>
                  <h3 className="text-lg font-bold font-heading text-slate-800">Project Deliverables</h3>
                </div>
                <span className="px-2.5 py-1 bg-emerald-50 text-brand-primary text-xs font-semibold rounded-full">
                  🟢 Live Updates
                </span>
              </div>

              <div className="space-y-4">
                {/* Simulated active task 1 */}
                <div className="p-3 bg-slate-50 rounded-2xl flex justify-between items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
                      VE
                    </div>
                    <div className="text-left">
                      <span className="block text-sm font-semibold text-slate-800">Reels Video Edit</span>
                      <span className="text-xs text-slate-500">Submitted by Akash (17)</span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 bg-white border px-2.5 py-1 rounded-full">
                    Awaiting Review
                  </span>
                </div>

                {/* Simulated active task 2 */}
                <div className="p-3 bg-slate-50 rounded-2xl flex justify-between items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                      CW
                    </div>
                    <div className="text-left">
                      <span className="block text-sm font-semibold text-slate-800">Blog Copywriting</span>
                      <span className="text-xs text-slate-500">Verified by Funngro Mentor</span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-white bg-brand-primary px-2.5 py-1 rounded-full">
                    Approved & Released
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-slate-400 pt-2 border-t border-slate-100">
                <span>Updated 2 minutes ago</span>
                <span className="font-semibold text-brand-primary">5,210 project applications processed today</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Corporate Social Proof Ticker */}
      <section className="bg-slate-50 py-10 overflow-hidden border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Empowering Teams and Scaling Gigs For
          </span>
          <div className="relative w-full overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-slate-50 to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-slate-50 to-transparent z-10" />
            
            <div className="flex whitespace-nowrap gap-16 items-center animate-marquee py-2">
              <span className="font-heading font-bold text-slate-300 text-2xl tracking-wider uppercase">Paytm</span>
              <span className="font-heading font-bold text-slate-300 text-2xl tracking-wider uppercase">Adobe</span>
              <span className="font-heading font-bold text-slate-300 text-2xl tracking-wider uppercase">Zomato</span>
              <span className="font-heading font-bold text-slate-300 text-2xl tracking-wider uppercase">BookMyShow</span>
              <span className="font-heading font-bold text-slate-300 text-2xl tracking-wider uppercase">Milano</span>
              <span className="font-heading font-bold text-slate-300 text-2xl tracking-wider uppercase">Stripe Style</span>
              <span className="font-heading font-bold text-slate-300 text-2xl tracking-wider uppercase">Paytm</span>
              <span className="font-heading font-bold text-slate-300 text-2xl tracking-wider uppercase">Adobe</span>
              <span className="font-heading font-bold text-slate-300 text-2xl tracking-wider uppercase">Zomato</span>
              <span className="font-heading font-bold text-slate-300 text-2xl tracking-wider uppercase">BookMyShow</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid Section */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-950">
            Backed by Numbers, Loved by Brands
          </h2>
          <p className="text-slate-500">
            Our marketplace connects companies with active teenagers seeking to learn and grow their portfolios.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card variant="default" className="text-center space-y-2 p-8" hoverEffect={false}>
            <Users className="w-8 h-8 text-brand-primary mx-auto" />
            <span className="block text-4xl font-heading font-bold text-slate-950">70L+</span>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Active Teenlancers</span>
          </Card>
          <Card variant="default" className="text-center space-y-2 p-8" hoverEffect={false}>
            <CheckCircle2 className="w-8 h-8 text-brand-primary mx-auto" />
            <span className="block text-4xl font-heading font-bold text-slate-950">5,000+</span>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Verified Companies</span>
          </Card>
          <Card variant="default" className="text-center space-y-2 p-8" hoverEffect={false}>
            <Percent className="w-8 h-8 text-brand-primary mx-auto" />
            <span className="block text-4xl font-heading font-bold text-slate-950">50%+</span>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Cost Savings Guaranteed</span>
          </Card>
          <Card variant="default" className="text-center space-y-2 p-8" hoverEffect={false}>
            <Wallet className="w-8 h-8 text-brand-primary mx-auto" />
            <span className="block text-4xl font-heading font-bold text-slate-950">100%</span>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Escrow Protection</span>
          </Card>
        </div>
      </section>

      {/* How Hiring Works Section */}
      <section className="bg-white py-24 border-y border-slate-100" id="how-hiring-works">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-950">
              How Hiring Works on Funngro
            </h2>
            <p className="text-slate-500">
              Get projects completed by vetted talent in 3 simple steps. No contracts, zero complexity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Step 1 */}
            <div className="relative space-y-4 text-left">
              <span className="w-10 h-10 rounded-full bg-brand-primary/10 text-brand-primary font-heading font-bold text-lg flex items-center justify-center">
                1
              </span>
              <h3 className="text-xl font-heading font-bold text-slate-950">Post Your Requirement</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Describe the task (e.g. edit a reel, write an article, test an app) and state your project budget. Posting takes less than 2 minutes.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative space-y-4 text-left">
              <span className="w-10 h-10 rounded-full bg-brand-primary/10 text-brand-primary font-heading font-bold text-lg flex items-center justify-center">
                2
              </span>
              <h3 className="text-xl font-heading font-bold text-slate-950">Shortlist & Approve Applicants</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Receive applications from vetted teenagers. Browse their certified portfolio links and select the best fit for your job.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative space-y-4 text-left">
              <span className="w-10 h-10 rounded-full bg-brand-primary/10 text-brand-primary font-heading font-bold text-lg flex items-center justify-center">
                3
              </span>
              <h3 className="text-xl font-heading font-bold text-slate-950">Quality Verification & Payout</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Work is held in secure escrow. Once submitted, our experienced mentors review deliverables for quality before you approve the payout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Categories Showcase */}
      <section className="py-24 max-w-7xl mx-auto px-6" id="categories">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-950">
            Work That Can Be Done In Gigs
          </h2>
          <p className="text-slate-500">
            Vetted student freelancers excel at digital tasks matching their native social media and tech skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <Card key={index} className={`p-8 flex flex-col justify-between gap-8 ${cat.size}`}>
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-brand-primary border">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-slate-900">{cat.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{cat.description}</p>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                  <span className="text-sm font-semibold text-brand-primary">{cat.rate}</span>
                  <span className="text-xs text-slate-400">Mentor Supervised</span>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Interactive ROI Calculator Widget */}
      <section className="py-24 bg-slate-950 text-white relative overflow-hidden" id="roi-calculator">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="inline-flex items-center gap-1 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-semibold text-xs rounded-full px-3 py-1 uppercase">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>ROI Calculator</span>
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold leading-tight">
              Stop Paying Extravagant Agency Rates
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Compare what standard agencies charge versus hiring certified Teenlancers under professional guidance. Slider handles allow dynamic budget comparisons.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-primary" />
                <span className="text-sm text-slate-300">Average savings rate of 70% per project</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-primary" />
                <span className="text-sm text-slate-300">Scale campaigns up or down with zero contract commitments</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-8">
            <h3 className="text-xl font-heading font-bold text-left">Configure Your Monthly Needs</h3>
            
            <div className="space-y-6 text-left">
              {/* Videos Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <label htmlFor="video-slider" className="font-medium text-slate-350">Videos & Reels / Month</label>
                  <span className="font-bold text-brand-secondary tabular-nums">{videoCount} videos</span>
                </div>
                <input 
                  id="video-slider"
                  type="range" 
                  min="0" 
                  max="30" 
                  value={videoCount} 
                  onChange={(e) => setVideoCount(parseInt(e.target.value))}
                  aria-label="Videos and Reels per Month"
                  className="w-full h-2 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                />
              </div>

              {/* Articles Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <label htmlFor="article-slider" className="font-medium text-slate-300">SEO Articles & Copywriting / Month</label>
                  <span className="font-bold text-brand-secondary tabular-nums">{articleCount} articles</span>
                </div>
                <input 
                  id="article-slider"
                  type="range" 
                  min="0" 
                  max="40" 
                  value={articleCount} 
                  onChange={(e) => setArticleCount(parseInt(e.target.value))}
                  aria-label="Articles and Copywriting per Month"
                  className="w-full h-2 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                />
              </div>

              {/* Marketing Campaigns Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <label htmlFor="campaign-slider" className="font-medium text-slate-300">Micro-Influencer Campaigns / Month</label>
                  <span className="font-bold text-brand-secondary tabular-nums">{campaignCount} campaigns</span>
                </div>
                <input 
                  id="campaign-slider"
                  type="range" 
                  min="0" 
                  max="10" 
                  value={campaignCount} 
                  onChange={(e) => setCampaignCount(parseInt(e.target.value))}
                  aria-label="Micro-Influencer Campaigns per Month"
                  className="w-full h-2 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                />
              </div>
            </div>

            {/* Calculations Breakdown */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-800 text-left">
              <div>
                <span className="text-xs text-slate-450 block uppercase font-semibold">Standard Agency Cost</span>
                <span className="text-lg font-bold text-slate-300 line-through tabular-nums">₹{agencyTotal.toLocaleString('en-IN')}</span>
              </div>
              <div>
                <span className="text-xs text-brand-secondary block uppercase font-semibold">Funngro Cost</span>
                <span className="text-xl font-heading font-extrabold text-brand-secondary tabular-nums">₹{funngroTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="p-4 bg-brand-primary/10 border border-brand-primary/20 rounded-2xl flex justify-between items-center gap-4 text-left">
              <div>
                <span className="text-xs text-brand-primary block uppercase font-bold tracking-wider">Estimated Monthly Savings</span>
                <span className="text-2xl font-heading font-extrabold text-brand-primary tabular-nums">
                  ₹{savingsTotal.toLocaleString('en-IN')}
                </span>
              </div>
              <span className="px-3 py-1.5 bg-brand-primary text-white text-xs font-bold rounded-full tabular-nums">
                Saved {savingsPercent}%
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Accessible FAQ Accordion Section */}
      <section className="py-24 max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <HelpCircle className="w-8 h-8 text-brand-primary mx-auto" />
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-950">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500">
            Everything you need to know about safety, payouts, quality reviews, and legality.
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div 
                key={index} 
                className="border border-slate-200 rounded-2xl bg-white overflow-hidden transition-all duration-300 shadow-sm"
              >
                <button
                  id={`faq-btn-${index}`}
                  onClick={() => toggleFaq(index)}
                  className="w-full p-6 text-left flex justify-between items-center gap-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/50"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="font-heading font-bold text-slate-900 md:text-lg">{faq.question}</span>
                  <span className={`p-1.5 rounded-full bg-slate-50 border transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    {isOpen ? <Minus className="w-4 h-4 text-slate-500" /> : <Plus className="w-4 h-4 text-slate-500" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-btn-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-0 text-slate-600 text-sm leading-relaxed border-t border-slate-50 mt-1">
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

      {/* Final Call to Action Block */}
      <section className="max-w-7xl mx-auto px-6 pb-24" id="cta-section">
        <div className="bg-brand-primary rounded-[32px] p-8 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          {/* Subtle details */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,var(--tw-gradient-stops))] from-emerald-600 via-transparent to-transparent opacity-60 pointer-events-none" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto space-y-8 relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold leading-tight">
              Ready to Accelerate Your Gigs & Scale Operations?
            </h2>
            <p className="text-emerald-100 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              Post your project requirements for free today. Access millions of student workers and secure deliverables via verified mentors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => window.open('https://funngro.com/register-business', '_blank')}
                icon={ArrowRight}
              >
                Get Started (Free)
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-emerald-350 text-white hover:bg-emerald-600/30"
                onClick={() => document.getElementById('how-hiring-works')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Learn More First
              </Button>
            </div>
            <span className="block text-xs text-emerald-150">
              No registration or setup costs. Pay only when work is approved.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
