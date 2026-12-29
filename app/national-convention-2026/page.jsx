import Link from 'next/link';
import Reveal from '../../components/Reveal';
import JsonLd from '../../components/JsonLd';
import { nationalConvention2026 } from '../../lib/data';
import { CONVENTION_PHOTO_ALT, conventionReport } from '../../lib/national-convention-2026-report';
import { absoluteUrl, breadcrumbJsonLd, buildMetadata } from '../../lib/seo';
import EventClip from './EventClip';
import './national-convention.css';

const conv = nationalConvention2026;
const report = conventionReport;
const breadcrumbCurrent = 'National Convention 2026';

export const metadata = buildMetadata({
  title: `Event Report: ${conv.title}`,
  description: report.metaDescription,
  path: conv.path,
  type: 'article',
  image: {
    url: report.ogImage,
    width: 1200,
    height: 630,
    alt: CONVENTION_PHOTO_ALT,
  },
});

const crumbs = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: breadcrumbCurrent, path: conv.path },
]);

const reportJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: `${conv.fullTitle}: Event Report`,
  description: report.metaDescription,
  url: absoluteUrl(conv.path),
  mainEntityOfPage: absoluteUrl(conv.path),
  inLanguage: 'en-IN',
  image: [absoluteUrl(report.bannerPhoto.src), absoluteUrl(report.podiumPhoto.src)],
  temporalCoverage: conv.dateIso,
  contentLocation: {
    '@type': 'Place',
    name: 'Dr. Gangadharrao Pathrikar College of Agriculture',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Pathri (Ajanta Road), Taluka Phulambri',
      addressLocality: 'Chhatrapati Sambhajinagar',
      addressRegion: 'Maharashtra',
      postalCode: '431111',
      addressCountry: 'IN',
    },
  },
  about: [
    { '@type': 'Organization', name: 'Bharatiya Krishak Samaj, Maharashtra' },
    {
      '@type': 'Person',
      name: 'Krishan Bir Chaudhary',
      jobTitle: 'National President, Bharatiya Krishak Samaj',
    },
  ],
};

