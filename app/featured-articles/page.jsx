import { buildMetadata } from '../../lib/seo';
import FeaturedArticlesClient from './FeaturedArticlesClient';
import './featured-articles.css';

export const metadata = buildMetadata({
  title: 'Featured Articles',
  description:
    'Featured newspaper articles, opinion columns and published writings by Krishan Bir Chaudhary — original clippings, full transcriptions and PDF downloads.',
  path: '/featured-articles',
});

export default function FeaturedArticlesPage() {
  return <FeaturedArticlesClient />;
}
