import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

import facts from '@site/seo/project.seo.json';
import { GUIDES, HOME_UPDATED, QUESTIONS, START, STEPS, type HomeLink } from '@site/src/data/home';
import { PRIMARY_PLATFORM } from '@site/src/data/platforms';
import styles from './index.module.css';

const UPLOAD = `curl -X POST https://fileshub.zaions.com/api/v1/objects \\
  -H "X-API-Key: fh_live_xxx" \\
  -F "file=@photo.jpg" \\
  -F "visibility=public"`;

const ANSWER = `{
  "public_id": "01JDKQ…",
  "visibility": "public",
  "size_bytes": 524288,
  "url": "https://fileshub.zaions.com/api/v1/objects/01JDKQ…"
}`;

const day = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const prices = facts.pricing.map((plan) => plan.price);
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://fileshub.zaions.com/#app',
      name: facts.name,
      url: 'https://fileshub.zaions.com',
      description: facts.definition,
      applicationCategory: facts.category,
      operatingSystem: facts.platforms.join(', '),
      datePublished: facts.releaseDate,
      author: { '@id': 'https://aoneahsan.com/#person' },
      publisher: { '@id': 'https://zaions.com/#org' },
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'USD',
        lowPrice: Math.min(...prices),
        highPrice: Math.max(...prices),
        offerCount: prices.length,
        url: 'https://fileshub.zaions.com/pricing',
      },
    },
    {
      '@type': 'HowTo',
      name: 'Store your first file with FilesHub',
      step: STEPS.map((step, index) => ({ '@type': 'HowToStep', position: index + 1, name: step.name, text: step.text })),
    },
  ],
};

function LinkList({ links }: { readonly links: readonly HomeLink[] }): ReactNode {
  return (
    <ul className={styles.links}>
      {links.map((link) => (
        <li key={link.to}>
          <Link to={link.to}>{link.title}</Link>
          <p>{link.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** A short code sample without the highlighter, which would be the heaviest script on this page. */
function Sample({ title, code }: { readonly title: string; readonly code: string }): ReactNode {
  return (
    <figure className={styles.sample}>
      <figcaption>{title}</figcaption>
      <pre tabIndex={0}><code>{code}</code></pre>
    </figure>
  );
}

/** The docs front page: what FilesHub is, the first file, where to read next, and the first questions. */
export default function Home(): ReactNode {
  return (
    <Layout
      title="API docs: files, email, utilities"
      description="Documentation for FilesHub, the utility backend beside your own. Store a file, send an email or call one of 50+ utilities with a single API key."
    >
      <Head>
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Head>
      <main>
        <header className={styles.hero}>
          <div className={`container ${styles.heroGrid}`}>
            <div>
              <Heading as="h1" className={styles.heroTitle}>FilesHub documentation</Heading>
              <p className={styles.lead}>{facts.definition}</p>
              <div className={styles.buttons}>
                <Link className="button button--primary button--lg" to="/getting-started/quick-start">Store your first file</Link>
                <Link className="button button--secondary button--lg" to="/api/overview">API reference</Link>
              </div>
              <p className={styles.also}>
                <Link href={PRIMARY_PLATFORM.href}>{PRIMARY_PLATFORM.name}</Link>
                <Link href="https://fileshub.zaions.com/pricing">Prices</Link>
                <Link to="/apps">All apps</Link>
              </p>
              <p className={styles.updated}>Updated <time dateTime={HOME_UPDATED}>{day.format(new Date(HOME_UPDATED))}</time></p>
            </div>
            <div className={styles.exchange}>
              <Sample title="You send" code={UPLOAD} />
              <Sample title="You get back (201)" code={ANSWER} />
            </div>
          </div>
        </header>

        <section className={styles.section}>
          <div className="container">
            <Heading as="h2" id="first-file">Your first file in three steps</Heading>
            <ol className={styles.steps}>
              {STEPS.map((step) => (
                <li key={step.name}>
                  <Heading as="h3" id={step.name.toLowerCase().replace(/\s+/g, '-')}>{step.name}</Heading>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <p>
              No key yet? <Link href="https://fileshub.zaions.com/contact">Ask for access</Link> and say what your app stores or sends.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`container ${styles.split}`}>
            <div>
              <Heading as="h2" id="start-here">Start here</Heading>
              <LinkList links={START} />
            </div>
            <div>
              <Heading as="h2" id="guides">Guides for a job you have today</Heading>
              <LinkList links={GUIDES} />
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`container ${styles.narrow}`}>
            <Heading as="h2" id="where-it-stops">Where FilesHub stops</Heading>
            <p>
              It is not a database, a sign-in service or a place to run your code. It keeps files in one region, so put a CDN in front if people
              far away need large ones quickly. It has no free plan: a call to a service your project doesn't pay for answers 402 and names the service.
            </p>
            <p>
              For the exact shape of every request, read the <Link to="/api/overview">API reference</Link> or download{' '}
              <a href="https://fileshub-docs.zaions.com/openapi.json">the OpenAPI file</a>. If a call fails,{' '}
              <Link to="/api/errors-and-limits">Errors and limits</Link> lists each status code and what to do about it.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`container ${styles.narrow}`}>
            <Heading as="h2" id="questions">Questions people ask first</Heading>
            {QUESTIONS.map(({ question, answer }) => (
              <div key={question} className={styles.question}>
                <Heading as="h3" id={question.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '')}>{question}</Heading>
                <p>{answer}</p>
              </div>
            ))}
            <p>
              <Link to="/faq">More questions and answers</Link>, or write to <a href="mailto:aoneahsan@gmail.com">aoneahsan@gmail.com</a>.
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