function Photo({ photo, className, style, eager = false }) {
  return (
    <img
      className={className}
      style={style}
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}

export default function NationalConventionPage() {
  return (
    <div className="nc-page">
      <JsonLd data={[reportJsonLd, crumbs]} />

      <section className="nc-hero" aria-labelledby="nc-hero-title">
        <span className="nc-motif nc-motif-tl" aria-hidden="true" />
        <div className="wrap">
          <nav className="nc-breadcrumb" aria-label="Breadcrumb">
            <Link className="text-link" href="/">
              ← Back to Home
            </Link>
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{breadcrumbCurrent}</li>
            </ol>
          </nav>
        </div>
        <div className="wrap nc-hero-grid">
          <div>
            <p className="nc-kicker">Event report</p>
            <h1 id="nc-hero-title">{conv.fullTitle}</h1>
            <p className="lede nc-hero-hi" lang="hi">
              {conv.titleHi}
            </p>
            <div className="nc-badges" role="list">
              <span className="nc-badge nc-badge-time" role="listitem">
                Completed event
              </span>
              <span className="nc-badge nc-badge-date" role="listitem">
                <time dateTime={conv.dateIso}>Sunday, 27 December 2026</time>
              </span>
              <span className="nc-badge" role="listitem">
                Chhatrapati Sambhajinagar, Maharashtra
              </span>
            </div>
            <p className="nc-hero-lead">{report.intro}</p>
            <div className="nc-actions">
              <a className="btn btn-solid" href="#proceedings">
                Read the report
              </a>
              <a className="btn btn-line" href="#event-media">
                Event photographs
              </a>
            </div>
          </div>
          <figure className="nc-photo-frame nc-hero-photo">
            <Photo photo={report.bannerPhoto} eager />
            <figcaption>{report.heroCaption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="nc-attendance" aria-labelledby="nc-attendance-title">
        <div className="wrap">
          <Reveal className="nc-attendance-panel">
            <p className="nc-kicker">State Unit Presidents present</p>
            <h2 id="nc-attendance-title">{report.attendance.statement}</h2>
            <ul className="nc-states">
              {report.attendance.states.map((state) => (
                <li key={state} className="nc-state">
                  {state}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="nc-section nc-section-alt" aria-labelledby="nc-people-title">
        <div className="wrap">
          <Reveal className="nc-section-head">
            <p className="nc-kicker">At the podium</p>
            <h2 id="nc-people-title">Dignitaries and Representatives</h2>
          </Reveal>
          <ul className="nc-people">
            {report.participants.map((person) => (
              <li key={person.photoId} className="nc-person">
                {person.photo ? (
                  <Photo
                    photo={person.photo}
                    style={person.focus ? { objectPosition: person.focus } : undefined}
                  />
                ) : null}
                <div className="nc-person-copy">
                  <h3>{person.name}</h3>
                  {person.role ? <p>{person.role}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="nc-section" aria-labelledby="nc-record-title">
        <div className="wrap">
          <Reveal className="nc-section-head">
            <p className="nc-kicker">At a glance</p>
            <h2 id="nc-record-title">Event record</h2>
          </Reveal>
          <Reveal as="dl" className="nc-record">
            {report.record.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section
        className="nc-section nc-section-alt"
        id="proceedings"
        tabIndex={-1}
        aria-labelledby="nc-proceedings-title"
      >
        <div className="wrap">
          <Reveal className="nc-section-head">
            <p className="nc-kicker">Proceedings</p>
            <h2 id="nc-proceedings-title">Proceedings and state perspectives</h2>
          </Reveal>
          <Reveal className="nc-prose">
            {report.proceedings.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal className="nc-address" as="article" aria-labelledby="nc-address-title">
            <div className="nc-photo-frame">
              <Photo photo={report.podiumPhoto} />
            </div>
            <div className="nc-address-copy">
              <p className="nc-kicker">Presiding Authority</p>
              <h3 id="nc-address-title">Address to the Gathering</h3>
              <p>{report.response}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="nc-section" id="resolution" aria-labelledby="nc-resolution-title">
        <div className="wrap">
          <Reveal className="nc-resolution" as="article">
            <p className="nc-kicker">Convention resolution</p>
            <h2 id="nc-resolution-title">{report.resolution.heading}</h2>
            {report.resolution.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="nc-section nc-section-alt" aria-labelledby="nc-policy-title">
        <div className="wrap nc-two-col">
          <Reveal>
            <div className="nc-section-head">
              <p className="nc-kicker">Policy discussion</p>
              <h2 id="nc-policy-title">{report.policy.heading}</h2>
            </div>
            <div className="nc-prose">
              <p>{report.policy.body}</p>
            </div>
          </Reveal>
          <Reveal as="ul" className="nc-topics" delay={60} aria-label="Topics discussed">
            {report.policy.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="nc-section" id="programme" tabIndex={-1}>
        <div className="wrap nc-two-col">
          <div>
            <Reveal className="nc-section-head">
              <p className="nc-kicker">Programme</p>
              <h2 id="nc-programme-title">Published programme outline</h2>
            </Reveal>
            <ol className="nc-timeline" aria-labelledby="nc-programme-title">
              {report.programme.map((entry) => (
                <li key={entry.time}>
                  <time dateTime={entry.dateTime}>{entry.time}</time>
                  <strong>{entry.item}</strong>
                </li>
              ))}
            </ol>
          </div>
          <Reveal className="nc-card nc-bio" as="article" delay={60} aria-labelledby="nc-bio-title">
            <p className="nc-kicker">128th birth anniversary</p>
            <h2 id="nc-bio-title">Dr. Panjabrao Deshmukh</h2>
            <p>{report.biography}</p>
          </Reveal>
        </div>
      </section>

      <section
        className="nc-section nc-section-alt"
        id="event-media"
        tabIndex={-1}
        aria-labelledby="nc-media-title"
      >
        <div className="wrap">
          <Reveal className="nc-section-head">
            <p className="nc-kicker">Photographs</p>
            <h2 id="nc-media-title">Event media</h2>
            <p>{report.mediaIntro}</p>
          </Reveal>
          <ul className="nc-gallery">
            {report.gallery.map((photo) => (
              <li key={photo.id}>
                <a href={photo.src} target="_blank" rel="noopener noreferrer">
                  <Photo photo={photo} />
                </a>
              </li>
            ))}
          </ul>

          <div className="nc-video-block">
            <div className="nc-section-head">
              <p className="nc-kicker">Short event clip</p>
              <h3 id="nc-video-title">{report.video.heading}</h3>
              <p>{report.video.note}</p>
            </div>
            <EventClip src={report.video.src} poster={report.video.poster} label={report.video.heading} />
          </div>
        </div>
      </section>

      <section
        className="nc-section"
        id="official-poster"
        tabIndex={-1}
        aria-labelledby="nc-poster-title"
      >
        <div className="wrap">
          <Reveal className="nc-section-head">
            <p className="nc-kicker">Archived event documents</p>
            <h2 id="nc-poster-title">Official invitation posters</h2>
            <p>{report.postersIntro}</p>
          </Reveal>
          <div className="nc-poster-gallery">
            {conv.invitationPosters.map((poster, index) => (
              <Reveal
                key={poster.id}
                as="div"
                id={`official-poster-${poster.id}`}
                className="nc-poster-frame nc-poster-card"
                delay={index * 60}
              >
                <p className="nc-poster-card-head">
                  <span className="nc-poster-lang" lang={poster.lang}>
                    {poster.label}
                  </span>
                  <a
                    className="nc-poster-open"
                    href={poster.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    lang={poster.lang}
                  >
                    {poster.openLabel} ↗
                  </a>
                </p>
                <a href={poster.src} target="_blank" rel="noopener noreferrer">
                  <img
                    src={poster.src}
                    alt={poster.alt}
                    width={poster.width}
                    height={poster.height}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="nc-close nc-section-alt" aria-labelledby="nc-close-title">
        <span className="nc-motif nc-motif-br" aria-hidden="true" />
        <div className="wrap">
          <Reveal>
            <h2 id="nc-close-title">Related event report</h2>
            <p>{report.related.body}</p>
            <div className="nc-actions nc-actions-center">
              <a
                className="btn btn-solid"
                href={report.related.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {report.related.cta}
              </a>
              <Link className="btn btn-line" href="/">
                Back to Home
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
