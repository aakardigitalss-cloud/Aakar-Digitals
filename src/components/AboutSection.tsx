import React, { useState } from 'react';
import { ArrowRight, Globe, Check, ChevronRight, Users, Sparkles, HeartHandshake, ShieldCheck, Laptop, Lightbulb } from 'lucide-react';
import { BRAND_DATA } from '../data/content';

interface AboutSectionProps {
  onOpenQuoteModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenQuoteModal }) => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const keyPrinciples = [
    {
      title: 'Client Focused',
      description:
        'We design and build websites around your actual business goals, audience expectations, and operational needs—not generic templates.',
      icon: Users,
    },
    {
      title: 'Modern Technology',
      description:
        'We use current, dependable frameworks like React, Next.js, and Tailwind CSS to guarantee speed, responsiveness, and clean code.',
      icon: Laptop,
    },
    {
      title: 'Transparent Process',
      description:
        'You always know what stage your project is at through our 10-step roadmap from Discovery to Deployment with clear milestones.',
      icon: ShieldCheck,
    },
    {
      title: 'Long-Term Support',
      description:
        'Our involvement continues after your website goes live, providing maintenance, updates, and improvements so your site stays reliable.',
      icon: HeartHandshake,
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Aakar Digital</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight leading-tight mb-4">
            Giving Your Ideas a <span className="text-[#FF5A1F]">Digital Form.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#6B6B6B] leading-relaxed">
            The word <span className="font-semibold text-zinc-900">“Aakar”</span> means form, shape,
            or appearance. That is exactly what we do: we take a business idea and give it a clear,
            professional, working digital form.
          </p>
        </div>

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Verbatim Narrative from Document */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-[#111111]">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-zinc-200/90 shadow-2xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#FF5A1F] uppercase tracking-wider">
                <Globe className="w-4 h-4" />
                <span>Kataka, Odisha → International Reach</span>
              </div>
              <p className="text-base sm:text-lg text-zinc-800 leading-relaxed">
                Aakar Digital is a web development agency based in{' '}
                <strong className="text-zinc-950 font-bold">Kataka, Odisha, India</strong>, working
                with clients across the{' '}
                <span className="font-medium text-zinc-900">
                  USA, UK, Canada, Australia, Europe, the Middle East, and beyond
                </span>
                .
              </p>
              <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
                We design and build custom websites for small and medium-sized businesses, startups,
                entrepreneurs, and professional service providers. Whether a client is replacing an
                outdated website or starting completely from zero, our approach stays the same:
                <span className="font-semibold text-zinc-900">
                  {' '}
                  understand the business first, then design and build a website around it.
                </span>
              </p>
            </div>

            {/* AI-Assisted Workflow Clarification */}
            <div className="bg-[#FFF0E8]/70 border border-orange-200 rounded-2xl p-6 sm:p-7 relative overflow-hidden">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#FF5A1F] text-white flex-shrink-0 mt-1">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-base sm:text-lg font-bold text-zinc-900">
                    Modern AI-Assisted Acceleration with Human Quality Control
                  </h4>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    To work efficiently, our team uses AI-assisted development tools such as{' '}
                    <span className="font-semibold text-zinc-900">Google AI Studio</span> and{' '}
                    <span className="font-semibold text-zinc-900">Antigravity</span> alongside
                    modern development technologies. These tools help us move faster and explore
                    ideas more efficiently, but every strategic decision, design choice, and line of
                    final code is reviewed by our team before a website reaches a client.
                  </p>
                  <p className="text-sm font-bold text-[#FF5A1F] pt-1">
                    AI supports our workflow. It does not replace our expertise.
                  </p>
                </div>
              </div>
            </div>

            {/* Core Client Relationship Value */}
            <div className="p-6 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs">
              <p className="text-sm sm:text-base text-zinc-800 italic leading-relaxed">
                “Clients work with Aakar Digital because they want a website that is built properly,
                tested thoroughly, and supported after launch, not just delivered and forgotten.”
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-100">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-zinc-500">Target Audience:</span>
                  <span className="text-xs font-bold text-zinc-900">
                    SMBs • Startups • Independent Pros
                  </span>
                </div>
                <button
                  onClick={onOpenQuoteModal}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5A1F] hover:text-[#e04a12]"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Team Showcase Card & Interactive Accordion */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Visual Studio / Team Atmosphere Graphic */}
            <div className="relative rounded-2xl overflow-hidden bg-zinc-900 text-white p-6 sm:p-7 shadow-xl border border-zinc-800">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#FF5A1F]/20 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold tracking-widest text-[#FF5A1F] uppercase">
                    Our Working Ethos
                  </span>
                  <span className="text-xs font-mono text-zinc-400">Kataka • Odisha</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-white mb-2">
                  A Dedicated Team With a Clear Vision.
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6">
                  We combine creativity, technology, and strategy to give your business ideas a
                  professional digital form that stands out locally and internationally.
                </p>

                {/* Honest Mission Callouts */}
                <div className="grid grid-cols-3 gap-2 text-center py-4 border-y border-zinc-800">
                  <div className="p-2">
                    <span className="block text-xl font-bold text-[#FF5A1F]">100%</span>
                    <span className="text-[10px] text-zinc-400 uppercase tracking-wide">
                      Custom Built
                    </span>
                  </div>
                  <div className="p-2 border-x border-zinc-800">
                    <span className="block text-xl font-bold text-white">10</span>
                    <span className="text-[10px] text-zinc-400 uppercase tracking-wide">
                      Clear Steps
                    </span>
                  </div>
                  <div className="p-2">
                    <span className="block text-xl font-bold text-[#FF5A1F]">Global</span>
                    <span className="text-[10px] text-zinc-400 uppercase tracking-wide">
                      Standards
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between text-xs text-zinc-400">
                  <span className="italic font-serif text-zinc-300 text-sm">
                    “Building a digital tomorrow, together.”
                  </span>
                  <span className="font-semibold text-white tracking-widest text-[10px] uppercase">
                    — Aakar Digital
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Principle Accordion */}
            <div className="bg-white rounded-2xl border border-zinc-200/90 shadow-2xs divide-y divide-zinc-100 overflow-hidden">
              {keyPrinciples.map((principle, index) => {
                const isOpen = activeTab === index;
                const IconComponent = principle.icon;
                return (
                  <div key={principle.title} className="transition-colors">
                    <button
                      onClick={() => setActiveTab(isOpen ? -1 : index)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-zinc-50/80 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                            isOpen
                              ? 'bg-[#FF5A1F] text-white'
                              : 'bg-zinc-100 text-zinc-600'
                          }`}
                        >
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <span
                          className={`text-sm font-bold ${
                            isOpen ? 'text-[#FF5A1F]' : 'text-zinc-900'
                          }`}
                        >
                          {principle.title}
                        </span>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-90 text-[#FF5A1F]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-zinc-600 leading-relaxed animate-in fade-in duration-150">
                        {principle.description}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
