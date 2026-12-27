import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticle, getArticles, niceDate } from '@/lib/articles';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getArticles().map(a => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return { title: a.title, description: a.summary, openGraph: { type: 'article', title: a.title, description: a.summary, publishedTime: a.date, images: [a.image] } };
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  return (
    <article>
      <div className="page-head">
        <h1>{a.title}</h1>
        <p>{a.summary}</p>
        <small>{niceDate(a.date)}, {a.minutes} min read</small>
      </div>
      <div className="prose">
        <div dangerouslySetInnerHTML={{ __html: a.html }} />
        <p className="prose-end"><Link href="/articles/">All articles</Link> <a className="btn" href="/#contact">Work with me</a></p>
      </div>
    </article>
  );
}
