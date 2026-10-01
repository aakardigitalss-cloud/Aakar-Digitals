import React, { useState } from 'react';
import { ExternalLink, ArrowRight, Eye, Sparkles } from 'lucide-react';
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
        {/* Section Header (matches reference design) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-2">
              OUR WORK
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-[-0.03em] leading-[1.12]">
              Real Ideas. <span className="text-[#FF5A1F]">Real Results.</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg md:text-xl text-zinc-600 max-w-2xl font-normal leading-[1.65]">
              Take a look at some of the websites we've built for businesses like yours.
            </p>
          </div>

          <div className="text-left sm:text-right">
            <span className="inline-block px-3 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-800 font-semibold text-xs mb-1">
              Verified Concept Projects
            </span>
            <p className="text-[11px] text-zinc-500 font-normal">
              Demonstrating our production standard while client work progresses.
            </p>
          </div>
        </div>

        {/* Filter Pills (matches reference design) */}
        <div className="flex flex-wrap gap-2 mb-10">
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

        {/* 4 Large Website Showcase Cards (as seen in reference layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`portfolio-item-${project.id}`}
              className="bg-white rounded-2xl overflow-hidden border border-zinc-200/90 hover:border-zinc-300 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Large Website Preview Banner */}
              <div
                className="relative overflow-hidden cursor-pointer"
                onClick={() => onSelectProject(project)}
              >
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-56 sm:h-64 object-cover transform transition-transform duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />

                {/* Badge Overlay */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-md bg-black/70 backdrop-blur-md text-white font-mono text-[10px] font-bold tracking-wider uppercase border border-white/20">
                    {project.badge}
                  </span>
                </div>

                {/* Quick View Button on Hover */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="px-4 py-2 rounded-full bg-white text-zinc-900 font-bold text-xs shadow-md flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-[#FF5A1F]" />
                    <span>View Specifications</span>
                  </button>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="text-xl font-bold text-[#111111] group-hover:text-[#FF5A1F] transition-colors">
                      {project.name}
                    </h3>
                    <span className="text-xs font-semibold text-zinc-500">
                      {project.tagDetail}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-zinc-100 text-zinc-700 font-mono"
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
                    className="text-xs font-bold text-[#FF5A1F] hover:underline"
                  >
                    Build Similar →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Centered CTA (from reference image) */}
        <div className="mt-12 text-center">
          <button
            onClick={onOpenQuoteModal}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-zinc-50 border border-zinc-300 text-xs sm:text-sm font-bold text-[#111111] hover:text-[#FF5A1F] transition-all shadow-2xs cursor-pointer"
          >
            <span>View All Work & Case Studies</span>
            <ArrowRight className="w-4 h-4 text-[#FF5A1F]" />
          </button>
        </div>
      </div>
    </section>
  );
};
