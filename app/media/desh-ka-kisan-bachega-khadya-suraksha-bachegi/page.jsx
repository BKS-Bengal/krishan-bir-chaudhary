import { DESH_KA_KISAN_ARTICLE } from '../../../lib/articles/desh-ka-kisan-bachega-khadya-suraksha';
import { buildMetadata } from '../../../lib/seo';
import ArticleBody from './ArticleBody';

const article = DESH_KA_KISAN_ARTICLE;

export const metadata = buildMetadata({
  title: article.locales.hi.headline,
  description: article.metaDescription,
  path: article.path,
  type: 'article',
});

export default function DeshKaKisanArticlePage() {
  return <ArticleBody />;
}
