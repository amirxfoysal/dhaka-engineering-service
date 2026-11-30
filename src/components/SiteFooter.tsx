import { Link } from 'react-router-dom';
import { Clock3, Mail, MapPinned, Phone } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { OptimizedImage } from './OptimizedImage';
import './SiteFooter.css';

function FooterLink({ to, label }: { to: string; label: string }) {
  if (/^https?:\/\//i.test(to)) {
    return (
      <a href={to} target="_blank" rel="noreferrer">
        {label}
      </a>
    );
  }
  return <Link to={to}>{label}</Link>;
}

export function SiteFooter() {
  const { settings } = useSettings();
  const year = new Date().getFullYear();
  const phoneHref = `tel:${settings.supportPhone.replace(/[^\d+]/g, '')}`;

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <OptimizedImage
            src="/images/logo-light-220.webp"
            alt={settings.businessName}
            className="site-footer__logo"
            width={220}
            height={116}
          />
          <p className="site-footer__tagline">{settings.tagline}</p>
        </div>

        <div className="site-footer__grid">
          <div>
            <h3>{settings.footerQuickLinksTitle}</h3>
            <ul>
              {settings.footerQuickLinks.map((link) => (
                <li key={`${link.to}-${link.label}`}>
                  <FooterLink to={link.to} label={link.label} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>{settings.footerContactTitle}</h3>
            <ul className="site-footer__contact">
              <li>
                <Phone size={15} strokeWidth={2.2} />
                <a href={phoneHref}>{settings.supportPhone}</a>
              </li>
              <li>
                <Mail size={15} strokeWidth={2.2} />
                <a href={`mailto:${settings.supportEmail}`}>{settings.supportEmail}</a>
              </li>
              <li>
                <MapPinned size={15} strokeWidth={2.2} />
                <span>{settings.address || settings.serviceArea}</span>
              </li>
              <li>
                <Clock3 size={15} strokeWidth={2.2} />
                <span>{settings.businessHours}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3>{settings.footerServicesTitle}</h3>
            <ul>
              {settings.footerServiceLinks.map((link) => (
                <li key={`${link.to}-${link.label}`}>
                  <FooterLink to={link.to} label={link.label} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {settings.businessName}. {settings.footerCopyrightSuffix}
          </p>
          <p className="site-footer__legal">
            <Link to="/privacy">{settings.footerPrivacyLabel}</Link>
            <span aria-hidden>·</span>
            <Link to="/terms">{settings.footerTermsLabel}</Link>
            <span aria-hidden>·</span>
            <span>{settings.footerBottomSlogan}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
