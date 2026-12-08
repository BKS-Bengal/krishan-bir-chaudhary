import { buildMetadata } from '../../lib/seo';
import FeaturedArticlesClient from './FeaturedArticlesClient';
import './featured-articles.css';

export const metadata = buildMetadata({
  title: 'Featured Articles',
  description:
    'International media coverage, newspaper articles, opinion columns and published writings by and about Krishan Bir Chaudhary — including Global Agriculture reporting on Bharatiya Krishak Samaj food-safety advocacy.',
  path: '/featured-articles',
  image: {
    url: '/media/featured-articles/global-agriculture-imported-fruits-feature.webp',
    width: 1024,
    height: 576,
    alt: 'Illustrative photograph of fresh red apples representing imported fresh fruit in the context of food safety monitoring.',
  },
});

export default function FeaturedArticlesPage() {
  return <FeaturedArticlesClient />;
}
