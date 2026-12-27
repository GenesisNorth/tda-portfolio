import type { Metadata } from 'next';
import ArticleList from '@/components/ArticleList';
import { getArticles } from '@/lib/articles';

export const metadata: Metadata = { title: 'Articles', description: 'Daniel Abe on energy, careers, innovation and leadership.' };

export default function Articles() {
  return (
    <>
      <div className="page-head"><h1>Articles</h1><p>On energy, careers, innovation and developing people.</p></div>
      <section className="writing"><ArticleList articles={getArticles()} /></section>
    </>
  );
}
