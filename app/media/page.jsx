import Reveal from '../../components/Reveal';
import { ConventionMediaFeature } from '../../components/ConventionFeature';
import {
  ddKisanFakeInputsVideo,
  featuredMedia,
  kisanKiAwaazArchive,
  press,
  pressClippings,
  profile,
  seedBill2025,
  social,
  tvChannels,
} from '../../lib/data';

export const metadata = {
  title: 'Media',
  description: `Press clippings, publications, Kisan Ki Awaaz magazine archive, and channels for ${profile.name}.`,
};

export default function MediaPage() {
  return (
    <>
      <section className="page-hero" data-hero="media" data-fit="top">
        <div
          className="page-hero-bg"
          style={{
            backgroundImage: "url('/photos/events/shikhar-panel.png')",
            '--hero-focus': 'center 30%',
          }}
        />
        <div className="wrap page-hero-copy">
          <p className="kicker light">Media</p>
          <h1>Press, book, magazine, and broadcast</h1>
          <p className="page-lead">
            Editor of Kisan Ki Awaaz · Author of Development Misplaced (Penguin, 2014) · National TV
            &amp; international forums.
          </p>
        </div>
      </section>

      <ConventionMediaFeature />

      <section className="band" id={ddKisanFakeInputsVideo.id}>
        <div className="wrap">
          <Reveal className="section-head">
            <p className="kicker">{ddKisanFakeInputsVideo.kicker}</p>
            <h2>{ddKisanFakeInputsVideo.title}</h2>
            <p className="lede" lang="hi">
              {ddKisanFakeInputsVideo.titleHi}
            </p>
            <p className="lede">{ddKisanFakeInputsVideo.summary}</p>
            <p lang="hi">{ddKisanFakeInputsVideo.summaryHi}</p>
          </Reveal>
          <Reveal className="broadcast-card" delay={60}>
            <p className="media-type">Video · {ddKisanFakeInputsVideo.outlet}</p>
            <a
              className="btn btn-solid"
              href={ddKisanFakeInputsVideo.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {ddKisanFakeInputsVideo.cta}
            </a>
            <p className="broadcast-card-hi" lang="hi">
              <a href={ddKisanFakeInputsVideo.href} target="_blank" rel="noopener noreferrer">
                {ddKisanFakeInputsVideo.ctaHi}
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="band muted-band" id={seedBill2025.id}>
        <div className="wrap">
          <Reveal className="section-head">
            <p className="kicker">{seedBill2025.kicker}</p>
            <h2>{seedBill2025.title}</h2>
            <p className="lede">{seedBill2025.summary}</p>
          </Reveal>
          <div className="gallery-grid">
            {seedBill2025.photos.map((item, i) => (
              <Reveal key={item.src} as="figure" className="gallery-card" delay={(i % 3) * 70}>
                <img src={item.src} alt={item.alt} />
                <figcaption>{item.caption}</figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="kicker">Channels</p>
            <h2>Social &amp; web</h2>
          </Reveal>
          <div className="link-grid">
            {social.map((s, i) => (
              <Reveal
                key={s.id}
                as="a"
                className="link-card"
                delay={i * 50}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="link-label">{s.label}</span>
                <strong>{s.handle}</strong>
                <span className="link-go">Open</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band muted-band" id={pressClippings.id}>
        <div className="wrap">
          <Reveal className="section-head">
            <p className="kicker">{pressClippings.kicker}</p>
            <h2>{pressClippings.title}</h2>
            <p className="lede">{pressClippings.summary}</p>
          </Reveal>
          <ul className="press-clippings-grid">
            {pressClippings.items.map((item, i) => {
              const linkTarget = item.openInSameTab ? undefined : '_blank';
              const linkRel = item.openInSameTab ? undefined : 'noopener noreferrer';
              const cta = item.cta || 'View full page';
              return (
                <Reveal key={item.href} as="li" delay={i * 50}>
                  <figure className="press-clipping-card">
                    <a
                      className="press-clipping-thumb"
                      href={item.href}
                      target={linkTarget}
                      rel={linkRel}
                      aria-label={`${cta}: ${item.title}`}
                    >
                      <img src={item.thumb} alt={item.thumbAlt} loading="lazy" />
                    </a>
                    <figcaption className="press-clipping-copy">
                      <span className="media-type">{item.type}</span>
                      <h3 className="media-title">{item.title}</h3>
                      {item.subtitle ? (
                        <p className="press-clipping-subtitle">{item.subtitle}</p>
                      ) : null}
                      <p className="media-meta">
                        {item.outlet}
                        {item.when ? ` · ${item.when}` : ''}
                      </p>
                      <p className="press-clipping-caption">{item.caption}</p>
                      <a
                        className="magazine-issue-cta"
                        href={item.href}
                        target={linkTarget}
                        rel={linkRel}
                      >
                        {cta}
                      </a>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="band" id={kisanKiAwaazArchive.id}>
        <div className="wrap">
          <Reveal className="section-head">
            <p className="kicker">{kisanKiAwaazArchive.kicker}</p>
            <h2>{kisanKiAwaazArchive.title}</h2>
            <p className="lede">{kisanKiAwaazArchive.summary}</p>
          </Reveal>
          <ul className="magazine-archive-grid">
            {kisanKiAwaazArchive.issues.map((item, i) => (
              <Reveal key={item.href} as="li" delay={i * 50}>
                <a
                  className="magazine-issue-card"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${item.title} issue PDF`}
                >
                  <span className="magazine-issue-thumb">
                    <img src={item.thumb} alt={item.thumbAlt} loading="lazy" />
                  </span>
                  <span className="magazine-issue-copy">
                    <span className="media-type">{item.type}</span>
                    <span className="media-title">{item.title}</span>
                    <span className="media-meta">{item.outlet}</span>
                    <span className="magazine-issue-cta">Open PDF</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="band muted-band">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="kicker">Publications &amp; coverage</p>
            <h2>Book, magazine, opinions, interviews</h2>
          </Reveal>
          <ul className="media-list">
            {press.map((item, i) => (
              <Reveal key={item.title} as="li" delay={i * 40}>
                {item.href ? (
                  <a
                    href={item.href}
                    {...(item.href.startsWith('http') || item.href.includes('.')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    <span className="media-type">{item.type}</span>
                    <span className="media-title">
                      {item.title}
                      <span className="media-meta">
                        {' '}
                        — {item.outlet}
                        {item.when ? `, ${item.when}` : ''}
                      </span>
                    </span>
                  </a>
                ) : (
                  <div className="media-static">
                    <span className="media-type">{item.type}</span>
                    <span className="media-title">
                      {item.title}
                      <span className="media-meta">
                        {' '}
                        — {item.outlet}
                        {item.when ? `, ${item.when}` : ''}
                      </span>
                    </span>
                  </div>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="kicker">Broadcast</p>
            <h2>National television</h2>
          </Reveal>
          <div className="chip-row">
            {tvChannels.map((ch) => (
              <span className="chip" key={ch}>
                {ch}
              </span>
            ))}
          </div>
          <ul className="media-list" style={{ marginTop: 28 }}>
            {featuredMedia.map((item, i) => (
              <Reveal key={item.href} as="li" delay={i * 40}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  <span className="media-type">{item.type}</span>
                  <span className="media-title">{item.label}</span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
