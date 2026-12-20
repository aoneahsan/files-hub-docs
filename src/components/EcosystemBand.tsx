import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { ECOSYSTEM_BAND, ECOSYSTEM_PRODUCTS } from '@site/src/data/ecosystem';
import styles from './EcosystemBand.module.css';

/** "More from Zaions" above the footer of every page except `/ecosystem/`, which is the full list. */
export default function EcosystemBand(): ReactNode {
  return (
    <section className={styles.band} aria-labelledby="more-from-zaions">
      <div className="container">
        <h2 id="more-from-zaions">More from Zaions</h2>
        <ul className={styles.list}>
          {ECOSYSTEM_BAND.map((product) => (
            <li key={product.id}>
              <img src={`/img/products/${product.id}.svg`} alt="" width="32" height="32" loading="lazy" />
              <div>
                <a href={product.url} target="_blank" rel="noopener">{product.name}</a>
                <p>{product.line}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link className={styles.all} to="/ecosystem">See all {ECOSYSTEM_PRODUCTS.length}</Link>
      </div>
    </section>
  );
}
