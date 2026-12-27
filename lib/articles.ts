import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

/* Every .md file in content/articles becomes a page. The file name is the web address. */
const dir = path.join(process.cwd(), 'content/articles');

export type Article = { slug: string; title: string; summary: string; date: string; topic: string; image: string; alt: string; minutes: number; html: string };

export function getArticle(slug: string): Article {
  const { data, content } = matter(fs.readFileSync(path.join(dir, `${slug}.md`), 'utf8'));
  for (const key of ['title', 'summary', 'date', 'topic', 'image', 'alt'])
    if (!data[key]) throw new Error(`content/articles/${slug}.md is missing "${key}" at the top of the file`);
  return {
    slug, title: data.title, summary: data.summary, topic: data.topic, image: data.image, alt: data.alt,
    date: new Date(data.date).toISOString().slice(0, 10),
    minutes: Math.max(1, Math.round(content.split(/\s+/).length / 200)),
    html: marked.parse(content, { async: false }),
  };
}

export const getArticles = () =>
  fs.readdirSync(dir).filter(f => f.endsWith('.md')).map(f => getArticle(f.slice(0, -3))).sort((a, b) => b.date.localeCompare(a.date));

export const niceDate = (d: string) =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
