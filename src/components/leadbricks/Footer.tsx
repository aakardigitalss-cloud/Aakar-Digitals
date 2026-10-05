import React from 'react';
import { Phone, Mail, MessageCircle, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';
import { Logo } from './Logo';
import { BRAND } from '../../data/leadbricksData';

const FOOTER_SERVICES = [
  'Websites',
  'Performance Marketing',
  'Lead Generation',
  'Social Media',
  'Branding',
  'SEO & Automation',
];

const FOOTER_COMPANY = [
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__panel night-panel">
          <div className="footer__top">
            {/* Brand Col */}
            <div className="footer__brand">
              <Logo tone="light" size={30} />
              <p className="footer__descriptor">{BRAND.descriptor}</p>
              <p className="footer__tagline">{BRAND.footerTagline}</p>

              <div className="footer__socials">
                <a
                  href={BRAND.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn social-btn--dark social-btn--instagram"
                  aria-label="LeadBricks on Instagram"
                >
                  <Instagram width={18} height={18} />
                </a>
                <a
                  href={BRAND.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn social-btn--dark social-btn--facebook"
                  aria-label="LeadBricks on Facebook"
                >
                  <Facebook width={18} height={18} />
                </a>
                <a
                  href={BRAND.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn social-btn--dark social-btn--linkedin"
                  aria-label="LeadBricks on LinkedIn"
                >
                  <Linkedin width={18} height={18} />
                </a>
              </div>
            </div>

            {/* Navigation Columns */}
            <nav className="footer__cols" aria-label="Footer">
              <div>
                <h2 className="footer__h">Services</h2>
                <ul>
                  {FOOTER_SERVICES.map((item) => (
                    <li key={item}>
                      <a href="#services">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="footer__h">Company</h2>
                <ul>
                  {FOOTER_COMPANY.map((item) => (
                    <li key={item.label}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="footer__h">Contact</h2>
                <ul className="footer__contact">
                  <li>
                    <a href={`tel:${BRAND.contact.phone.replace(/\s+/g, '')}`}>
                      <Phone width={16} height={16} />
                      <span>{BRAND.contact.phone}</span>
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${BRAND.contact.email}`}>
                      <Mail width={16} height={16} />
                      <span>{BRAND.contact.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`https://wa.me/${BRAND.contact.whatsapp}?text=${encodeURIComponent(
                        "Hi LeadBricks, I'd like to discuss a project."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle width={16} height={16} />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </li>
                  <li className="footer__loc">
                    <MapPin width={16} height={16} />
                    <span>{BRAND.contact.location}</span>
                  </li>
                </ul>
              </div>
            </nav>
          </div>

          {/* Giant Wordmark */}
          <p className="footer__giant" aria-hidden="true">
            leadbricks
          </p>

          {/* Bottom Bar */}
          <div className="footer__bottom">
            <p>© {new Date().getFullYear()} LeadBricks. All rights reserved.</p>
            <div className="footer__legal">
              <a href={BRAND.legal.privacy}>Privacy Policy</a>
              <a href={BRAND.legal.terms}>Terms &amp; Conditions</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
