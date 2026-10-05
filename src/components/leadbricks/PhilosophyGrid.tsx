import React from 'react';
import { UserCheck, Target, Layers, Compass, TrendingUp, Sparkles } from 'lucide-react';
import { PHILOSOPHY_ITEMS } from '../../data/leadbricksData';

export const PhilosophyGrid: React.FC = () => {
  return (
    <section className="section philosophy" aria-labelledby="philosophy-title">
      <div className="container">
        {/* Header */}
        <div className="section-head section-head--center">
          <span className="eyebrow">How we think</span>
          <h2 id="philosophy-title" className="display">
            Growth is built, <span className="accent">not bought.</span>
          </h2>
          <p className="lead">
            The beliefs behind every plan, campaign and page we build.
          </p>
        </div>

        {/* Philosophy Bento Grid */}
        <div className="ph__grid">
          {/* Card 1: The Lead Machine */}
          <div className="hcard card--dark ph ph--machine">
            <div className="ph-machine" aria-hidden="true">
              <div className="ph-machine__in">
                <span>Ads</span>
                <span>Content</span>
                <span>SEO</span>
              </div>
              <div className="ph-machine__core">
                <i className="brick brick--cyan" />
                <i className="brick brick--pink" />
                <i className="brick brick--yellow" />
              </div>
              <div className="ph-machine__belt">
                <div className="ph-machine__items">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <span key={i} className="ph-machine__dot" />
                  ))}
                </div>
              </div>
              <div className="ph-machine__out">
                <span className="ph-machine__lead">Qualified Leads</span>
              </div>
            </div>

            <div className="ph__copy">
              <h3 className="ph__title ph__title--big">{PHILOSOPHY_ITEMS[0].title}</h3>
              <p className="ph__text">{PHILOSOPHY_ITEMS[0].text}</p>
            </div>
          </div>

          {/* Card 2: Attention → Trust → Lead */}
          <div className="hcard ph ph--flow card--tint-cyan">
            <div className="ph-flow" aria-hidden="true">
              <span className="ph-flow__node">Attention</span>
              <span className="ph-flow__arrow">→</span>
              <span className="ph-flow__node">Trust</span>
              <span className="ph-flow__arrow">→</span>
              <span className="ph-flow__node ph-flow__node--key">Lead</span>
            </div>
            <div className="ph__copy">
              <h3 className="ph__title">{PHILOSOPHY_ITEMS[1].title}</h3>
              <p className="ph__text">{PHILOSOPHY_ITEMS[1].text}</p>
            </div>
          </div>

          {/* Card 3: Stop Chasing Followers */}
          <div className="hcard ph ph--followers card--tint-pink">
            <div className="ph-icon" aria-hidden="true">
              <UserCheck width={28} height={28} strokeWidth={2} />
            </div>
            <div className="ph__copy">
              <h3 className="ph__title">{PHILOSOPHY_ITEMS[2].title}</h3>
              <p className="ph__text">{PHILOSOPHY_ITEMS[2].text}</p>
            </div>
          </div>

          {/* Card 4: No Random Activity */}
          <div className="hcard ph ph--random card--tint-yellow">
            <div className="ph-icon" aria-hidden="true">
              <Target width={28} height={28} strokeWidth={2} />
            </div>
            <div className="ph__copy">
              <h3 className="ph__title">{PHILOSOPHY_ITEMS[3].title}</h3>
              <p className="ph__text">{PHILOSOPHY_ITEMS[3].text}</p>
            </div>
          </div>

          {/* Card 5: Content Is a Brick */}
          <div className="hcard ph ph--content">
            <div className="ph-brick-pile" aria-hidden="true">
              <i className="brick brick--cyan" />
              <i className="brick brick--pink" />
              <i className="brick brick--yellow" />
            </div>
            <div className="ph__copy">
              <h3 className="ph__title">{PHILOSOPHY_ITEMS[4].title}</h3>
              <p className="ph__text">{PHILOSOPHY_ITEMS[4].text}</p>
            </div>
          </div>

          {/* Card 6: Your Next Customer Is Out There */}
          <div className="hcard ph ph--next card--tint-purple">
            <div className="ph-radar" aria-hidden="true">
              <span className="ph-radar__pulse" />
              <Sparkles width={24} height={24} />
            </div>
            <div className="ph__copy">
              <h3 className="ph__title">{PHILOSOPHY_ITEMS[5].title}</h3>
              <p className="ph__text">{PHILOSOPHY_ITEMS[5].text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
