import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, KeyRound, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { useAdminAuth } from '../auth/AdminAuthContext';
import { useSettings } from '../../context/SettingsContext';
import {
  DEFAULT_ABOUT_BODY,
  DEFAULT_ABOUT_TITLE,
  DEFAULT_FOOTER_BOTTOM_SLOGAN,
  DEFAULT_FOOTER_CONTACT_TITLE,
  DEFAULT_FOOTER_COPYRIGHT_SUFFIX,
  DEFAULT_FOOTER_PRIVACY_LABEL,
  DEFAULT_FOOTER_QUICK_LINKS,
  DEFAULT_FOOTER_QUICK_LINKS_TITLE,
  DEFAULT_FOOTER_SERVICE_LINKS,
  DEFAULT_FOOTER_SERVICES_TITLE,
  DEFAULT_FOOTER_TERMS_LABEL,
  DEFAULT_PRIVACY_POLICY_BODY,
  DEFAULT_PRIVACY_POLICY_TITLE,
  DEFAULT_TERMS_BODY,
  DEFAULT_TERMS_TITLE,
  DEFAULT_SITE_FAQS,
  DEFAULT_WHY_CHOOSE_ITEMS,
  DEFAULT_WHY_CHOOSE_TITLE,
  WHY_CHOOSE_ICONS,
  type FooterNavLink,
  type SiteFaqItem,
  type WhyChooseIconId,
  type WhyChooseItem,
} from '../../data/settings';
import './AdminSettingsPage.css';

function cloneFaqs(faqs: SiteFaqItem[]) {
  return faqs.map((faq) => ({ ...faq }));
}

function cloneWhyChooseItems(items: WhyChooseItem[]) {
  return items.map((item) => ({ ...item }));
}

function cloneFooterLinks(links: FooterNavLink[]) {
  return links.map((link) => ({ ...link }));
}

const WHY_CHOOSE_ICON_LABELS: Record<WhyChooseIconId, string> = {
  technicians: 'Technicians',
  price: 'Price',
  ontime: 'On time',
  support: 'Support',
  quality: 'Quality',
  warranty: 'Warranty',
};

