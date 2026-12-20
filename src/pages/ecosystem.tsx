import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

import { ECOSYSTEM_GROUPS, ECOSYSTEM_PRODUCTS } from '@site/src/data/ecosystem';
import styles from './ecosystem.module.css';

const list = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'More from Zaions',
  itemListElement: ECOSYSTEM_PRODUCTS.map((product, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: product.name,
    url: product.url,
  })),
};

/** `/ecosystem/`: every other Zaions product, with its site and its docs. */
export default function Ecosystem(): ReactNode {
  return (
    <Layout
      title="More from Zaions: docs and sites"
      description="The other products from the team behind FilesHub, grouped by who they are for: a line on what each one does, its website and its documentation."
    >
      <Head>
        <script type="application/ld+json">{JSON.stringify(list)}</script>
      </Head>
      <main className={`container margin-vert--xl ${styles.page}`}>
        <Heading as="h1">More from Zaions</Heading>
        <p className={styles.lead}>
          FilesHub stores files and sends email for apps like these. The same team makes all {ECOSYSTEM_PRODUCTS.length}, and most have docs of
          their own, so you can read how one works before you sign up for it.
        </p>
        <p>Last checked on 20 December 2026. <Link to="/about-the-author">Who makes them</Link></p>
        {ECOSYSTEM_GROUPS.map((group) => (
          <section key={group.id}>
            <Heading as="h2" id={group.id}>{group.title}</Heading>
            <ul className={styles.list}>
              {ECOSYSTEM_PRODUCTS.filter((product) => product.group === group.id).map((product) => (
                <li key={product.id}>
                  <img src={`/img/products/${product.id}.svg`} alt="" width="44" height="44" loading="lazy" />
                  <div>
                    <Heading as="h3" id={product.id}>{product.name}</Heading>
                    <p>{product.line}</p>
                    <p className={styles.actions}>
                      <a href={product.url} target="_blank" rel="noopener">{product.name} website</a>
                      {product.docs && <a href={product.docs} target="_blank" rel="noopener">{product.name} docs</a>}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </Layout>
  );
}
