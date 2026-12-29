// One place for the facts every page shares. Change a value here and it changes everywhere.

export const SITE = {
  name: 'GoodWord',
  url: 'https://goodword.tech',
  lang: 'en-IN',
  tagline: 'Your good work deserves a GoodWord.',
  signature: 'Apply to jobs with a GoodWord.',
  companyLine: 'Know who to meet. Take the right hiring decision.',
  company: 'GoodWord Technologies Private Limited',
  address: 'Tower 4, NESCO, Goregaon East, Mumbai',
  email: 'hello@goodword.tech',
  /* "Talk to us" saves to the app and tells this address. It is shown only if saving fails. */
  talkTo: 'amulya@goodword.tech',
  grievanceEmail: 'grievance@goodword.tech',
  grievanceOfficer: 'Amulya Nidhi',
  instagram: 'https://www.instagram.com/goodword.tech/',
  linkedin: 'https://www.linkedin.com/company/goodwordtech',
  founder: { name: 'Amulya Nidhi', linkedin: 'https://www.linkedin.com/in/amulyanidhi/' },
};

// Paste the codes Google Search Console and Bing Webmaster Tools give you. Empty means no tag is added.
// businessProfile: given by the owner on 30 December 2026. It has to stay for the domain to stay verified.
export const VERIFY = { google: '', bing: '', businessProfile: 'oiQ2wig3qDCN3tTbC9CGr2ysENKtwuRUoavRE6X2uvg' };

// Google Analytics. The site and the app share one property, so the path from site to signup reads as one journey.
export const GA_ID = 'G-7T4GMFPM53';

export const APP = {
  base: 'https://app.goodword.tech',
  paths: {
    register: '/register',
    sample: '/sample',
    /* The founder's own report. Asks for a work email, so only pages for companies link to it. */
    realReport: '/sample/amulya',
    /* Takes the "Talk to us" form */
    talk: '/api/talk',
    login: '/login',
    privacy: '/legal/privacy',
    terms: '/legal/terms',
  },
} as const;

export type AppTarget = keyof typeof APP.paths;

// Every link to the app carries where it was clicked, so signups can be traced to a page and a button.
// A visitor who arrived with their own campaign parameters keeps those instead (handled in the browser).
export function appHref(to: AppTarget, page: string, section: string): string {
  const url = new URL(APP.paths[to], APP.base);
  url.searchParams.set('utm_source', 'goodword_site');
  url.searchParams.set('utm_medium', page);
  url.searchParams.set('utm_campaign', section);
  return url.toString();
}
