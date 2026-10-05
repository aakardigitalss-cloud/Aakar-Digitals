import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Info, ArrowUpRight } from 'lucide-react';
import { PRICING_CATEGORIES, PRICING_DISCLAIMER, BRAND, PlanItem } from '../../data/leadbricksData';

const formatINR = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const Pricing: React.FC = () => {
  const [activeCatId, setActiveCatId] = useState<string>(PRICING_CATEGORIES[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeCategory =
    PRICING_CATEGORIES.find((cat) => cat.id === activeCatId) || PRICING_CATEGORIES[0];

  const handleTabClick = (id: string, scrollIntoView = false) => {
    setActiveCatId(id);
    const tabEl = tabRefs.current[id];
    if (tabEl && scrollIntoView) {
      const parent = tabEl.parentElement;
      if (parent) {
        parent.scrollTo({
          left: tabEl.offsetLeft - parent.clientWidth / 2 + tabEl.clientWidth / 2,
          behavior: 'smooth',
        });
      }
    }
  };

  const getWhatsAppPlanUrl = (plan: PlanItem) => {
    const isMonthly = plan.period === 'month';
    const text = encodeURIComponent(
      `Hi LeadBricks, I'd like to get started with the ${plan.name} plan (${formatINR(plan.price)}${
        isMonthly ? '/month' : ''
      }).`
    );
    return `https://wa.me/${BRAND.contact.whatsapp}?text=${text}`;
  };

  return (
    <section id="pricing" className="section pricing" aria-labelledby="pricing-title">
      <div className="container">
        {/* Header */}
        <div className="section-head section-head--split">
          <div className="section-head__title">
            <span className="eyebrow">Transparent catalog</span>
            <h2 id="pricing-title" className="display">
              Clear, fixed <span className="accent">pricing.</span>
            </h2>
          </div>
          <div className="section-head__aside">
            <p className="lead">
              No hidden fees. No opaque estimates. Transparent pricing designed for MSMEs,
              startups and expanding brands.
            </p>
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="pricing__tabs-wrap">
          <div
            className="pricing__tabs"
            role="tablist"
            aria-label="Pricing categories"
            onKeyDown={(e) => {
              const currentIdx = PRICING_CATEGORIES.findIndex((c) => c.id === activeCatId);
              let nextIdx = -1;
              if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % PRICING_CATEGORIES.length;
              if (e.key === 'ArrowLeft')
                nextIdx = (currentIdx - 1 + PRICING_CATEGORIES.length) % PRICING_CATEGORIES.length;
              if (e.key === 'Home') nextIdx = 0;
              if (e.key === 'End') nextIdx = PRICING_CATEGORIES.length - 1;

              if (nextIdx !== -1) {
                e.preventDefault();
                handleTabClick(PRICING_CATEGORIES[nextIdx].id, true);
                tabRefs.current[PRICING_CATEGORIES[nextIdx].id]?.focus();
              }
            }}
          >
            {PRICING_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCatId;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[cat.id] = el;
                  }}
                  role="tab"
                  id={`tab-${cat.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${cat.id}`}
                  className={`pricing__tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleTabClick(cat.id, true)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pricing-tab-indicator"
                      className="pricing__tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span>{cat.label}</span>
                  <span className="pricing__tab-count">{cat.plans.length}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panel */}
        <div
          id={`panel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory.id}`}
          className="pricing__panel"
        >
          <div className="pricing__intro">
            <p className="pricing__intro-text">{activeCategory.intro}</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              className="pricing__grid"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeCategory.plans.map((plan) => {
                const isMonthly = plan.period === 'month';
                return (
                  <article
                    key={plan.name}
                    className={`hcard pcard ${plan.popular ? 'pcard--popular' : ''}`}
                    aria-label={`${plan.name} — ${formatINR(plan.price)}${
                      isMonthly ? ' per month' : ''
                    }`}
                  >
                    <div className="pcard__head">
                      <span className="pcard__type">{isMonthly ? 'Monthly' : 'One-time'}</span>
                      {plan.popular && <span className="pcard__badge">Most popular</span>}
                    </div>

                    <h3 className="pcard__name">{plan.name}</h3>

                    <p className="pcard__price">
                      <span className="pcard__amount">{formatINR(plan.price)}</span>
                      {isMonthly && <span className="pcard__per">/month</span>}
                    </p>

                    <ul className="pcard__features">
                      {plan.features.map((feature) => (
                        <li key={feature}>
                          <span className="pcard__check" aria-hidden="true">
                            <Check width={14} height={14} strokeWidth={3} />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={getWhatsAppPlanUrl(plan)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn ${plan.popular ? 'btn--primary' : 'btn--ghost'} btn--block pcard__cta`}
                      aria-label={`Choose the ${plan.name} plan on WhatsApp`}
                    >
                      <span>Choose plan</span>
                      <ArrowUpRight width={16} height={16} />
                    </a>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pricing Disclaimer */}
        <div className="pricing__disclaimer">
          <Info width={18} height={18} className="pricing__disclaimer-icon" />
          <p>{PRICING_DISCLAIMER}</p>
        </div>
      </div>
    </section>
  );
};
