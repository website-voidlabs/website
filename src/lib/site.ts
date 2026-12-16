/**
 * Company and site facts: the one place they are written down.
 * The footer, contact links and structured data (Organization schema) all read from here, so the
 * entity information stays identical across every page (an AEO requirement in the quotation).
 *
 * TODO (client): registered company name, CIN, registered office address and a grievance contact.
 * Leave a value as null until it is confirmed; components skip null values.
 */
export const company = {
  name: 'voidlabs',
  legalName: null as string | null, // e.g. "Voidlabs Space Technologies Private Limited"
  cin: null as string | null,
  address: null as null | {
    street: string;
    locality: string;
    region: string;
    postalCode: string;
    country: 'IN';
  },
  email: 'info.voidlabs@gmail.com',
  phone: { display: '+91 76209 05162', e164: '+917620905162', schema: '+91-76209-05162' },
  grievanceContact: null as string | null,
  description:
    'voidlabs builds the lightest commercial satellite deployers on the market, and bundles integration, mission management, satellite parts design and satellite manufacturing with them.',
  tagline: 'Infrastructure for the in orbit economy',
  /** Public profiles (LinkedIn, X, Crunchbase…). Added to Organization.sameAs. */
  sameAs: [] as string[],
};

/** Data-protection settings shown next to every form. Keep in step with apps-script/Code.gs (RETENTION_MONTHS). */
export const privacy = {
  policyPath: '/privacy-policy/', // TODO: page is built with the policy pages
  retentionMonths: 6,
  /** Where people send access, correction and deletion requests. Falls back to the main email. */
  contactEmail: company.grievanceContact ?? company.email,
};

export interface NavLink {
  label: string;
  href: string;
}

/** Main navigation. Sentence case, one or two words each, four to six links (design system NavBar). */
export const nav: NavLink[] = [
  { label: 'Problem', href: '/#problem' },
  { label: 'Deployers', href: '/#product' },
  { label: 'Services', href: '/#services' },
  { label: 'Vision', href: '/#vision' },
  { label: 'OISL demo', href: '/oisl-demo/' },
  { label: 'Careers', href: '/careers/' },
];

export const navAction: NavLink = { label: 'Contact us', href: '/#contact' };

/** True on Vercel builds of any branch except main (the develop test site). Those pages are kept out of search engines. */
export const isPreview = process.env.VERCEL_ENV === 'preview';
