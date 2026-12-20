import roster from './ecosystem-products.json';

export type EcosystemGroup = 'build' | 'clean' | 'apps';

/** One of the other Zaions products, with the line FilesHub uses for it. */
export interface EcosystemProduct {
  readonly id: string;
  readonly name: string;
  readonly url: string;
  readonly docs: string | null;
  readonly group: EcosystemGroup;
  readonly line: string;
}

export const ECOSYSTEM_PRODUCTS = roster.products as readonly EcosystemProduct[];
/** The products shown above the footer of every page. */
export const ECOSYSTEM_BAND = ECOSYSTEM_PRODUCTS.slice(0, roster.onEveryPage);
export const ECOSYSTEM_CHECKED: string = roster.checked;
export const ECOSYSTEM_GROUPS: readonly { id: EcosystemGroup; title: string }[] = [
  { id: 'build', title: 'For people who build things' },
  { id: 'clean', title: 'For a computer that is running out of space' },
  { id: 'apps', title: 'For everyone else' },
];
