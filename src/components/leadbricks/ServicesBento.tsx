import React from 'react';
import { motion } from 'motion/react';
import {
  Globe,
  TrendingUp,
  Filter,
  Users,
  Clapperboard,
  Palette,
  Search,
  Zap,
  ArrowUpRight,
  ArrowRight,
  Play,
  MapPin,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../../data/leadbricksData';

const SERVICE_ICONS: Record<string, React.FC<any>> = {
  web: Globe,
  performance: TrendingUp,
  leads: Filter,
  social: Users,
  video: Clapperboard,
  creative: Palette,
  google: Search,
  automation: Zap,
};

const ServiceVisual: React.FC<{ type: ServiceItem['visual'] }> = ({ type }) => {
  switch (type) {
    case 'browser':
      return (
        <div className="sv sv-browser" aria-hidden="true">
          <div className="sv-browser__bar">
            <i /> <i /> <i />
            <span className="sv-browser__url" />
          </div>
          <div className="sv-browser__body">
            <div className="sv-browser__hero">
              <span className="sv-l sv-l--title" />
              <span className="sv-l sv-l--title sv-l--short" />
              <span className="sv-l sv-l--text" />
              <span className="sv-browser__cta" />
            </div>
            <div className="sv-browser__media" />
            <div className="sv-browser__cards">
              <span /> <span /> <span />
            </div>
          </div>
        </div>
      );

    case 'chart':
      return (
        <div className="sv sv-chart" aria-hidden="true">
          <svg viewBox="0 0 320 150" preserveAspectRatio="none">
            <defs>
              <linearGradient id="svArea" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#E3196F" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#E3196F" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              className="sv-chart__area"
              d="M0 130 C 40 120, 70 112, 100 100 S 160 96, 190 70 S 260 40, 320 16 V150 H0 Z"
            />
            <path
              className="sv-chart__line"
              d="M0 130 C 40 120, 70 112, 100 100 S 160 96, 190 70 S 260 40, 320 16"
            />
            <path
              className="sv-chart__line sv-chart__line--ghost"
              d="M0 138 C 60 134, 120 128, 180 120 S 260 104, 320 96"
            />
          </svg>
          <div className="sv-chart__chips">
            <span className="sv-chip">Meta</span>
            <span className="sv-chip">Google</span>
            <span className="sv-chip sv-chip--hot">Retarget</span>
          </div>
        </div>
      );

    case 'funnel':
      return (
        <div className="sv sv-funnel" aria-hidden="true">
          <span style={{ ['--w' as any]: '100%' }} />
          <span style={{ ['--w' as any]: '76%' }} />
          <span style={{ ['--w' as any]: '52%' }} />
          <span style={{ ['--w' as any]: '30%' }} />
        </div>
      );

    case 'feed':
      return (
        <div className="sv sv-feed" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span key={idx} className={`sv-feed__tile sv-feed__tile--${idx + 1}`} />
          ))}
        </div>
      );

    case 'timeline':
      return (
        <div className="sv sv-timeline" aria-hidden="true">
          <div className="sv-timeline__screen">
            <Play width={18} height={18} fill="currentColor" />
          </div>
          <div className="sv-timeline__track">
            <span className="sv-timeline__playhead" />
            <span className="sv-timeline__clip sv-timeline__clip--1" />
            <span className="sv-timeline__clip sv-timeline__clip--2" />
            <span className="sv-timeline__clip sv-timeline__clip--3" />
          </div>
        </div>
      );

    case 'swatches':
      return (
        <div className="sv sv-swatches" aria-hidden="true">
          <div className="sv-swatches__palette">
            <span className="sv-swatch sv-swatch--cyan" />
            <span className="sv-swatch sv-swatch--pink" />
            <span className="sv-swatch sv-swatch--yellow" />
            <span className="sv-swatch sv-swatch--purple" />
          </div>
          <div className="sv-swatches__card">
            <span className="sv-swatches__h" />
            <span className="sv-swatches__p" />
          </div>
        </div>
      );

    case 'search':
      return (
        <div className="sv sv-search" aria-hidden="true">
          <div className="sv-search__bar">
            <MapPin width={14} height={14} className="sv-search__pin" />
            <span className="sv-search__input" />
          </div>
          <div className="sv-search__results">
            <span className="sv-search__res sv-search__res--top" />
            <span className="sv-search__res" />
            <span className="sv-search__res" />
          </div>
        </div>
      );

    case 'network':
      return (
        <div className="sv sv-network" aria-hidden="true">
          <span className="sv-node sv-node--hub" />
          <span className="sv-node sv-node--1" />
          <span className="sv-node sv-node--2" />
          <span className="sv-node sv-node--3" />
          <svg className="sv-network__wires" viewBox="0 0 160 90">
            <line x1="80" y1="45" x2="25" y2="25" />
            <line x1="80" y1="45" x2="135" y2="25" />
            <line x1="80" y1="45" x2="80" y2="78" />
          </svg>
        </div>
      );

    default:
      return null;
  }
};

export const ServicesBento: React.FC = () => {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        {/* Section Header */}
        <div className="section-head section-head--split">
          <div className="section-head__title">
            <span className="eyebrow">What we build</span>
            <h2 id="services-title" className="display">
              Everything your brand <span className="accent">needs to grow.</span>
            </h2>
          </div>
          <div className="section-head__aside">
            <p className="lead">
              Eight core disciplines engineered to work together — so every rupee spent reinforces
              the whole system.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="services__grid">
          {SERVICES.map((srv) => {
            const IconComp = SERVICE_ICONS[srv.id] || Globe;
            return (
              <div
                key={srv.id}
                className={`hcard scard scard--${srv.size} scard--${srv.id} card--tint-${srv.accent}`}
              >
                <div className="scard__top">
                  <span className="chip-icon" data-accent={srv.accent}>
                    <IconComp width={20} height={20} strokeWidth={2} />
                  </span>
                  <a
                    href="#pricing"
                    className="scard__action"
                    aria-label={`View pricing for ${srv.title}`}
                  >
                    <span>View plans</span>
                    <ArrowUpRight width={16} height={16} />
                  </a>
                </div>

                <div className="scard__visual">
                  <ServiceVisual type={srv.visual} />
                </div>

                <div className="scard__content">
                  <h3 className="scard__title">{srv.title}</h3>
                  <p className="scard__blurb">{srv.blurb}</p>

                  <ul className="scard__items" aria-label={`${srv.title} offerings`}>
                    {srv.items.map((item) => (
                      <li key={item} className="scard__item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Turnkey Callout Banner */}
        <div className="services__banner hcard card--dark">
          <div className="services__banner-copy">
            <span className="glass-chip">All-in-one growth</span>
            <h3>Looking for a complete launch package?</h3>
            <p>
              Our Turnkey Bundles combine websites, branding, social media, ads and lead funnels
              into one seamless plan.
            </p>
          </div>
          <div className="services__banner-action">
            <a href="#pricing" className="btn btn--light">
              <span>Explore Turnkey Bundles</span>
              <ArrowRight width={18} height={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
