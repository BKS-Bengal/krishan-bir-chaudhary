import Link from 'next/link';
import {
  GLOBAL_AGRICULTURE_FEATURE,
  getGlobalAgricultureLocale,
} from '../../../lib/articles/global-agriculture-imported-fruits';
import { absoluteUrl, breadcrumbJsonLd, buildMetadata } from '../../../lib/seo';
import GlobalAgricultureArticleClient from './ArticleClient';
import '../featured-articles.css';

const feature = GLOBAL_AGRICULTURE_FEATURE;
const en = getGlobalAgricultureLocale('en');

export const metadata = buildMetadata({
  title: en.headline,
  description: en.metaDescription,
  path: feature.path,
  type: 'article',
  image: {
    url: feature.image,
    width: feature.imageWidth,
    height: feature.imageHeight,
    alt: en.imageAlt,
  },
});

export default function GlobalAgricultureFeaturePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: en.headline,
    description: en.metaDescription,
    datePublished: feature.dateIso,
    dateModified: feature.dateIso,
    inLanguage: ['en', 'hi', 'bn'],
    image: [absoluteUrl(feature.image)],
    mainEntityOfPage: absoluteUrl(feature.path),
    isBasedOn: feature.sourceUrl,
    publisher: {
      '@type': 'Organization',
      name: 'Krishan Bir Chaudhary Official Website',
      url: absoluteUrl('/'),
    },
    about: [
      {
        '@type': 'Organization',
        name: 'Bharatiya Krishak Samaj',
      },
      {
        '@type': 'Person',
        name: 'Krishan Bir Chaudhary',
        jobTitle: 'National President, Bharatiya Krishak Samaj',
      },
    ],
    citation: {
      '@type': 'CreativeWork',
      name: en.headline,
      url: feature.sourceUrl,
      publisher: {
        '@type': 'Organization',
        name: feature.publisher,
      },
      datePublished: feature.dateIso,
    },
  };

  const crumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Featured Articles', path: '/featured-articles' },
    { name: en.headline, path: feature.path },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
      <div className="fa-page ga-article-page">
        <section className="fa-band">
          <div className="wrap fa-wrap ga-article-wrap">
            <nav className="ga-article-nav" aria-label="Breadcrumb">
              <Link className="ga-back-link" href="/featured-articles">
                ← Back to Featured Articles
              </Link>
            </nav>
            <GlobalAgricultureArticleClient />
          </div>
        </section>
      </div>
    </>
  );
}
