import Link from 'next/link';
import ArticleList from '@/components/ArticleList';
import Clip from '@/components/Clip';
import ContactForm from '@/components/ContactForm';
import Count from '@/components/Count';
import Photo from '@/components/Photo';
import Seismic from '@/components/Seismic';
import Work from '@/components/Work';
import { getArticles } from '@/lib/articles';
import { countries, focus, journey, offers, organisations, stats, talks } from '@/lib/site';

export default function Home() {
  return (
    <>
      <section className="hero" id="top">
        <Seismic />
        <Photo full={1488} className="portrait" src="/assets/daniel-abe-portrait.webp" alt="Daniel Abe in a dark teal double-breasted suit" width={1488} height={1764} fetchPriority="high" />
        <div className="hero-text">
          <h1>Daniel<br />Abe</h1>
          <p className="hero-line">I build at the intersection of energy, strategy, leadership and impact.</p>
          <div className="actions">
            <a className="btn" href="#contact">Work with me</a>
            <a className="btn ghost" href="#contact" data-topic="Speaking">Book me to speak</a>
          </div>
        </div>
      </section>

      <Work />

      <section className="focus" id="focus">
        <div className="focus-head">
          <h2>Seven layers of focus</h2>
          <p>From the reservoir to the balance sheet, these are the areas I care most about. Open a layer to see what draws me to it.</p>
        </div>
        <div className="strata">
          {focus.map(([title, text], i) => <details key={title} name="layer" open={i === 0}><summary>{title}</summary><p>{text}</p></details>)}
        </div>
      </section>

      <section className="evidence" id="evidence">
        <div className="paper">
          <Clip name="nape-title" label="Daniel Abe opening his paper presentation at NAPE 2026" />
          <div>
            <h2>More barrels start with people.</h2>
            <p>At the 44th NAPE Annual International Conference in Lagos, I presented a paper co-authored with Imade Ekunwe: <em>Unlocking More Barrels Through Human Capital: Geoscience Education and Workforce Development for Sustainable Reserve Growth in Nigeria.</em></p>
            <p>Unlocking more barrels requires more than technology and investment. It requires skilled people, quality geoscience education and a workforce equipped for the future.</p>
            <Link className="btn" href="/articles/unlocking-more-barrels/">Read about the paper</Link>
          </div>
        </div>
        <div className="clips">
          <figure><Clip name="nape-reserves" label="Daniel Abe on Nigeria's reserve ambitions" /><figcaption>Nigeria&apos;s reserve and production ambitions</figcaption></figure>
          <figure><Clip name="nape-discussion" label="Daniel Abe discussing education and training" /><figcaption>What education and training must deliver</figcaption></figure>
        </div>

        <div className="pitch-head">
          <h2>From ideas to impact.</h2>
          <p>At the same conference I moderated the NAPE Young Professionals EnergyTech Pitch-a-Thon 2.0, sponsored by Heirs Energies, where young innovators pitched solutions to real industry problems. <Link href="/articles/from-ideas-to-impact/">Read what I saw</Link></p>
        </div>
        <div className="mosaic">
          <Photo full={1600} src="/media/pitch-stage.webp" alt="Daniel Abe moderating beneath the NAPE-YP EnergyTech Pitchathon 2026 banner" loading="lazy" />
          <Photo full={1100} src="/media/pitch-host.webp" alt="Daniel Abe speaking into a microphone at the lectern" loading="lazy" />
          <Photo full={1800} sizes="(max-width: 760px) 80vw, 92vw" src="/media/pitch-audience.webp" alt="A full conference hall at the Pitch-a-Thon" loading="lazy" />
          <Photo full={1200} src="/media/pitch-finalist.webp" alt="Daniel Abe on stage with a finalist" loading="lazy" />
          <Photo full={1600} src="/media/pitch-group.webp" alt="Participants, judges and organisers together on stage" loading="lazy" />
        </div>
      </section>

      <section className="people" id="people">
        <div className="people-hero">
          <img src="/assets/stage-2.webp" alt="Daniel Abe speaking on stage with a raised fist" width={1042} height={1040} loading="lazy" />
          <div>
            <h2>Talent should not be limited by access.</h2>
            <p>My ambition extends beyond my professional title. I care deeply about leadership and developing people. That is why I founded Grow With TDA.</p>
            <p>Through youth advocacy, mentorship, speaking and capacity building, I have had the privilege of contributing to the growth of thousands of young people. The right knowledge, exposure, relationships and opportunities can radically change the trajectory of a young person&apos;s life.</p>
          </div>
        </div>
        <dl className="stats">
          {stats.map(([n, label]) => <div key={label}><dt>{label}</dt><Count to={n} /></div>)}
        </dl>
        <div className="reach">
          <div><h3>Clients in nine countries</h3><ul>{countries.map(c => <li key={c}>{c}</li>)}</ul></div>
          <div><h3>Some organisations I have worked with</h3><ul>{organisations.map(c => <li key={c}>{c}</li>)}</ul></div>
        </div>
        <div className="offers">
          {offers.map(([title, text, topic, cta]) => <article key={title}><h3>{title}</h3><p>{text}</p><a href="#contact" data-topic={topic}>{cta}</a></article>)}
        </div>
      </section>

      <section className="journey" id="journey">
        <h2>The journey so far</h2>
        <ol>{journey.map(([year, title, text]) => <li key={title}><time>{year}</time><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
      </section>

      <section className="book" id="book">
        <img src="/media/book.webp" alt="The book Dominating That Mountain of Influence by Daniel Abe" loading="lazy" />
        <div>
          <h2>Dominating That Mountain of Influence</h2>
          <p>My book on standing tall, embracing your calling and turning your mountain into a place of real influence. Foreword by Daniel Olawande.</p>
          <a className="btn dark" href="#contact" data-topic="Collaboration">Ask about the book</a>
        </div>
      </section>

      <section className="speaking" id="speaking">
        <div className="stage">
          <img src="/assets/stage-1.webp" alt="Daniel Abe at a lectern, pointing to the audience" width={1040} height={1040} loading="lazy" />
          <img src="/assets/stage-3.webp" alt="Daniel Abe speaking, seen from the audience" width={1034} height={1000} loading="lazy" />
        </div>
        <div className="talks">
          <h2>On stage</h2>
          <ul>{talks.map(([event, topic]) => <li key={event}><h3>{event}</h3><p>{topic}</p></li>)}</ul>
          <a className="btn" href="#contact" data-topic="Speaking">Book me for your event</a>
        </div>
      </section>

      <section className="writing" id="articles">
        <div className="writing-head"><h2>Articles</h2><Link href="/articles/">See all articles</Link></div>
        <ArticleList articles={getArticles().slice(0, 3)} />
      </section>

      <section className="contact" id="contact">
        <div className="contact-text">
          <h2>I want to leave systems better than I found them.</h2>
          <p>I don&apos;t want to simply build a successful career. I want one that creates value and opens doors for others. If excellence is your standard, we will work exceptionally well together.</p>
          <ContactForm />
        </div>
        <Photo full={1200} className="smile" src="/assets/daniel-abe-smiling.webp" alt="Daniel Abe smiling in a teal pinstripe suit" width={1200} height={1219} loading="lazy" />
      </section>
    </>
  );
}
