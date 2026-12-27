'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { site, topics } from '@/lib/site';

export default function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);
  /* Any link on the page with data-topic preselects that topic */
  useEffect(() => {
    const pick = (e: MouseEvent) => {
      const t = (e.target as Element).closest<HTMLElement>('[data-topic]')?.dataset.topic;
      if (t) setTopic(t);
    };
    document.addEventListener('click', pick);
    return () => document.removeEventListener('click', pick);
  }, []);
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `${topic}: ${f.get('name')}`;
    const body = `Hello Daniel,\n\n${f.get('message')}\n\n${f.get('name')}`;
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form id="form" onSubmit={send}>
      <fieldset>
        <legend>What would you like to talk about?</legend>
        <div className="chips">
          {topics.map(t => <label key={t}><input type="radio" name="topic" value={t} checked={t === topic} onChange={() => setTopic(t)} /><span>{t}</span></label>)}
        </div>
      </fieldset>
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" autoComplete="name" required />
      <label htmlFor="message">Your message</label>
      <textarea id="message" name="message" rows={4} required />
      <button className="btn dark">Write the email</button>
      <p className="note">Opens in your email app, ready to send. Or write to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </form>
  );
}