export function AdminSettingsPage() {
  const { settings, updateSettings, resetSettings } = useSettings();
  const { credentials, updateCredentials } = useAdminAuth();

  const [businessName, setBusinessName] = useState(settings.businessName);
  const [tagline, setTagline] = useState(settings.tagline);
  const [supportPhone, setSupportPhone] = useState(settings.supportPhone);
  const [helplinePhone, setHelplinePhone] = useState(settings.helplinePhone);
  const [whatsappPhone, setWhatsappPhone] = useState(settings.whatsappPhone);
  const [supportEmail, setSupportEmail] = useState(settings.supportEmail);
  const [serviceArea, setServiceArea] = useState(settings.serviceArea);
  const [businessHours, setBusinessHours] = useState(settings.businessHours);
  const [address, setAddress] = useState(settings.address);
  const [facebookUrl, setFacebookUrl] = useState(settings.facebookUrl);
  const [instagramUrl, setInstagramUrl] = useState(settings.instagramUrl);
  const [youtubeUrl, setYoutubeUrl] = useState(settings.youtubeUrl);
  const [linkedinUrl, setLinkedinUrl] = useState(settings.linkedinUrl);
  const [servicesPageTitle, setServicesPageTitle] = useState(settings.servicesPageTitle);
  const [servicesPageIntro, setServicesPageIntro] = useState(settings.servicesPageIntro);
  const [businessError, setBusinessError] = useState('');
  const [businessSuccess, setBusinessSuccess] = useState('');

  const [aboutTitle, setAboutTitle] = useState(settings.aboutTitle);
  const [aboutBody, setAboutBody] = useState(settings.aboutBody);
  const [privacyPolicyTitle, setPrivacyPolicyTitle] = useState(settings.privacyPolicyTitle);
  const [privacyPolicyBody, setPrivacyPolicyBody] = useState(settings.privacyPolicyBody);
  const [termsTitle, setTermsTitle] = useState(settings.termsTitle);
  const [termsBody, setTermsBody] = useState(settings.termsBody);
  const [siteFaqs, setSiteFaqs] = useState<SiteFaqItem[]>(() => cloneFaqs(settings.siteFaqs));
  const [whyChooseTitle, setWhyChooseTitle] = useState(settings.whyChooseTitle);
  const [whyChooseItems, setWhyChooseItems] = useState<WhyChooseItem[]>(() =>
    cloneWhyChooseItems(settings.whyChooseItems),
  );
  const [contentError, setContentError] = useState('');
  const [contentSuccess, setContentSuccess] = useState('');

  const [footerQuickLinksTitle, setFooterQuickLinksTitle] = useState(
    settings.footerQuickLinksTitle,
  );
  const [footerContactTitle, setFooterContactTitle] = useState(settings.footerContactTitle);
  const [footerServicesTitle, setFooterServicesTitle] = useState(settings.footerServicesTitle);
  const [footerQuickLinks, setFooterQuickLinks] = useState<FooterNavLink[]>(() =>
    cloneFooterLinks(settings.footerQuickLinks),
  );
  const [footerServiceLinks, setFooterServiceLinks] = useState<FooterNavLink[]>(() =>
    cloneFooterLinks(settings.footerServiceLinks),
  );
  const [footerBottomSlogan, setFooterBottomSlogan] = useState(settings.footerBottomSlogan);
  const [footerCopyrightSuffix, setFooterCopyrightSuffix] = useState(
    settings.footerCopyrightSuffix,
  );
  const [footerPrivacyLabel, setFooterPrivacyLabel] = useState(settings.footerPrivacyLabel);
  const [footerTermsLabel, setFooterTermsLabel] = useState(settings.footerTermsLabel);
  const [footerError, setFooterError] = useState('');
  const [footerSuccess, setFooterSuccess] = useState('');

  const [displayName, setDisplayName] = useState(credentials.displayName);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accountError, setAccountError] = useState('');
  const [accountSuccess, setAccountSuccess] = useState('');

  useEffect(() => {
    setBusinessName(settings.businessName);
    setTagline(settings.tagline);
    setSupportPhone(settings.supportPhone);
    setHelplinePhone(settings.helplinePhone);
    setWhatsappPhone(settings.whatsappPhone);
    setSupportEmail(settings.supportEmail);
    setServiceArea(settings.serviceArea);
    setBusinessHours(settings.businessHours);
    setAddress(settings.address);
    setFacebookUrl(settings.facebookUrl);
    setInstagramUrl(settings.instagramUrl);
    setYoutubeUrl(settings.youtubeUrl);
    setLinkedinUrl(settings.linkedinUrl);
    setServicesPageTitle(settings.servicesPageTitle);
    setServicesPageIntro(settings.servicesPageIntro);
    setAboutTitle(settings.aboutTitle);
    setAboutBody(settings.aboutBody);
    setPrivacyPolicyTitle(settings.privacyPolicyTitle);
    setPrivacyPolicyBody(settings.privacyPolicyBody);
    setTermsTitle(settings.termsTitle);
    setTermsBody(settings.termsBody);
    setSiteFaqs(cloneFaqs(settings.siteFaqs));
    setWhyChooseTitle(settings.whyChooseTitle);
    setWhyChooseItems(cloneWhyChooseItems(settings.whyChooseItems));
    setFooterQuickLinksTitle(settings.footerQuickLinksTitle);
    setFooterContactTitle(settings.footerContactTitle);
    setFooterServicesTitle(settings.footerServicesTitle);
    setFooterQuickLinks(cloneFooterLinks(settings.footerQuickLinks));
    setFooterServiceLinks(cloneFooterLinks(settings.footerServiceLinks));
    setFooterBottomSlogan(settings.footerBottomSlogan);
    setFooterCopyrightSuffix(settings.footerCopyrightSuffix);
    setFooterPrivacyLabel(settings.footerPrivacyLabel);
    setFooterTermsLabel(settings.footerTermsLabel);
  }, [settings]);

  useEffect(() => {
    setDisplayName(credentials.displayName);
  }, [credentials.displayName]);

  async function handleBusinessSave(e: FormEvent) {
    e.preventDefault();
    setBusinessError('');
    setBusinessSuccess('');

    if (!businessName.trim() || !supportPhone.trim() || !supportEmail.trim()) {
      setBusinessError('Business name, phone, and email are required.');
      return;
    }

    if (!supportEmail.includes('@')) {
      setBusinessError('Enter a valid support email.');
      return;
    }

    try {
      await updateSettings({
        businessName,
        tagline,
        supportPhone,
        helplinePhone,
        whatsappPhone,
        supportEmail,
        serviceArea,
        businessHours,
        address,
        facebookUrl,
        instagramUrl,
        youtubeUrl,
        linkedinUrl,
        servicesPageTitle,
        servicesPageIntro,
      });
      setBusinessSuccess(
        'Business settings saved. Helpline, navbar slogan, Services intro, footer contact details, and social links are updated.',
      );
    } catch (err) {
      setBusinessError(err instanceof Error ? err.message : 'Could not save settings.');
    }
  }

  async function handleContentSave(e: FormEvent) {
    e.preventDefault();
    setContentError('');
    setContentSuccess('');

    const faqs = siteFaqs
      .map((faq) => ({
        question: faq.question.trim(),
        answer: faq.answer.trim(),
      }))
      .filter((faq) => faq.question && faq.answer);

    const whyItems = whyChooseItems
      .map((item) => ({
        icon: item.icon,
        label: item.label.trim(),
      }))
      .filter((item) => item.label);

    if (!aboutTitle.trim() || !aboutBody.trim()) {
      setContentError('About title and body are required.');
      return;
    }

    if (!privacyPolicyTitle.trim() || !privacyPolicyBody.trim()) {
      setContentError('Privacy Policy title and body are required.');
      return;
    }

    if (!termsTitle.trim() || !termsBody.trim()) {
      setContentError('Terms and Conditions title and body are required.');
      return;
    }

    if (faqs.length === 0) {
      setContentError('Add at least one FAQ with both a question and an answer.');
      return;
    }

    if (!whyChooseTitle.trim()) {
      setContentError('Why Choose Us title is required.');
      return;
    }

    if (whyItems.length === 0) {
      setContentError('Add at least one Why Choose Us item.');
      return;
    }

    try {
      await updateSettings({
        aboutTitle: aboutTitle.trim(),
        aboutBody: aboutBody.trim(),
        privacyPolicyTitle: privacyPolicyTitle.trim(),
        privacyPolicyBody: privacyPolicyBody.trim(),
        termsTitle: termsTitle.trim(),
        termsBody: termsBody.trim(),
        siteFaqs: faqs,
        whyChooseTitle: whyChooseTitle.trim(),
        whyChooseItems: whyItems,
      });
      setSiteFaqs(faqs);
      setWhyChooseItems(whyItems);
      setContentSuccess(
        'About, Privacy Policy, Terms, FAQ, and Why Choose Us sections updated.',
      );
    } catch (err) {
      setContentError(err instanceof Error ? err.message : 'Could not save homepage content.');
    }
  }

  function updateFaq(index: number, patch: Partial<SiteFaqItem>) {
    setSiteFaqs((list) => list.map((faq, i) => (i === index ? { ...faq, ...patch } : faq)));
  }

  function removeFaq(index: number) {
    setSiteFaqs((list) => list.filter((_, i) => i !== index));
  }

  function addFaq() {
    setSiteFaqs((list) => [...list, { question: '', answer: '' }]);
  }

  function updateWhyChooseItem(index: number, patch: Partial<WhyChooseItem>) {
    setWhyChooseItems((list) =>
      list.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  }

  function removeWhyChooseItem(index: number) {
    setWhyChooseItems((list) => list.filter((_, i) => i !== index));
  }

  function addWhyChooseItem() {
    if (whyChooseItems.length >= 6) return;
    const nextIcon =
      WHY_CHOOSE_ICONS[whyChooseItems.length % WHY_CHOOSE_ICONS.length] ?? 'technicians';
    setWhyChooseItems((list) => [...list, { icon: nextIcon, label: '' }]);
  }

  function updateFooterQuickLink(index: number, patch: Partial<FooterNavLink>) {
    setFooterQuickLinks((list) =>
      list.map((link, i) => (i === index ? { ...link, ...patch } : link)),
    );
  }

  function removeFooterQuickLink(index: number) {
    setFooterQuickLinks((list) => list.filter((_, i) => i !== index));
  }

  function addFooterQuickLink() {
    if (footerQuickLinks.length >= 16) return;
    setFooterQuickLinks((list) => [...list, { label: '', to: '/' }]);
  }

  function updateFooterServiceLink(index: number, patch: Partial<FooterNavLink>) {
    setFooterServiceLinks((list) =>
      list.map((link, i) => (i === index ? { ...link, ...patch } : link)),
    );
  }

  function removeFooterServiceLink(index: number) {
    setFooterServiceLinks((list) => list.filter((_, i) => i !== index));
  }

  function addFooterServiceLink() {
    if (footerServiceLinks.length >= 12) return;
    setFooterServiceLinks((list) => [...list, { label: '', to: '/services' }]);
  }

  async function handleFooterSave(e: FormEvent) {
    e.preventDefault();
    setFooterError('');
    setFooterSuccess('');

    const quickLinks = footerQuickLinks
      .map((link) => ({
        label: link.label.trim(),
        to: link.to.trim(),
      }))
      .filter((link) => link.label && link.to);

    const serviceLinks = footerServiceLinks
      .map((link) => ({
        label: link.label.trim(),
        to: link.to.trim(),
      }))
      .filter((link) => link.label && link.to);

    if (!footerQuickLinksTitle.trim() || !footerContactTitle.trim() || !footerServicesTitle.trim()) {
      setFooterError('All footer column titles are required.');
      return;
    }

    if (quickLinks.length === 0) {
      setFooterError('Add at least one Quick Link with both a label and path.');
      return;
    }

    if (serviceLinks.length === 0) {
      setFooterError('Add at least one Services link with both a label and path.');
      return;
    }

    if (!footerBottomSlogan.trim() || !footerCopyrightSuffix.trim()) {
      setFooterError('Footer slogan and copyright suffix are required.');
      return;
    }

    if (!footerPrivacyLabel.trim() || !footerTermsLabel.trim()) {
      setFooterError('Privacy and Terms link labels are required.');
      return;
    }

    try {
      await updateSettings({
        footerQuickLinksTitle: footerQuickLinksTitle.trim(),
        footerContactTitle: footerContactTitle.trim(),
        footerServicesTitle: footerServicesTitle.trim(),
        footerQuickLinks: quickLinks,
        footerServiceLinks: serviceLinks,
        footerBottomSlogan: footerBottomSlogan.trim(),
        footerCopyrightSuffix: footerCopyrightSuffix.trim(),
        footerPrivacyLabel: footerPrivacyLabel.trim(),
        footerTermsLabel: footerTermsLabel.trim(),
      });
      setFooterQuickLinks(quickLinks);
      setFooterServiceLinks(serviceLinks);
      setFooterSuccess('Footer content updated across the site.');
    } catch (err) {
      setFooterError(err instanceof Error ? err.message : 'Could not save footer settings.');
    }
  }

  async function handleBusinessReset() {
    if (!window.confirm('Reset business settings to defaults?')) return;
    try {
      await resetSettings();
      setBusinessError('');
      setContentError('');
      setFooterError('');
      setBusinessSuccess('Business settings restored to defaults.');
      setContentSuccess('About, FAQ, and Why Choose Us restored to defaults.');
      setFooterSuccess('Footer content restored to defaults.');
    } catch (err) {
      setBusinessError(err instanceof Error ? err.message : 'Could not reset settings.');
    }
  }

  async function handleAccountSave(e: FormEvent) {
    e.preventDefault();
    setAccountError('');
    setAccountSuccess('');

    if (!displayName.trim()) {
      setAccountError('Display name is required.');
      return;
    }

    if (newPassword || confirmPassword || currentPassword) {
      if (!newPassword || !confirmPassword) {
        setAccountError('Enter and confirm the new password.');
        return;
      }
      if (newPassword !== confirmPassword) {
        setAccountError('New password and confirmation do not match.');
        return;
      }
    }

    const result = await updateCredentials({
      displayName,
      currentPassword: newPassword ? currentPassword : undefined,
      newPassword: newPassword || undefined,
    });

    if (!result.ok) {
      setAccountError(result.error);
      return;
    }

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setAccountSuccess(
      newPassword
        ? 'Admin profile and password updated successfully.'
        : 'Admin display name updated successfully.',
    );
  }

  return (
    <div className="admin-settings">
      <div className="admin-settings__header">
        <h2 className="admin-page-title">Settings</h2>
        <p className="admin-settings__subtitle">
          Manage business contact details, footer content, Privacy Policy, Terms and Conditions,
          homepage About &amp; FAQ copy, social links, and your admin account.
        </p>
      </div>

      <section className="admin-card admin-settings__card admin-settings__card--wide">
        <div className="admin-card__head">
          <h2>Homepage &amp; Service Page Content</h2>
        </div>
        <form className="admin-settings-form" onSubmit={handleContentSave}>
          <div className="admin-settings__section admin-settings__section--about">
            <header className="admin-settings__section-head">
              <h3>About</h3>
              <p>Homepage About Dhaka Engineering Service block.</p>
            </header>
            <label>
              <span>About Title</span>
              <input
                type="text"
                value={aboutTitle}
                onChange={(e) => setAboutTitle(e.target.value)}
                placeholder={DEFAULT_ABOUT_TITLE}
              />
            </label>
            <label>
              <span>About Body</span>
              <textarea
                rows={5}
                value={aboutBody}
                onChange={(e) => setAboutBody(e.target.value)}
                placeholder={DEFAULT_ABOUT_BODY}
              />
            </label>
          </div>

          <div className="admin-settings__section admin-settings__section--privacy">
            <header className="admin-settings__section-head">
              <h3>Privacy Policy</h3>
              <p>
                Public page at /privacy. Separate paragraphs with a blank line. Short lines without
                a period become headings.
              </p>
            </header>
            <label>
              <span>Policy Title</span>
              <input
                type="text"
                value={privacyPolicyTitle}
                onChange={(e) => setPrivacyPolicyTitle(e.target.value)}
                placeholder={DEFAULT_PRIVACY_POLICY_TITLE}
              />
            </label>
            <label>
              <span>Policy Body</span>
              <textarea
                rows={14}
                value={privacyPolicyBody}
                onChange={(e) => setPrivacyPolicyBody(e.target.value)}
                placeholder={DEFAULT_PRIVACY_POLICY_BODY}
              />
            </label>
          </div>

          <div className="admin-settings__section admin-settings__section--terms">
            <header className="admin-settings__section-head">
              <h3>Terms and Conditions</h3>
              <p>
                Public page at /terms. Separate paragraphs with a blank line. Short lines without a
                period become headings.
              </p>
            </header>
            <label>
              <span>Terms Title</span>
              <input
                type="text"
                value={termsTitle}
                onChange={(e) => setTermsTitle(e.target.value)}
                placeholder={DEFAULT_TERMS_TITLE}
              />
            </label>
            <label>
              <span>Terms Body</span>
              <textarea
                rows={14}
                value={termsBody}
                onChange={(e) => setTermsBody(e.target.value)}
                placeholder={DEFAULT_TERMS_BODY}
              />
            </label>
          </div>

          <div className="admin-settings__section admin-settings__section--faq">
            <header className="admin-settings__section-head">
              <h3>Frequently Asked Questions</h3>
              <p>
                Shown on the homepage and used for FAQ search markup. Empty question/answer rows
                are ignored when saving.
              </p>
            </header>

            <div className="admin-settings__faq-list">
              {siteFaqs.map((faq, index) => (
                <div key={`faq-${index}`} className="admin-settings__faq-item">
                  <div className="admin-settings__faq-item-head">
                    <strong>FAQ {index + 1}</strong>
                    <button
                      type="button"
                      className="admin-settings__faq-remove"
                      aria-label={`Remove FAQ ${index + 1}`}
                      onClick={() => removeFaq(index)}
                      disabled={siteFaqs.length <= 1}
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  </div>
                  <label>
                    <span>Question</span>
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => updateFaq(index, { question: e.target.value })}
                      placeholder={DEFAULT_SITE_FAQS[index]?.question || 'Enter a question'}
                    />
                  </label>
                  <label>
                    <span>Answer</span>
                    <textarea
                      rows={3}
                      value={faq.answer}
                      onChange={(e) => updateFaq(index, { answer: e.target.value })}
                      placeholder={DEFAULT_SITE_FAQS[index]?.answer || 'Enter the answer'}
                    />
                  </label>
                </div>
              ))}
            </div>

            <button type="button" className="admin-settings__faq-add" onClick={addFaq}>
              <Plus size={15} />
              Add FAQ
            </button>
          </div>

          <div className="admin-settings__section admin-settings__section--why">
            <header className="admin-settings__section-head">
              <h3>Why Choose Us</h3>
              <p>Shown on every service details page. You can keep up to 6 items.</p>
            </header>
            <label>
              <span>Section Title</span>
              <input
                type="text"
                value={whyChooseTitle}
                onChange={(e) => setWhyChooseTitle(e.target.value)}
                placeholder={DEFAULT_WHY_CHOOSE_TITLE}
              />
            </label>

            <div className="admin-settings__faq-list">
              {whyChooseItems.map((item, index) => (
                <div key={`why-${index}`} className="admin-settings__faq-item">
                  <div className="admin-settings__faq-item-head">
                    <strong>Item {index + 1}</strong>
                    <button
                      type="button"
                      className="admin-settings__faq-remove"
                      aria-label={`Remove Why Choose Us item ${index + 1}`}
                      onClick={() => removeWhyChooseItem(index)}
                      disabled={whyChooseItems.length <= 1}
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  </div>
                  <label>
                    <span>Icon</span>
                    <select
                      value={item.icon}
                      onChange={(e) =>
                        updateWhyChooseItem(index, { icon: e.target.value as WhyChooseIconId })
                      }
                    >
                      {WHY_CHOOSE_ICONS.map((icon) => (
                        <option key={icon} value={icon}>
                          {WHY_CHOOSE_ICON_LABELS[icon]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>Label</span>
                    <input
                      type="text"
                      value={item.label}
                      onChange={(e) => updateWhyChooseItem(index, { label: e.target.value })}
                      placeholder={
                        DEFAULT_WHY_CHOOSE_ITEMS[index]?.label || 'e.g. Skilled Technicians'
                      }
                    />
                  </label>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="admin-settings__faq-add"
              onClick={addWhyChooseItem}
              disabled={whyChooseItems.length >= 6}
            >
              <Plus size={15} />
              Add Item
            </button>
          </div>

          {contentError && <p className="admin-settings__error">{contentError}</p>}
          {contentSuccess && (
            <p className="admin-settings__success">
              <CheckCircle2 size={15} />
              {contentSuccess}
            </p>
          )}

          <div className="admin-settings__actions">
            <button type="submit" className="btn-primary">
              <Save size={16} />
              Save Page Content
            </button>
          </div>
        </form>
      </section>

      <section className="admin-card admin-settings__card admin-settings__card--wide">
        <div className="admin-card__head">
          <h2>Footer</h2>
        </div>
        <form className="admin-settings-form" onSubmit={handleFooterSave}>
          <div className="admin-settings__section admin-settings__section--footer-headings">
            <header className="admin-settings__section-head">
              <h3>Column Titles</h3>
              <p>
                Headings for the three footer columns. Brand name, tagline, phone, email, address,
                and hours still come from Business Profile.
              </p>
            </header>
            <div className="admin-settings__footer-titles">
              <label>
                <span>Quick Links title</span>
                <input
                  type="text"
                  value={footerQuickLinksTitle}
                  onChange={(e) => setFooterQuickLinksTitle(e.target.value)}
                  placeholder={DEFAULT_FOOTER_QUICK_LINKS_TITLE}
                />
              </label>
              <label>
                <span>Contact title</span>
                <input
                  type="text"
                  value={footerContactTitle}
                  onChange={(e) => setFooterContactTitle(e.target.value)}
                  placeholder={DEFAULT_FOOTER_CONTACT_TITLE}
                />
              </label>
              <label>
                <span>Services title</span>
                <input
                  type="text"
                  value={footerServicesTitle}
                  onChange={(e) => setFooterServicesTitle(e.target.value)}
                  placeholder={DEFAULT_FOOTER_SERVICES_TITLE}
                />
              </label>
            </div>
          </div>

          <div className="admin-settings__section admin-settings__section--footer-links">
            <header className="admin-settings__section-head">
              <h3>Quick Links</h3>
              <p>
                Site pages listed in the footer. Use a path like <code>/services</code> or a full
                URL.
              </p>
            </header>
            <div className="admin-settings__faq-list">
              {footerQuickLinks.map((link, index) => (
                <div key={`footer-quick-${index}`} className="admin-settings__faq-item">
                  <div className="admin-settings__faq-item-head">
                    <strong>Link {index + 1}</strong>
                    <button
                      type="button"
                      className="admin-settings__faq-remove"
                      aria-label={`Remove quick link ${index + 1}`}
                      onClick={() => removeFooterQuickLink(index)}
                      disabled={footerQuickLinks.length <= 1}
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  </div>
                  <div className="admin-settings__footer-link-row">
                    <label>
                      <span>Label</span>
                      <input
                        type="text"
                        value={link.label}
                        onChange={(e) => updateFooterQuickLink(index, { label: e.target.value })}
                        placeholder={DEFAULT_FOOTER_QUICK_LINKS[index]?.label || 'Home'}
                      />
                    </label>
                    <label>
                      <span>Path / URL</span>
                      <input
                        type="text"
                        value={link.to}
                        onChange={(e) => updateFooterQuickLink(index, { to: e.target.value })}
                        placeholder={DEFAULT_FOOTER_QUICK_LINKS[index]?.to || '/'}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="admin-settings__faq-add"
              onClick={addFooterQuickLink}
              disabled={footerQuickLinks.length >= 16}
            >
              <Plus size={15} />
              Add Quick Link
            </button>
          </div>

          <div className="admin-settings__section admin-settings__section--footer-services">
            <header className="admin-settings__section-head">
              <h3>Services Links</h3>
              <p>Links shown in the footer services column.</p>
            </header>
            <div className="admin-settings__faq-list">
              {footerServiceLinks.map((link, index) => (
                <div key={`footer-service-${index}`} className="admin-settings__faq-item">
                  <div className="admin-settings__faq-item-head">
                    <strong>Service {index + 1}</strong>
                    <button
                      type="button"
                      className="admin-settings__faq-remove"
                      aria-label={`Remove service link ${index + 1}`}
                      onClick={() => removeFooterServiceLink(index)}
                      disabled={footerServiceLinks.length <= 1}
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  </div>
                  <div className="admin-settings__footer-link-row">
                    <label>
                      <span>Label</span>
                      <input
                        type="text"
                        value={link.label}
                        onChange={(e) => updateFooterServiceLink(index, { label: e.target.value })}
                        placeholder={DEFAULT_FOOTER_SERVICE_LINKS[index]?.label || 'AC Service'}
                      />
                    </label>
                    <label>
                      <span>Path / URL</span>
                      <input
                        type="text"
                        value={link.to}
                        onChange={(e) => updateFooterServiceLink(index, { to: e.target.value })}
                        placeholder={
                          DEFAULT_FOOTER_SERVICE_LINKS[index]?.to || '/services/ac'
                        }
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="admin-settings__faq-add"
              onClick={addFooterServiceLink}
              disabled={footerServiceLinks.length >= 12}
            >
              <Plus size={15} />
              Add Service Link
            </button>
          </div>

          <div className="admin-settings__section admin-settings__section--footer-bottom">
            <header className="admin-settings__section-head">
              <h3>Bottom Bar</h3>
              <p>Copyright line, legal link labels, and the short slogan at the bottom.</p>
            </header>
            <label>
              <span>Copyright suffix</span>
              <input
                type="text"
                value={footerCopyrightSuffix}
                onChange={(e) => setFooterCopyrightSuffix(e.target.value)}
                placeholder={DEFAULT_FOOTER_COPYRIGHT_SUFFIX}
              />
              <em className="admin-settings__hint">
                Shown after “© {new Date().getFullYear()} {'{Business Name}'}.”
              </em>
            </label>
            <div className="admin-settings__footer-titles">
              <label>
                <span>Privacy link label</span>
                <input
                  type="text"
                  value={footerPrivacyLabel}
                  onChange={(e) => setFooterPrivacyLabel(e.target.value)}
                  placeholder={DEFAULT_FOOTER_PRIVACY_LABEL}
                />
              </label>
              <label>
                <span>Terms link label</span>
                <input
                  type="text"
                  value={footerTermsLabel}
                  onChange={(e) => setFooterTermsLabel(e.target.value)}
                  placeholder={DEFAULT_FOOTER_TERMS_LABEL}
                />
              </label>
            </div>
            <label>
              <span>Bottom slogan</span>
              <input
                type="text"
                value={footerBottomSlogan}
                onChange={(e) => setFooterBottomSlogan(e.target.value)}
                placeholder={DEFAULT_FOOTER_BOTTOM_SLOGAN}
              />
            </label>
          </div>

          {footerError && <p className="admin-settings__error">{footerError}</p>}
          {footerSuccess && (
            <p className="admin-settings__success">
              <CheckCircle2 size={15} />
              {footerSuccess}
            </p>
          )}

          <div className="admin-settings__actions">
            <button type="submit" className="btn-primary">
              <Save size={16} />
              Save Footer
            </button>
          </div>
        </form>
      </section>

      <div className="admin-settings__grid">
        <section className="admin-card admin-settings__card">
          <div className="admin-card__head">
            <h2>Business Profile</h2>
          </div>
          <form className="admin-settings-form" onSubmit={handleBusinessSave}>
            <div className="admin-settings__section admin-settings__section--brand">
            <header className="admin-settings__section-head">
              <h3>Brand &amp; Identity</h3>
                <p>Business name and navbar slogan used across the site and SEO.</p>
              </header>
              <label>
                <span>Business Name</span>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                />
              </label>
              <label>
                <span>Navbar slogan / tagline</span>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="Shown under the business name next to the logo"
                />
                <em className="admin-settings__hint">
                  Appears below the business name beside the logo in the top navbar, in the footer
                  brand block, and in SEO.
                </em>
              </label>
            </div>

            <div className="admin-settings__section admin-settings__section--contact">
            <header className="admin-settings__section-head">
              <h3>Contact &amp; Helpline</h3>
                <p>Support details, 24/7 helpline call button, and WhatsApp chat number.</p>
              </header>
              <label>
                <span>Support Phone</span>
                <input
                  type="text"
                  value={supportPhone}
                  onChange={(e) => setSupportPhone(e.target.value)}
                />
                <em className="admin-settings__hint">
                  Shown in the footer and profile contact details.
                </em>
              </label>
              <label>
                <span>Helpline Phone</span>
                <input
                  type="text"
                  value={helplinePhone}
                  onChange={(e) => setHelplinePhone(e.target.value)}
                  placeholder="+880 1789-746733"
                />
                <em className="admin-settings__hint">
                  Number shown on the 24/7 Helpline call button.
                </em>
              </label>
              <label>
                <span>WhatsApp Number</span>
                <input
                  type="text"
                  value={whatsappPhone}
                  onChange={(e) => setWhatsappPhone(e.target.value)}
                  placeholder="01820165892"
                />
                <em className="admin-settings__hint">
                  Used for WhatsApp buttons in the helpline and social sections.
                </em>
              </label>
              <label>
                <span>Support Email</span>
                <input
                  type="email"
                  value={supportEmail}
                  onChange={(e) => setSupportEmail(e.target.value)}
                />
              </label>
            </div>

            <div className="admin-settings__section admin-settings__section--location">
            <header className="admin-settings__section-head">
              <h3>Location &amp; Hours</h3>
                <p>Service coverage and when customers can expect support.</p>
              </header>
              <label>
                <span>Service Area</span>
                <input
                  type="text"
                  value={serviceArea}
                  onChange={(e) => setServiceArea(e.target.value)}
                />
              </label>
              <label>
                <span>Business Hours</span>
                <input
                  type="text"
                  value={businessHours}
                  onChange={(e) => setBusinessHours(e.target.value)}
                />
              </label>
              <label>
                <span>Address</span>
                <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} />
              </label>
            </div>

            <div className="admin-settings__section admin-settings__section--services">
            <header className="admin-settings__section-head">
              <h3>Services Page Intro</h3>
                <p>Headline and supporting text in the navy intro panel on Services.</p>
              </header>
              <label>
                <span>Headline</span>
                <input
                  type="text"
                  value={servicesPageTitle}
                  onChange={(e) => setServicesPageTitle(e.target.value)}
                  placeholder="Choose the help you need"
                />
              </label>
              <label>
                <span>Supporting text</span>
                <textarea
                  rows={3}
                  value={servicesPageIntro}
                  onChange={(e) => setServicesPageIntro(e.target.value)}
                  placeholder="Intro text shown in the Services page panel"
                />
                <em className="admin-settings__hint">
                  You can also edit this from Admin → Services.
                </em>
              </label>
            </div>

            <div className="admin-settings__section admin-settings__section--social">
            <header className="admin-settings__section-head">
              <h3>Social Links</h3>
                <p>Profile URLs shown in the Stay Connected section and footer where used.</p>
              </header>
              <label>
                <span>Facebook</span>
                <input
                  type="url"
                  value={facebookUrl}
                  onChange={(e) => setFacebookUrl(e.target.value)}
                  placeholder="https://facebook.com/..."
                />
              </label>
              <label>
                <span>Instagram</span>
                <input
                  type="url"
                  value={instagramUrl}
                  onChange={(e) => setInstagramUrl(e.target.value)}
                  placeholder="https://instagram.com/..."
                />
              </label>
              <label>
                <span>YouTube</span>
                <input
                  type="url"
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  placeholder="https://youtube.com/..."
                />
              </label>
              <label>
                <span>LinkedIn</span>
                <input
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://linkedin.com/..."
                />
              </label>
            </div>

            {businessError && <p className="admin-settings__error">{businessError}</p>}
            {businessSuccess && (
              <p className="admin-settings__success">
                <CheckCircle2 size={15} />
                {businessSuccess}
              </p>
            )}

            <div className="admin-settings__actions">
              <button type="submit" className="btn-primary">
                <Save size={16} />
                Save Business Settings
              </button>
              <button type="button" className="admin-settings__reset" onClick={handleBusinessReset}>
                <RotateCcw size={15} />
                Reset Defaults
              </button>
            </div>
          </form>
        </section>

        <section className="admin-card admin-settings__card">
          <div className="admin-card__head">
            <h2>Admin Account</h2>
          </div>
          <form className="admin-settings-form" onSubmit={handleAccountSave}>
            <div className="admin-settings__section admin-settings__section--profile">
            <header className="admin-settings__section-head">
              <h3>Profile</h3>
                <p>Admin username and display name shown in the dashboard.</p>
              </header>
              <label>
                <span>Username</span>
                <input type="text" value={credentials.username} disabled />
              </label>
              <label>
                <span>Display Name</span>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
              </label>
            </div>

            <div className="admin-settings__section admin-settings__section--password">
            <header className="admin-settings__section-head">
              <h3>
                  <KeyRound size={15} aria-hidden />
                  Change Password
                </h3>
                <p>Leave blank to keep the current password.</p>
              </header>
              <label>
                <span>Current Password</span>
                <input
                  type="password"
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Required only when changing password"
                />
              </label>
              <label>
                <span>New Password</span>
                <input
                  type="password"
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="At least 6 characters"
                />
              </label>
              <label>
                <span>Confirm New Password</span>
                <input
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </label>
            </div>

            {accountError && <p className="admin-settings__error">{accountError}</p>}
            {accountSuccess && (
              <p className="admin-settings__success">
                <CheckCircle2 size={15} />
                {accountSuccess}
              </p>
            )}

            <div className="admin-settings__actions">
              <button type="submit" className="btn-primary">
                <Save size={16} />
                Save Account Settings
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
