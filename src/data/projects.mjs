// Portfolio (39 brands) and the four case studies published on sarirait.com.
import fs from 'node:fs';

const raw = JSON.parse(fs.readFileSync(new URL('./portfolio-source.json', import.meta.url), 'utf8'));
const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const categories = [
  { k: 'logo-design', label: 'Logo design' },
  { k: 'website-design', label: 'Websites' },
  { k: 'e-commerce', label: 'E-commerce' },
  { k: 'mobile-application', label: 'Mobile apps' },
];
const catLabel = Object.fromEntries(categories.map((c) => [c.k, c.label]));
const nameFix = { 'S& G Remedies': 'S&G Remedies', 'SeoBack Link Boyz': 'SeoBacklink Boyz' };

export const projects = raw.map((p) => ({
  slug: slug(p.name),
  name: nameFix[p.name] || p.name,
  cats: p.cats,
  catLabels: p.cats.map((c) => catLabel[c]),
  url: p.href || '',
  img: `img/work/${slug(p.name)}.webp`,
  thumb: `img/work/${slug(p.name)}-sm.webp`,
  mark: `img/brands/${slug(p.name)}.webp`, // homepage brand strip
}));

export const cases = [
  {
    slug: 'admitworks', project: 'admitworks', img: 'admitworks',
    name: 'AdmitWorks', title: 'Global university admissions portal',
    client: 'AdmitWorks Overseas Education', type: 'EdTech portal & web application', date: 'December 2024',
    site: 'admitworks.in', siteUrl: 'https://admitworks.in/',
    headline: 'Connecting aspiring students to world-class universities',
    story: 'AdmitWorks guides international students through university shortlisting, application filing, visa processing and scholarship applications. We built a complete student management portal with document vaults, counsellor messaging and timeline tracking.',
    deliverables: ['Student applicant portal with a personalised admission milestone tracker', 'Document upload, verification and counsellor feedback workflows', 'University search engine with acceptance-rate comparisons', 'Automated visa checklist and interview preparation modules'],
    services: ['web-applications', 'website-design', 'logo-branding'],
    tint: '#f4ede4', ink: '#2a1d12', accent: '#c8102e',
  },
  {
    slug: 'rydap', project: 'rydap', img: 'rydap',
    name: 'Rydap', title: 'Smart EV mobility & ride-sharing app',
    client: 'Rydap Mobility Technologies', type: 'EV mobility & mobile application', date: 'January 2025',
    site: 'rydap.com', siteUrl: 'https://rydap.com/',
    headline: 'Next-generation urban electric mobility',
    story: 'Rydap is a sustainable micro-mobility platform providing on-demand electric scooter and bike sharing across corporate campuses and smart cities. We built the rider companion app, station locator maps and fleet management dashboards.',
    deliverables: ['iOS and Android app UI/UX with a real-time GPS station locator', 'QR-code instant unlock and contactless wallet payments', 'Fleet tracking and battery health telemetry dashboard', 'Carbon-saving counter for riders'],
    services: ['mobile-apps', 'web-applications', 'logo-branding'],
    tint: '#0d1a14', ink: '#e6fff3', accent: '#2ee59d', dark: true,
  },
  {
    slug: 'solaris-motion', project: 'solarismotion', img: 'solarismotion',
    name: 'Solaris Motion', title: 'Motion design & VFX digital experience',
    client: 'Solaris Motion Studio', type: 'Motion graphics & interactive design', date: 'February 2025',
    site: 'solarismotion.studio', siteUrl: '',
    headline: 'An interactive digital experience for VFX specialists',
    story: 'Solaris Motion creates 3D animation and visual effects for tech companies and video game studios. We designed a dark-mode website with WebGL micro-interactions, breakdown video sliders and a client brief builder.',
    deliverables: ['Dark-mode interface with smooth WebGL scroll interactions', 'Interactive before-and-after VFX breakdown sliders', 'Detailed project breakdown case studies', 'Streamlined RFP enquiry flow for international studios'],
    services: ['website-design', 'logo-branding', 'video-production'],
    tint: '#160d08', ink: '#fff1e8', accent: '#ff7a2e', dark: true,
  },
  {
    slug: 'glow-one-skin', project: 'glowoneskin', img: 'glowskin',
    name: 'Glow One Skin', title: 'Clinical skincare & e-commerce store',
    client: 'GlowOne Dermatology Care', type: 'D2C skincare & e-commerce', date: 'March 2025',
    site: 'glowoneskin.com', siteUrl: '',
    headline: 'A dermatologist-formulated D2C commerce experience',
    story: 'Glow One Skin bridges clinical skincare with everyday routines. We built their direct-to-consumer flagship store with a skin diagnostic questionnaire, a regimen builder and automatic replenishment.',
    deliverables: ['Personalised skin quiz recommending tailored regimen bundles', 'Fast mobile storefront with one-click checkout', 'Subscription replenishment with custom customer portals', 'Ingredient glossary and verified dermatologist reviews'],
    services: ['ecommerce-development', 'website-design', 'logo-branding'],
    tint: '#f3efe8', ink: '#2b2a22', accent: '#8a7a3c',
  },
];
