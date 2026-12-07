/**
 * Featured Articles publication archive data.
 * Source of truth: articles.json (built from OCR of original newspaper clippings).
 * Translations are complete; originalLanguage marks the authoritative OCR text.
 */
import data from './articles.json';

export const featuredArticlesUi = data.ui;
export const featuredArticles = data.articles;

export function getFeaturedArticle(slug) {
  return featuredArticles.find((a) => a.slug === slug) || null;
}
