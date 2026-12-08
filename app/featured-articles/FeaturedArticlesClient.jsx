'use client';

import Link from 'next/link';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  GLOBAL_AGRICULTURE_FEATURE,
  getGlobalAgricultureLocale,
} from '../../lib/articles/global-agriculture-imported-fruits';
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

function originalLanguageLabel(code, ui) {
  if (code === 'hi') return ui.langHi;
  if (code === 'bn') return ui.langBn;
  return ui.langEn;
}

function GlobalAgricultureSpotlight({ locale }) {
  const feature = GLOBAL_AGRICULTURE_FEATURE;
  const copy = getGlobalAgricultureLocale(locale);

  return (
    <article className="ga-spotlight" aria-labelledby="ga-spotlight-title">
      <figure className="ga-spotlight-media">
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
      <div className="ga-spotlight-copy">
        <p className="ga-spotlight-kicker">{copy.category}</p>
        <h2 id="ga-spotlight-title" className="ga-spotlight-title">
          {copy.headline}
        </h2>
        <p className="ga-spotlight-meta">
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
        <p className="ga-spotlight-summary">{copy.summary}</p>
        <div className="ga-spotlight-actions">
          <Link className="ga-cta ga-cta-primary" href={feature.path}>
            {copy.readFull}
          </Link>
          <a
            className="ga-cta ga-cta-secondary"
            href={feature.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.readOriginal}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedArticlesClient() {
  const [locale, setLocale] = useState('en');
  const [activeId, setActiveId] = useState(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const dialogTitleId = useId();
  const articles = useMemo(() => featuredArticles, []);
  const ui = featuredArticlesUi[locale] || featuredArticlesUi.en;
  const activeArticle = useMemo(
    () => articles.find((article) => article.id === activeId) || null,
    [activeId, articles],
  );

  const openArticle = (id, buttonEl) => {
    triggerRef.current = buttonEl || null;
    setActiveId(id);
  };

  const closeArticle = () => {
    setActiveId(null);
  };

  useEffect(() => {
    if (!activeArticle) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeArticle();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeRef.current?.focus();
    }, 0);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [activeArticle]);

  useEffect(() => {
    if (activeArticle) return undefined;
    const button = triggerRef.current;
    if (button && typeof button.focus === 'function') {
      button.focus();
    }
    return undefined;
  }, [activeArticle]);

  return (
    <div className="fa-page">
      <section className="fa-band">
        <div className="wrap fa-wrap">
          <header className="fa-intro">
            <p className="fa-kicker">Archive</p>
            <h1>{ui.pageTitle}</h1>
            <p className="fa-subtitle">{ui.pageSubtitle}</p>
            <p className="fa-intro-copy">{ui.pageIntro}</p>
          </header>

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

          <GlobalAgricultureSpotlight locale={locale} />

          <div className="fa-grid">
            {articles.map((article, index) => {
              const headline = article.headlines[locale] || article.headlines.original;
              const dateLabel =
                article.dateVerified && article.date ? article.date : ui.undated;
              const languageLabel = originalLanguageLabel(article.originalLanguage, ui);

              return (
                <article key={article.id} className="fa-card" id={article.id}>
                  <div className="fa-card-media">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>

                  <div className="fa-card-body">
                    <h2 className="fa-card-title" lang={locale}>
                      {headline}
                    </h2>
                    <p className="fa-card-byline">{article.author}</p>
                    <p className="fa-card-meta">
                      <span>{article.publication}</span>
                      <span className="fa-meta-sep" aria-hidden="true">
                        ·
                      </span>
                      <span>{dateLabel}</span>
                    </p>
                    <p className="fa-card-lang">
                      {ui.originalLanguage}: {languageLabel}
                    </p>
                    <button
                      type="button"
                      className="fa-read-more"
                      aria-haspopup="dialog"
                      onClick={(event) => openArticle(article.id, event.currentTarget)}
                    >
                      {ui.readMore}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {activeArticle ? (
        <div
          className="fa-dialog-root"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeArticle();
          }}
        >
          <div
            className="fa-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={dialogTitleId}
          >
            <div className="fa-dialog-toolbar">
              <a
                className="fa-pdf"
                href={activeArticle.pdf}
                download={activeArticle.pdfFilename}
                type="application/pdf"
              >
                <PdfIcon />
                {ui.downloadPdf}
              </a>
              <button
                ref={closeRef}
                type="button"
                className="fa-close"
                onClick={closeArticle}
              >
                {ui.close}
              </button>
            </div>

            <div className="fa-dialog-scroll">
              <figure className="fa-dialog-media">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt}
                  loading="eager"
                  decoding="async"
                />
              </figure>

              <header className="fa-dialog-header">
                <h2 id={dialogTitleId} lang={locale}>
                  {activeArticle.headlines[locale] || activeArticle.headlines.original}
                </h2>
                <p className="fa-dialog-byline">{activeArticle.author}</p>
                <p className="fa-dialog-meta">
                  <span>{activeArticle.publication}</span>
                  <span className="fa-meta-sep" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {activeArticle.dateVerified && activeArticle.date
                      ? activeArticle.date
                      : ui.undated}
                  </span>
                  <span className="fa-meta-sep" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {ui.originalLanguage}:{' '}
                    {originalLanguageLabel(activeArticle.originalLanguage, ui)}
                  </span>
                </p>
              </header>

              <p className="fa-note">
                {locale === activeArticle.originalLanguage
                  ? ui.originalNote
                  : ui.translationNote}
              </p>

              <div className="fa-body" lang={locale}>
                {(activeArticle.bodies[locale] || activeArticle.bodies.original).map(
                  (paragraph, i) => {
                    const heading = looksLikeHeading(
                      paragraph,
                      activeArticle.originalLanguage,
                    );
                    return (
                      <p
                        key={`${activeArticle.id}-${locale}-${i}`}
                        className={heading ? 'is-heading' : undefined}
                      >
                        {paragraph}
                      </p>
                    );
                  },
                )}
                {activeArticle.authorBio ? (
                  <p className="fa-bio">
                    <em>{activeArticle.authorBio}</em>
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
