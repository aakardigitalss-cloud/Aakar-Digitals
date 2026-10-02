import React, { useState } from 'react';
import {
  ExternalLink,
  ArrowRight,
  Eye,
  Sparkles,
  Layers,
  Lock,
  LayoutDashboard,
  ShieldAlert,
  Database,
  CreditCard,
  Calendar,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { ProjectItem } from '../types';

import restaurantImg from '../assets/images/portfolio_restaurant_1789285468584.jpg';
import healthcareImg from '../assets/images/portfolio_healthcare_1789285490565.jpg';
import realEstateImg from '../assets/images/portfolio_realestate_1789285511565.jpg';
import ecommerceImg from '../assets/images/portfolio_ecommerce_1789285530784.jpg';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenQuoteModal: () => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({
  onSelectProject,
  onOpenQuoteModal,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeHubStep, setActiveHubStep] = useState<number>(0);

  const hubSteps = [
    {
      step: '01',
      name: 'Public Website',
      title: 'High-Converting Commercial Frontend',
      desc: 'Engaging brand story, interactive service offerings, client lead capture, and instant scheduling hooks.',
      icon: Layers,
      features: ['SEO-optimized landing pages', 'Real-time booking inquiry', 'WhatsApp & call routing', 'Mobile-first fluid design'],
    },
    {
      step: '02',
      name: 'Customer Portal',
      title: 'Secure Authentication & Account Area',
      desc: 'Frictionless customer registration, login with session security, password management, and verified profile data.',
      icon: Lock,
      features: ['Email & OTP authentication', 'Encrypted credentials', 'User profile management', 'Self-service password resets'],
    },
    {
      step: '03',
      name: 'Customer Dashboard',
      title: 'Self-Service Booking & Invoicing',
      desc: 'Clients view confirmed appointments, past service records, download PDF invoices, and process secure payments.',
      icon: LayoutDashboard,
      features: ['Live appointment calendar', 'Razorpay/Stripe checkout', 'Invoice download archive', 'Direct support ticket trigger'],
    },
    {
      step: '04',
      name: 'Admin Panel',
      title: 'Internal Operations & Management Console',
      desc: 'Full administrative control over customer inquiries, team scheduling, financial analytics, and database records.',
      icon: Users,
      features: ['Customer CRM records', 'Appointment schedule control', 'Role-based access permissions', 'Database query search & export'],
    },
  ];

  const showcaseProjects: (ProjectItem & { image: string; tagDetail: string })[] = [
    {
      id: 'restaurant',
      name: 'Restaurant Website',
      industry: 'Restaurants & Hospitality',
      country: 'India',
      badge: 'CONCEPT PROJECT',
      tagDetail: 'Modern • Engaging',
      accentColor: '#FF5A1F',
      description:
        'A full-experience dining and reservation website featuring interactive menus, chef highlights, table booking integration, and mobile ordering flows.',
      technologies: ['React', 'Next.js', 'Tailwind CSS', 'Table Booking API'],
      keyFeatures: [
        'Interactive culinary menu filter',
        'Direct WhatsApp table reservation',
        'Mobile-optimized ordering flow',
        'Integrated Google Maps & operating hours',
      ],
      image: restaurantImg,
    },
    {
      id: 'healthcare',
      name: 'Healthcare Website',
      industry: 'Healthcare & Clinics',
      country: 'India / Global',
      badge: 'CONCEPT PROJECT',
      tagDetail: 'Clean • Professional',
      accentColor: '#0284C7',
      description:
        'A patient-first clinic platform designed to simplify appointment scheduling, doctor profiles, and clear service explanations with zero friction.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Appointment Calendar API'],
      keyFeatures: [
        'Direct doctor schedule booking',
        'Department & treatment guides',
        'Patient review & FAQ library',
        'Fast emergency contact triggers',
      ],
      image: healthcareImg,
    },
    {
      id: 'realestate',
      name: 'Real Estate Website',
      industry: 'Real Estate & Properties',
      country: 'India / UAE',
      badge: 'CONCEPT PROJECT',
      tagDetail: 'Feature-Rich • Scalable',
      accentColor: '#10B981',
      description:
        'A luxury property showcase website featuring filterable residential listings, virtual architectural previews, brochure downloads, and broker inquiries.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Map Coordinates API'],
      keyFeatures: [
        'Filter by budget, location & bedrooms',
        'High-resolution floor plan modals',
        'Direct agent WhatsApp connect',
        'Mortgage & EMI calculator tools',
      ],
      image: realEstateImg,
    },
    {
      id: 'ecommerce',
      name: 'E-Commerce Website',
      industry: 'E-commerce & Boutiques',
      country: 'Global',
      badge: 'CONCEPT PROJECT',
      tagDetail: 'Modern • High Converting',
      accentColor: '#8B5CF6',
      description:
        'A high-conversion boutique store with curated product lookbooks, quick-cart sliders, Razorpay/Stripe payment gateway integration, and stock badges.',
      technologies: ['React', 'Next.js', 'Tailwind CSS', 'Payment Gateway API'],
      keyFeatures: [
        'Instant variant & size selection',
        'One-click WhatsApp purchase',
        'Automated order confirmation emails',
        'Ultra-fast mobile checkout pipeline',
      ],
      image: ecommerceImg,
    },
  ];

  const categories = ['All', 'Business', 'E-commerce', 'Landing Page', 'Web App'];

  const filteredProjects =
    activeCategory === 'All'
      ? showcaseProjects
      : showcaseProjects.filter((p) => {
          if (activeCategory === 'E-commerce') return p.industry.includes('E-commerce');
          if (activeCategory === 'Business') return !p.industry.includes('E-commerce');
          return true;
        });

  return (
    <section id="work" className="py-20 md:py-28 bg-[#FAF9F6] border-b border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-2">
              OUR WORK & CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12]">
              Real Ideas.{' '}
              <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-1">
                Real
              </span>
              <span className="text-[#FF5A1F] font-heading font-extrabold">Results.</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg md:text-xl text-zinc-600 font-sans max-w-2xl font-normal leading-[1.65]">
              Explore websites and custom digital applications designed and engineered by Aakar Digital.
            </p>
          </div>

          <div className="text-left sm:text-right">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-mono font-semibold text-xs mb-1">
              Verified Concept Projects
            </span>
            <p className="text-xs text-zinc-500 font-normal">
              Demonstrating our production standard while client work progresses.
            </p>
          </div>
        </div>

        {/* SECTION 11: Dedicated Custom Web Application Concept — Aakar Business Hub */}
        <div className="mb-16 rounded-2xl bg-[#111111] text-white p-7 sm:p-10 border border-zinc-800 shadow-2xl relative overflow-hidden">
          {/* Subtle warm glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF5A1F]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            {/* Top Eyebrows */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#FF5A1F] text-white font-mono text-xs font-bold tracking-wider uppercase">
                  CONCEPT PROJECT · CUSTOM WEB APPLICATION
                </span>
              </div>
              <span className="text-xs text-zinc-400 font-mono">
                Demonstrating Full-Stack Platform Engineering
              </span>
            </div>

            {/* Title & Core Proposition */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                  Aakar Business Hub <br />
                  <span className="text-[#FF5A1F]">Bespoke Digital Operations Platform</span>
                </h3>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
                  A comprehensive custom web application engineered to show how Aakar builds beyond ordinary
                  informational websites: integrating customer portals, automated booking workflows, payment
                  pipelines, and an administrative control panel into one unified system.
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {['React / Next.js', 'PostgreSQL Database', 'Auth & Roles', 'Payment Gateway', 'Admin CRM', 'RESTful APIs'].map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-700/80 text-xs font-mono text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Architecture Interactive Progression (Public Website → Customer Portal → Dashboard → Admin Panel) */}
              <div className="lg:col-span-6 bg-zinc-900/90 rounded-2xl p-6 border border-zinc-800 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF5A1F]">
                    System Architecture Flow:
                  </span>
                  <span className="text-xs text-zinc-400 font-mono">Step {activeHubStep + 1} of 4</span>
                </div>

                {/* Stepper Tabs - Fixed Issue 12: removed truncate so tab text never clips */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {hubSteps.map((s, idx) => (
                    <button
                      key={s.step}
                      onClick={() => setActiveHubStep(idx)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-bold text-center transition-all cursor-pointer min-h-[44px] flex flex-col justify-center ${
                        activeHubStep === idx
                          ? 'bg-[#FF5A1F] text-white shadow-xs'
                          : 'bg-zinc-800/80 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <span className="block text-xs font-mono opacity-80">{s.step}</span>
                      <span className="block leading-snug break-words">{s.name}</span>
                    </button>
                  ))}
                </div>

                {/* Step Detail Card */}
                <div className="bg-black/40 rounded-xl p-5 border border-zinc-800/80 space-y-3">
                  <div className="flex items-center gap-3">
                    {React.createElement(hubSteps[activeHubStep].icon, {
                      className: 'w-5 h-5 text-[#FF5A1F]',
                    })}
                    <h4 className="text-base font-bold text-white">
                      {hubSteps[activeHubStep].title}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                    {hubSteps[activeHubStep].desc}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-zinc-800">
                    {hubSteps[activeHubStep].features.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5A1F] flex-shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Disclaimer & CTA */}
            <div className="pt-6 border-t border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
                <span>
                  Official Concept Model — demonstrates what we build under our <strong>Custom (₹29,999+)</strong> tier.
                </span>
              </div>
              <button
                onClick={onOpenQuoteModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5A1F] hover:bg-[#e04a12] text-white font-bold text-xs transition-all self-start sm:self-auto cursor-pointer"
              >
                <span>Inquire About Custom Applications</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter for Website Showcase */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 block mb-1">
              Website Showcase Gallery
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[#111111]">
              Industry Website Concepts
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#FF5A1F] text-white shadow-xs'
                    : 'bg-white text-zinc-700 hover:text-zinc-900 border border-zinc-200 hover:border-zinc-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Large Website Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`portfolio-item-${project.id}`}
              className="bg-white rounded-3xl overflow-hidden border border-zinc-200/90 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col group"
            >
              {/* Image Preview Container */}
              <div className="relative overflow-hidden bg-zinc-100 aspect-16/10">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />

                {/* Badge Overlay */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-md bg-black/75 backdrop-blur-md text-white font-mono text-xs font-bold tracking-wider uppercase border border-white/20">
                    {project.badge}
                  </span>
                </div>

                {/* Quick View Button on Hover */}
                <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="px-4 py-2 rounded-full bg-white text-zinc-900 font-bold text-xs shadow-md flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#FF5A1F]" />
                    <span>View Specifications</span>
                  </button>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#111111] group-hover:text-[#FF5A1F] transition-colors">
                      {project.name}
                    </h3>
                    <span className="text-xs font-semibold text-zinc-500">
                      {project.tagDetail}
                    </span>
                  </div>

                  <p className="text-sm text-zinc-600 leading-relaxed font-normal mb-4">
                    {project.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-medium px-2.5 py-0.5 rounded bg-zinc-100 text-zinc-700 font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-bold text-zinc-900 group-hover:text-[#FF5A1F] flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>View Concept Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={onOpenQuoteModal}
                    className="text-xs font-bold text-[#FF5A1F] hover:underline cursor-pointer"
                  >
                    Build Similar →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Centered CTA */}
        <div className="mt-14 text-center">
          <button
            onClick={onOpenQuoteModal}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-zinc-50 border border-zinc-300 text-xs sm:text-sm font-bold text-[#111111] hover:text-[#FF5A1F] transition-all shadow-2xs cursor-pointer"
          >
            <span>Have a Specific Project Idea? Talk to Us</span>
            <ArrowRight className="w-4 h-4 text-[#FF5A1F]" />
          </button>
        </div>
      </div>
    </section>
  );
};
