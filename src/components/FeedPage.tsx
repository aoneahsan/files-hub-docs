import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import styles from './FeedPage.module.css';

interface FeedItem {
  permalink: string;
  title: string;
  description: string;
  date: number;
}

const day = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** /feed: the pages in /feed.xml, grouped by the day they last changed. */
export default function FeedPage({ items }: { items: FeedItem[] }) {
  const byDay = new Map<string, FeedItem[]>();
  for (const item of items) {
    const date = day.format(item.date);
    byDay.set(date, [...(byDay.get(date) ?? []), item]);
  }
  const days = [...byDay];
  return (
    <Layout title="Docs feed: pages that changed" description="The FilesHub docs pages that changed last, newest first, with the day each one changed and an RSS file you can follow in any feed reader you like.">
      <main className="container margin-vert--lg">
        <Heading as="h1">Docs feed</Heading>
        <p>
          The {items.length} pages that changed most recently. To follow them in a feed reader, use the{' '}
          <a href="/feed.xml">RSS file</a>. What changed and why is in the <Link to="/changelog">changelog</Link>.
        </p>
        {days.map(([date, pages]) => (
          <section key={date} className={styles.day}>
            <Heading as="h2" id={new Date(pages[0].date).toISOString().slice(0, 10)} className={styles.date}>{date}</Heading>
            <ul className={styles.pages}>
              {pages.map((page) => (
                <li key={page.permalink}>
                  <Link to={page.permalink}>{page.title}</Link>
                  <p>{page.description}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </Layout>
  );
}
