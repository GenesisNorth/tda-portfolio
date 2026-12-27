import Link from 'next/link';
import { niceDate, type Article } from '@/lib/articles';

export default function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <ul className="cards">
      {articles.map(a => (
        <li key={a.slug}>
          <Link href={`/articles/${a.slug}/`}>
            <img src={a.image} alt="" loading="lazy" />
            <span>{a.topic}</span>
            <h3>{a.title}</h3>
            <p>{a.summary}</p>
            <time dateTime={a.date}>{niceDate(a.date)}</time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
