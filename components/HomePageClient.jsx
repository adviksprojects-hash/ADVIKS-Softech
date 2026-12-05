'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ClientTrustStrip from '@/components/ClientTrustStrip';
import InfiniteMarquee from '@/components/InfiniteMarquee';
import CapabilitiesBento from '@/components/CapabilitiesBento';
import ProductsProvidedSection from '@/components/ProductsProvidedSection';
import EnterpriseSystemsSection from '@/components/EnterpriseSystemsSection';
import OurWorkShowcase from '@/components/OurWorkShowcase';
import GrowthFunnelMatrix from '@/components/GrowthFunnelMatrix';
import FunnelComparisonToggle from '@/components/FunnelComparisonToggle';
import EngagementModels from '@/components/EngagementModels';
import AgencyComparisonCard from '@/components/AgencyComparisonCard';
import { INITIAL_WEBSITE_PROJECTS } from '@/lib/showcaseData';
import { useLanguage } from '@/context/LanguageContext';
import {
  Code2,
  Cloud,
  Layers,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Search,
  Target,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Zap,
} from 'lucide-react';

export default function HomePageClient() {
  const { t } = useLanguage();

  const itServices = [
    {
      icon: Code2,
      title: 'Custom Web & Business Platforms',
      desc: 'Fast, reliable platforms built for multi-branch operations, role-based workflows, and smooth business integration.',
      badge: 'Core Solutions',
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      desc: 'iOS and Android business applications built for dependable offline use, security, and smooth daily workflows.',
      badge: 'Mobile First',
    },
    {
      icon: Cloud,
      title: 'Cloud Operations & Reliability',
      desc: 'Managed business environments configured for continuous availability, data safety, and smooth scaling.',
      badge: 'Cloud & Scale',
    },
    {
      icon: ShieldCheck,
      title: 'Website Revamps & Speed Audits',
      desc: 'Complete website modernizations, usability improvements, loading speed acceleration, and conversion upgrades for existing sites.',
      badge: 'Site Revamps',
    },
  ];

  const marketingServices = [
    {
      icon: Target,
      title: 'Performance Marketing (PPC & ROAS)',
      desc: 'High-ROI Google Search, Meta Advantage+ Ads, and LinkedIn campaigns engineered with strict cost control and ROAS optimization.',
      badge: '4.6x+ Target ROAS',
    },
    {
      icon: Search,
      title: 'Search Visibility & SEO Dominance',
      desc: 'Page speed optimization, structured search setup, and authoritative strategies to rank #1 on high-intent customer queries.',
      badge: 'Organic Search',
    },
    {
      icon: TrendingUp,
      title: 'Conversion Rate Optimization (CRO)',
      desc: 'Frictionless landing page copywriting, interactive checkout journeys, and split-testing that turns visitors into buyers.',
      badge: 'Funnel CRO',
    },
    {
      icon: BarChart3,
      title: 'Revenue Analytics & Growth Systems',
      desc: 'Unified reporting dashboards, attribution tracking, WhatsApp workflows, and automated CRM lead routing.',
      badge: 'Analytics',
    },
  ];

  const stats = [
    { label: t('home.stats.platforms', 'Production Platforms'), value: `${INITIAL_WEBSITE_PROJECTS.length}+ Active` },
    { label: t('home.stats.roas', 'Average Client ROAS'), value: '4.6x' },
    { label: t('home.stats.retention', 'Client Retention Rate'), value: '98.8%' },
  ];

  const whyAdviksPoints = [
    {
      title: 'Zero Gap Between Product & Growth',
      desc: 'Most software teams don’t understand marketing, and marketing firms can’t build custom software. ADVIKS bridges both under one roof.',
    },
    {
      title: 'Speed-Optimized Digital Funnels',
      desc: 'Our team builds landing pages that open instantly, directly boosting ad quality scores and lowering your cost per lead.',
    },
    {
      title: 'Dedicated Client Portal',
      desc: 'Monitor tasks, milestone progress, invoices, and support tickets in real-time from your private client dashboard.',
    },
    {
      title: 'Measurable ROI & Transparent Billing',
      desc: 'Transparent milestones, bank transfer billing with instant downloadable invoices, and weekly performance reporting.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#475569]">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-12 pb-14 md:pt-8 md:pb-16 border-b border-[#E2E8F0] hero-mesh-glow" aria-label="Hero Introduction">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-xs font-bold text-[#0A224E] mb-8 shadow-xs animate-pulse-subtle">
              <span className="w-2 h-2 rounded-full bg-[#FF8800] animate-pulse" />
              <span>{t('home.hero.badge', 'ADVIKS Softech')}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight max-w-5xl mx-auto leading-[1.08] text-[#0A224E]">
              <span className="text-gradient-engineering">{t('home.hero.titleLine1', 'Engineering Scalable Tech.')}</span>
              <br className="hidden sm:inline" />
              <span className="text-gradient-growth"> {t('home.hero.titleLine2', 'Accelerating Market Growth.')}</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-base sm:text-lg lg:text-xl text-[#475569] max-w-3xl mx-auto leading-relaxed">
              {t(
                'home.hero.subtitle',
                'We build mission-critical enterprise software, reliable business platforms, and high-converting performance marketing funnels designed to scale revenue.'
              )}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#FF8800] hover:opacity-95 text-white font-bold shadow-md shadow-orange-500/20 transition-all hover:scale-105 flex items-center justify-center gap-2 text-sm"
              >
                <span>{t('home.hero.primaryCta', 'Book Strategy Consultation Call')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/portfolio"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#0A224E] font-bold border border-[#E2E8F0] shadow-2xs transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <span>{t('home.hero.secondaryCta', 'Explore Our Work')}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>

            {/* Solution Pillars Strip */}
            <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm flex items-center gap-3.5 hover:shadow-md transition-all">
                <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#0062E6] flex items-center justify-center shrink-0 border border-blue-100">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0A224E]">{t('home.hero.pillar1Title', 'Mission-Critical Software')}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{t('home.hero.pillar1Desc', 'Cloud ERP, POS & Multi-Branch Platforms')}</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm flex items-center gap-3.5 hover:shadow-md transition-all">
                <div className="w-11 h-11 rounded-xl bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center shrink-0 border border-orange-100">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0A224E]">{t('home.hero.pillar2Title', 'Performance Marketing')}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{t('home.hero.pillar2Desc', '4.6x+ Target ROAS & High-Intent Funnels')}</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm flex items-center gap-3.5 hover:shadow-md transition-all">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0A224E]">{t('home.hero.pillar3Title', 'Website Speed & Revamps')}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{t('home.hero.pillar3Desc', 'Sub-Second Modernization & Audits')}</div>
                </div>
              </div>
            </div>

            {/* Stats strip (3 clean columns — Core Pod Architects / 8 Officers removed) */}
            <div className="mt-16 pt-10 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {stats.map((stat, i) => (
                <div key={i} className="text-center group cursor-default">
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#0A224E] tracking-tight group-hover:text-[#0062E6] group-hover:scale-105 transition-all">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-500 mt-1 font-semibold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <ClientTrustStrip />
          </div>
        </section>

        <InfiniteMarquee />
        <CapabilitiesBento />
        <ProductsProvidedSection />
        <EnterpriseSystemsSection />
        <OurWorkShowcase />

        {/* PILLAR 1: BUSINESS SOFTWARE & DIGITAL SOLUTIONS */}
        <section className="py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]" aria-labelledby="pillar1-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EFF6FF] border border-blue-200 text-[11px] font-extrabold text-[#0062E6] uppercase tracking-wider mb-3">
                  <Zap className="w-3.5 h-3.5" />
                  <span>{t('home.pillar1.badge', 'Pillar 01 • Software & Digital Systems')}</span>
                </div>
                <h2 id="pillar1-heading" className="text-3xl sm:text-4xl font-extrabold text-[#0A224E] tracking-tight">
                  {t('home.pillar1.title', 'Next-Gen IT, Cloud & AI Solutions')}
                </h2>
                <p className="mt-3 text-[#475569] text-sm sm:text-base max-w-2xl">
                  {t(
                    'home.pillar1.subtitle',
                    'Business-grade software systems crafted with reliable performance, seamless automation, and smart workflows.'
                  )}
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0062E6] hover:text-[#0A224E] transition-colors"
              >
                <span>{t('home.pillar1.viewAll', 'View All Services')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {itServices.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={index}
                    className="p-8 rounded-2xl border border-[#E2E8F0] bg-white shadow-xs hover:shadow-xl hover:border-[#0062E6]/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-blue-200 text-[#0062E6] flex items-center justify-center">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#0062E6] border border-blue-200">
                          {service.badge}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#0A224E]">{service.title}</h3>
                      <p className="mt-3 text-sm text-[#475569] leading-relaxed">{service.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* PILLAR 2: DIGITAL MARKETING & REVENUE GROWTH */}
        <section className="py-20 bg-white border-b border-[#E2E8F0]" aria-labelledby="pillar2-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FFF7ED] border border-orange-200 text-[11px] font-extrabold text-[#EA580C] uppercase tracking-wider mb-3">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{t('home.pillar2.badge', 'Pillar 02 • Growth & Digital Marketing')}</span>
                </div>
                <h2 id="pillar2-heading" className="text-3xl sm:text-4xl font-extrabold text-[#0A224E] tracking-tight">
                  {t('home.pillar2.title', 'Data-Driven Revenue Acceleration')}
                </h2>
                <p className="mt-3 text-[#475569] text-sm sm:text-base max-w-2xl">
                  {t(
                    'home.pillar2.subtitle',
                    'Targeted ad campaigns, conversion rate optimization, and SEO funnels that turn searchers into long-term enterprise clients.'
                  )}
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#EA580C] hover:text-[#0A224E] transition-colors"
              >
                <span>{t('home.pillar1.viewAll', 'View All Services')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {marketingServices.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={index}
                    className="p-8 rounded-2xl border border-orange-200/60 bg-white shadow-xs hover:shadow-xl hover:border-[#EA580C]/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-xl bg-[#FFF7ED] border border-orange-200 text-[#EA580C] flex items-center justify-center">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFF7ED] text-[#EA580C] border border-orange-200">
                          {service.badge}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#0A224E]">{service.title}</h3>
                      <p className="mt-3 text-sm text-[#475569] leading-relaxed">{service.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mb-16">
              <div className="text-center max-w-3xl mx-auto mb-10">
                <span className="text-xs font-bold text-[#0062E6] uppercase tracking-widest">
                  Our Acquisition Methodology
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A224E] mt-1">
                  The 4-Stage Full-Funnel Growth Framework
                </h3>
                <p className="text-sm text-[#475569] mt-2">
                  See how we systematically eliminate ad leakage and transform anonymous clicks into recurring revenue.
                </p>
              </div>
              <GrowthFunnelMatrix />
            </div>

            <FunnelComparisonToggle />
          </div>
        </section>

        <EngagementModels />

        {/* WHY ADVIKS */}
        <section className="py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]" aria-labelledby="why-adviks-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold tracking-widest text-[#0062E6] uppercase">
                {t('home.why.badge', 'The ADVIKS Advantage')}
              </span>
              <h2 id="why-adviks-heading" className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0A224E] tracking-tight">
                {t('home.why.title', 'Why Industry Leaders Choose ADVIKS')}
              </h2>
              <p className="mt-4 text-[#475569] text-sm sm:text-base">
                {t(
                  'home.why.subtitle',
                  'Eliminate the friction of managing separate software vendors and marketing agencies. We connect digital quality directly with bottom-line revenue.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {whyAdviksPoints.map((item, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-2xl border border-[#E2E8F0] bg-white shadow-xs space-y-4 hover:shadow-md hover:border-slate-300 transition-all hover:-translate-y-1"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-blue-200 flex items-center justify-center text-[#0062E6] font-bold text-sm">
                      0{idx + 1}
                    </div>
                    <h3 className="text-lg font-bold text-[#0A224E]">{item.title}</h3>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed pl-13">{item.desc}</p>
                </div>
              ))}
            </div>

            <AgencyComparisonCard />
          </div>
        </section>

        {/* CLIENT PORTAL TRANSPARENCY SECTION */}
        <section className="py-20 bg-white border-b border-[#E2E8F0]" aria-labelledby="portal-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-bold tracking-widest text-[#0062E6] uppercase">
                  {t('home.portal.badge', 'Client-First Delivery')}
                </span>
                <h2 id="portal-heading" className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0A224E] tracking-tight">
                  {t('home.portal.title', 'Transparent Progress Tracking With Our Dedicated Client Portal')}
                </h2>
                <p className="mt-4 text-[#475569] text-sm sm:text-base leading-relaxed">
                  {t(
                    'home.portal.desc',
                    'No hidden work, no ghosting, no ambiguous invoices. Every client receives private dashboard credentials to monitor real-time progress, verify milestone deliverables, and access official downloadable GST invoices with NEFT/RTGS bank transfer tracking.'
                  )}
                </p>

                <div className="mt-8 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-[#0A224E] font-bold">
                    <CheckCircle2 className="w-5 h-5 text-[#0062E6]" />
                    <span>Real-time project progress &amp; milestone updates</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#0A224E] font-bold">
                    <CheckCircle2 className="w-5 h-5 text-[#0062E6]" />
                    <span>Bank transfer details &amp; UTR payment reconciliation</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#0A224E] font-bold">
                    <CheckCircle2 className="w-5 h-5 text-[#0062E6]" />
                    <span>Direct priority support desk with dedicated project leads</span>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A224E] hover:bg-[#0062E6] text-white text-xs font-bold transition-all shadow-xs"
                  >
                    <span>{t('home.portal.cta', 'Open Client Portal')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="p-6 sm:p-8 rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-md space-y-5">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="text-xs font-mono font-bold text-slate-500 ml-2">
                      portal.advikssoftech.com
                    </span>
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 border border-emerald-200">
                    Live Client Sync
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#0A224E]">VyaparStock ERP Phase 3</span>
                    <span className="text-[#0062E6]">68% Completed</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-[#0062E6] h-full rounded-full w-[68%]" />
                  </div>
                  <div className="text-[11px] text-slate-500 flex justify-between pt-1">
                    <span>Lead: Vivek Pawar</span>
                    <span>Target: Nov 25, 2026</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#0A224E]">Pending Milestone Invoice #089</span>
                    <span className="text-[#EA580C] font-mono">₹1,50,000</span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Official HDFC Bank NEFT / RTGS Transfer Details attached with verified beneficiary.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="py-20 bg-gradient-to-r from-[#EFF6FF] via-white to-[#FFF7ED] border-b border-[#E2E8F0]" aria-label="Call to Action">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-5xl font-black text-[#0A224E] tracking-tight max-w-3xl mx-auto">
              {t('home.cta.title', 'Ready to Build Scalable Software or Accelerate Customer Acquisition?')}
            </h2>
            <p className="mt-4 text-[#475569] text-base max-w-2xl mx-auto leading-relaxed">
              {t(
                'home.cta.subtitle',
                'Partner with a team that combines deep digital product expertise with proven performance marketing power.'
              )}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#FF8800] hover:opacity-95 text-white font-bold shadow-md shadow-orange-500/20 transition-all hover:scale-105 flex items-center justify-center gap-2 text-sm"
              >
                <span>{t('home.cta.primary', 'Request Project Proposal')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-[#0A224E] font-bold border border-[#E2E8F0] hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <span>{t('home.cta.secondary', 'Explore Capabilities')}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
