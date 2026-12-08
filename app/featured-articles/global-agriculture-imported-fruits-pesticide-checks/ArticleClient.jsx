'use client';

import { useState } from 'react';
import {
  GLOBAL_AGRICULTURE_FEATURE,
  getGlobalAgricultureLocale,
} from '../../../lib/articles/global-agriculture-imported-fruits';

const LOCALE_ORDER = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'bn', label: 'বাংলা' },
];

export default function GlobalAgricultureArticleClient() {
  const [locale, setLocale] = useState('en');
  const feature = GLOBAL_AGRICULTURE_FEATURE;
  const copy = getGlobalAgricultureLocale(locale);

  return (
    <article className="ga-article" lang={locale}>
      <div className="fa-lang" role="group" aria-label="Article language">
        {LOCALE_ORDER.map(({ code, label }) => {
          const selected = locale === code;
          return (
            <button
              key={code}
              type="button"
              className={`fa-lang-btn${selected ? ' is-active' : ''}`}
              aria-pressed={selected}
              onClick={() => setLocale(code)}
            >
              {label}
            </button>
          );
        })}
      </div>

      <p className="ga-article-kicker">{copy.category}</p>
      <h1 className="ga-article-title">{copy.headline}</h1>
      <p className="ga-article-meta">
        <span>{feature.publisher}</span>
        <span className="fa-meta-sep" aria-hidden="true">
          ·
        </span>
        <span>{feature.section}</span>
        <span className="fa-meta-sep" aria-hidden="true">
          ·
        </span>
        <time dateTime={feature.dateIso}>{feature.date}</time>
      </p>

      <figure className="ga-article-figure">
        <img
          src={feature.image}
          alt={copy.imageAlt}
          width={feature.imageWidth}
          height={feature.imageHeight}
          loading="eager"
          decoding="async"
        />
        <figcaption>{copy.imageCaption}</figcaption>
      </figure>

      <div className="ga-article-body">
        <h2>{copy.leadTitle}</h2>
        {copy.lead.map((paragraph) => (
          <p key={paragraph.slice(0, 56)}>{paragraph}</p>
        ))}

        {copy.sections.map((section) => (
          <section key={section.heading} className="ga-article-section">
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph.slice(0, 56)}>{paragraph}</p>
            ))}
            {section.bullets?.length ? (
              <ul>
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.afterBullets?.map((paragraph) => (
              <p key={paragraph.slice(0, 56)}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>

      <p className="ga-article-actions">
        <a
          className="ga-cta ga-cta-primary"
          href={feature.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {copy.readOriginal}
        </a>
      </p>
    </article>
  );
}
