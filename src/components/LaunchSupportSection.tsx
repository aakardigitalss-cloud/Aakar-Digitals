import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { LAUNCH_SUPPORT_STAGES } from '../data/content';

export const LaunchSupportSection: React.FC = () => {
  return (
    <section id="launch" className="section launch" aria-labelledby="launch-title">
      <div className="container">
        {/* Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2.5 h-2.5 rounded-full" />
            <span className="font-bold tracking-wide text-[#4a2372] text-xs">
              Seamless Transition & Support
            </span>
          </div>

          <h2 id="launch-title" className="display section-head__title">
            WEBSITE LAUNCH & <br />
            <span className="accent">ONGOING CARE.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-normal">
            Launch day is just the starting line. We handle DNS propagation, SSL certificates, search
            console registration, and stand behind the website with proactive support.
          </p>
        </div>

        {/* 5 Launch Stages: Uses H3 to strictly maintain H2 -> H3 hierarchy (Fix Issues 13 & 22) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {LAUNCH_SUPPORT_STAGES.map((step) => (
            <div
              key={step.stage}
              className="card p-5 flex flex-col justify-between hover:border-[#4a2372]/30 transition-all duration-300"
            >
              <div>
                <span className="w-8 h-8 rounded-lg bg-[#4a2372]/10 text-[#4a2372] font-mono font-bold text-xs grid place-items-center mb-3">
                  0{step.stage}
                </span>
                {/* H3 instead of H4 (Fix Issue 13 & 22) */}
                <h3 className="text-base font-bold text-[#17111f] mb-2">{step.title}</h3>
                <p className="text-xs text-[#463f52] leading-relaxed mb-3">{step.description}</p>
                {step.tasks && (
                  <div className="space-y-1">
                    {step.tasks.map((task, tIdx) => (
                      <span key={tIdx} className="block text-xs font-medium text-[#776f85]">
                        • {task}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-4 pt-3 border-t border-[#4a2372]/10 flex items-center justify-between text-xs font-bold text-[#4a2372]">
                <span>Stage 0{step.stage}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#25d366]" />
              </div>
            </div>
          ))}
        </div>

        {/* Ongoing Support Panel: H3 heading */}
        <div className="card card--dark p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono font-bold text-[#fdb52b] tracking-wider block mb-1">
              Post-Launch Dependability
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              We Never Abandon A Client After Launch
            </h3>
            <p className="text-sm text-white/80 mt-2 max-w-xl">
              From monthly security updates to content changes and technical maintenance, our team is
              always reachable via direct phone, email, and WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="glass-chip text-white text-xs font-bold">
              30 Days Included Support
            </span>
            <span className="glass-chip text-white text-xs font-bold">
              Monthly Retainers Available
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
