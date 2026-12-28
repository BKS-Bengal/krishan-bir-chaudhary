import Link from 'next/link';
import Reveal from './Reveal';
import { conventionReport } from '../lib/national-convention-2026-report';
import './convention-feature.css';

const { bannerPhoto, podiumPhoto, home, path } = conventionReport;

export function ConventionHomeFeature() {
  return (
    <section className="cf-home" aria-labelledby="cf-home-title">
      <div className="wrap cf-stack">
        <Reveal as="article" className="cf-banner">
          <div className="cf-banner-media">
            <img
              src={bannerPhoto.src}
              alt={bannerPhoto.alt}
              width={bannerPhoto.width}
              height={bannerPhoto.height}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="cf-banner-copy">
            <p className="cf-badge">{home.badge}</p>
            <h2 id="cf-home-title">{home.title}</h2>
            <p className="cf-subtitle">{home.subtitle}</p>
            <p className="cf-details">{home.details}</p>
            <p className="cf-highlight">{home.highlight}</p>
            <Link className="btn btn-solid cf-cta" href={path}>
              {home.cta}
            </Link>
          </div>
        </Reveal>

        <Reveal as="article" className="cf-address" delay={80} aria-labelledby="cf-address-title">
          <div className="cf-address-copy">
            <p className="kicker">National Convention 2026</p>
            <h3 id="cf-address-title">{home.addressHeading}</h3>
            <p>{home.addressBody}</p>
          </div>
          <div className="cf-address-media">
            <img
              src={podiumPhoto.src}
              alt={podiumPhoto.alt}
              width={podiumPhoto.width}
              height={podiumPhoto.height}
              loading="lazy"
              decoding="async"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ConventionMediaFeature() {
  return (
    <section className="cf-media" aria-labelledby="cf-media-title">
      <div className="wrap">
        <Reveal as="article" className="cf-compact">
          <img
            src={bannerPhoto.src}
            alt={bannerPhoto.alt}
            width={bannerPhoto.width}
            height={bannerPhoto.height}
            loading="lazy"
            decoding="async"
          />
          <div className="cf-compact-copy">
            <p className="kicker">Event report</p>
            <h2 id="cf-media-title">{home.title}</h2>
            <p>{home.details} · Photographs and a short event clip.</p>
          </div>
          <Link className="text-link cf-compact-link" href={path}>
            {home.cta}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
