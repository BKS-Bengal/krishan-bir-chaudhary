'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { DESH_KA_KISAN_ARTICLE } from '../../../lib/articles/desh-ka-kisan-bachega-khadya-suraksha';
import '../if-farmers-survive-food-security-will-survive-too/article.css';

const LOCALE_ORDER = ['hi', 'en', 'bn'];

export default function ArticleBody() {
  const article = DESH_KA_KISAN_ARTICLE;
  const [locale, setLocale] = useState(article.defaultLocale);
  const copy = useMemo(() => article.locales[locale] ?? article.locales.hi, [article, locale]);

  return (
    <div className="article-page">
      <section className="band">
        <div className="wrap article-page__inner">
          <nav className="article-page__nav" aria-label="Breadcrumb">
            <Link className="text-link" href="/media">
              {copy.backToMedia}
            </Link>
          </nav>

          <figure className="article-page__clipping">
            <a href={article.image} target="_blank" rel="noopener noreferrer">
              <img src={article.image} alt={article.imageAlt} loading="eager" />
            </a>
            <figcaption>
              {copy.clippingCaption}{' '}
              <a href={article.image} target="_blank" rel="noopener noreferrer">
                {copy.viewClipping}
              </a>
            </figcaption>
          </figure>

          <div
            className="article-page__lang"
            role="group"
            aria-label="Article language"
          >
            {LOCALE_ORDER.map((code) => {
              const label = article.locales[code].languageLabel;
              const selected = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  className={`article-page__lang-btn${selected ? ' is-active' : ''}`}
                  aria-pressed={selected}
                  onClick={() => setLocale(code)}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <article className="article-page__content" lang={locale}>
            <header className="article-page__header">
              <h1>{copy.headline}</h1>
              <p className="article-page__byline">{copy.author}</p>
              <p className="article-page__designation">{copy.designation}</p>
              <p className="article-page__kicker">{copy.category}</p>
            </header>

            <div className="article-page__body">
              {copy.intro.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}

              {copy.sections.map((section) => (
                <section key={section.heading} className="article-page__section">
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((p) => (
                    <p key={p.slice(0, 48)}>{p}</p>
                  ))}
                  {section.bullets ? (
                    <ul>
                      {section.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  {section.afterBullets
                    ? section.afterBullets.map((p) => <p key={p.slice(0, 48)}>{p}</p>)
                    : null}
                </section>
              ))}

              <section className="article-page__section">
                <h2>{copy.closingHeading}</h2>
                {copy.closing.map((p) => (
                  <p key={p.slice(0, 48)}>{p}</p>
                ))}
              </section>

              <p className="article-page__bio">
                <em>{copy.authorBio}</em>
              </p>
            </div>
          </article>

          <p className="article-page__download">
            <a
              className="btn btn-solid article-page__download-link"
              href={article.pdf}
              download={article.pdfFilename}
              type="application/pdf"
            >
              <svg
                className="article-page__download-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  fill="currentColor"
                  d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm1 7V3.5L18.5 9H15zM12 19.5l-4-4h2.5V12h3v3.5H16l-4 4z"
                />
              </svg>
              {copy.downloadPdf}
            </a>
          </p>

          <p className="article-page__footer-nav">
            <Link className="text-link" href="/media">
              {copy.backToMedia}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
