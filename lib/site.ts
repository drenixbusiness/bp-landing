import type { Metadata } from 'next';
import { COMPANY, FAQ, SERVICES } from './content';

/**
 * Canonical origin. Vercel serves the site on www and 308-redirects the bare domain to it,
 * so every canonical / sitemap / OG URL must use www (otherwise Google sees redirects).
 */
export const SITE_URL = 'https://www.bipolar-bear.com';
export const SITE_NAME = 'Bipolar Bear Enterprises';
export const BRAND = 'Bipolar Bear';

export const HOME_TITLE = 'Bipolar Bear Enterprises | Owner-Operator Trucking Company';
export const HOME_DESCRIPTION =
  'Nationwide trucking company from Hattiesburg, MS. Non-forced dispatch, HR & driver support, billing & factoring, fuel and insurance for owner-operators. 24/7.';

/** Share image for every page (1200×630). Set explicitly: a page's openGraph would otherwise drop the inherited one. */
export const OG_IMAGE = { url: '/og-image.jpg', width: 1200, height: 630, alt: 'Bipolar Bear mascot dispatcher with a headset at the office', type: 'image/jpeg' };

export const abs = (path = '/') => new URL(path, SITE_URL).toString().replace(/\/$/, '');

/** Per-page metadata: unique title + description, canonical URL and matching Open Graph / Twitter tags. */
export function pageMeta({ title, description, path, absoluteTitle = false }: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  const full = absoluteTitle ? title : `${title} | ${BRAND}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: COMPANY.legalName, locale: 'en_US', url: path, title: full, description, images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title: full, description, images: [OG_IMAGE.url] },
  };
}

/* ───────────────────────── JSON-LD (schema.org) ───────────────────────── */

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

const address = {
  '@type': 'PostalAddress',
  streetAddress: COMPANY.address.street,
  addressLocality: 'Hattiesburg',
  addressRegion: 'MS',
  postalCode: '39402',
  addressCountry: 'US',
};

/** The company + the website. Rendered once, in the root layout. */
export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': ORG_ID,
        name: COMPANY.legalName,
        legalName: COMPANY.legalName,
        alternateName: ['Bipolar Bear', 'BipolarBear', 'Bipolar Bear Enterprises'],
        description:
          'Nationwide trucking company based in Hattiesburg, Mississippi. Dispatch, HR & driver support, accounting, billing & factoring, fuel and insurance services for owner-operators.',
        url: SITE_URL,
        logo: { '@type': 'ImageObject', url: abs('/img/logo-color.png') },
        image: abs(OG_IMAGE.url),
        telephone: '+1-601-427-1757',
        email: COMPANY.email,
        address,
        geo: { '@type': 'GeoCoordinates', latitude: COMPANY.address.lat, longitude: COMPANY.address.lon },
        hasMap: COMPANY.mapsUrl,
        areaServed: { '@type': 'Country', name: 'United States' },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
        contactPoint: [
          { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+1-601-427-1757', email: COMPANY.email, areaServed: 'US', availableLanguage: 'English' },
          { '@type': 'ContactPoint', contactType: 'dispatch', email: COMPANY.operationsEmail, areaServed: 'US', availableLanguage: 'English' },
        ],
        identifier: [
          { '@type': 'PropertyValue', propertyID: 'MC Number', value: COMPANY.mc },
          { '@type': 'PropertyValue', propertyID: 'USDOT Number', value: COMPANY.dot },
        ],
        sameAs: [COMPANY.instagram, COMPANY.facebook],
      },
      {
        '@type': 'WebSite',
        '@id': SITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: BRAND,
        inLanguage: 'en-US',
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

/** Home → page breadcrumb trail (shown by Google instead of the raw URL). */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const trail = [{ name: 'Home', path: '/' }, ...items];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[] = FAQ) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })),
  };
}

export function servicesJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Services for owner-operators',
    itemListElement: SERVICES.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        '@id': `${abs('/service')}#${s.id}`,
        name: s.title,
        serviceType: s.tab,
        description: s.text,
        url: `${abs('/service')}#${s.id}`,
        image: abs(s.photo),
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'United States' },
      },
    })),
  };
}

/**
 * Google for Jobs listing for the owner-operator page.
 * Keep the dates current: bump DATE_POSTED when the offer is re-published and move VALID_THROUGH ahead,
 * otherwise Google drops the listing once VALID_THROUGH passes.
 */
export const JOB_POSTING = { datePosted: '2026-12-15', validThrough: '2027-06-30' };

export function jobPostingJsonLd(benefits: { title: string; text: string }[]) {
  const description = [
    '<p>Drive with Bipolar Bear Enterprises LLC as an owner-operator. Non-forced dispatch, pre-booked loads and a dedicated dispatcher who works for you — 24/7.</p>',
    '<p><strong>Earnings:</strong> typical weekly gross of $9,000–$14,000+ for OTR owner-operators running 3,200–5,000 miles per week. One flat 12% company fee covering dispatch, HR support, billing &amp; factoring.</p>',
    '<p><strong>What you get:</strong></p>',
    `<ul>${benefits.map((b) => `<li><strong>${b.title}.</strong> ${b.text}</li>`).join('')}</ul>`,
    `<p>Equipment: power only / dry van. ${COMPANY.ids}.</p>`,
  ].join('');
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: 'Owner-Operator Truck Driver — OTR, Non-Forced Dispatch',
    description,
    datePosted: JOB_POSTING.datePosted,
    validThrough: `${JOB_POSTING.validThrough}T23:59:59-06:00`,
    employmentType: 'CONTRACTOR',
    industry: 'Transportation and Logistics',
    occupationalCategory: '53-3032.00 Heavy and Tractor-Trailer Truck Drivers',
    directApply: true,
    url: abs('/owner-operators'),
    identifier: { '@type': 'PropertyValue', name: COMPANY.legalName, value: 'owner-operator' },
    hiringOrganization: { '@type': 'Organization', name: COMPANY.legalName, sameAs: SITE_URL, logo: abs('/img/logo-color.png') },
    jobLocation: { '@type': 'Place', address },
  };
}
