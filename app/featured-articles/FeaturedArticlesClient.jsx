'use client';

import { useMemo, useState } from 'react';
import { featuredArticles, featuredArticlesUi } from '../../lib/featured-articles';

const LOCALE_ORDER = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'bn', label: 'বাংলা' },
];

function looksLikeHeading(text, originalLanguage) {
  if (!text) return false;
  const t = text.trim();
  if (t.length > 90) return false;
  if (originalLanguage === 'en' && /^[A-Z0-9][A-Z0-9 \-–—:,'’()]{8,}$/.test(t)) return true;
  if (/^\d+[\.\)]\s/.test(t)) return true;
  return false;
}

function PdfIcon() {
  return (
    <svg className="fa-pdf-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm1 7V3.5L18.5 9H15zM12 19.5l-4-4h2.5V12h3v3.5H16l-4 4z"
      />
    </svg>
  );
}

export default function FeaturedArticlesClient() {
  const [locale, setLocale] = useState('en');
  const [expanded, setExpanded] = useState(() => ({}));
  const ui = featuredArticlesUi[locale] || featuredArticlesUi.en;

  const articles = useMemo(() => featuredArticles, []);

  const toggle = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="fa-page">
      <section className="band">
        <div className="wrap">
          <div className="fa-intro">
            <p className="kicker">Archive</p>
            <h1>{ui.pageTitle}</h1>
            <p className="lede">{ui.pageSubtitle}</p>
          </div>

          <div className="fa-lang" role="group" aria-label={ui.langGroup}>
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

          <div className="fa-list">
            {articles.map((article, index) => {
              const isOpen = Boolean(expanded[article.id]);
              const panelId = `fa-panel-${article.id}`;
              const headline = article.headlines[locale] || article.headlines.original;
              const body = article.bodies[locale] || article.bodies.original;
              const isOriginalLocale = locale === article.originalLanguage;
              const metaParts = [
                article.author,
                article.publication,
                article.dateVerified && article.date ? article.date : ui.undated,
              ].filter(Boolean);

              return (
                <article key={article.id} className="fa-block" id={article.id}>
                  <figure className="fa-clipping">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </figure>

                  <h2 className="fa-headline" lang={locale}>
                    {headline}
                  </h2>
                  <p className="fa-meta">{metaParts.join(' · ')}</p>

                  {!isOpen ? (
                    <button
                      type="button"
                      className="fa-toggle"
                      aria-expanded="false"
                      aria-controls={panelId}
                      onClick={() => toggle(article.id)}
                    >
                      {ui.readMore}
                    </button>
                  ) : null}

                  {isOpen ? (
                    <div className="fa-expanded" id={panelId}>
                      <div className="fa-expanded-head">
                        <h3 className="fa-ocr-heading">{ui.ocrHeading}</h3>
                        <a
                          className="fa-pdf"
                          href={article.pdf}
                          download={article.pdfFilename}
                          type="application/pdf"
                        >
                          <PdfIcon />
                          {ui.downloadPdf}
                        </a>
                      </div>

                      <p className="fa-note">
                        {isOriginalLocale ? ui.originalNote : ui.translationNote}
                      </p>

                      <div className="fa-body" lang={locale}>
                        {body.map((paragraph, i) => {
                          const heading = looksLikeHeading(paragraph, article.originalLanguage);
                          return (
                            <p
                              key={`${article.id}-${locale}-${i}`}
                              className={heading ? 'is-heading' : undefined}
                            >
                              {paragraph}
                            </p>
                          );
                        })}
                        {article.authorBio ? (
                          <p className="fa-bio">
                            <em>{article.authorBio}</em>
                          </p>
                        ) : null}
                      </div>

                      <div className="fa-show-less">
                        <button
                          type="button"
                          className="fa-toggle"
                          aria-expanded="true"
                          aria-controls={panelId}
                          onClick={() => toggle(article.id)}
                        >
                          {ui.showLess}
                        </button>
                      </div>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
