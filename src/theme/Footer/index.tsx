import type { ReactNode } from 'react';
import { useLocation } from '@docusaurus/router';
import FooterOriginal from '@theme-original/Footer';
import EcosystemBand from '@site/src/components/EcosystemBand';

/** The shared footer, with the team's other products above it. */
export default function Footer(): ReactNode {
  const { pathname } = useLocation();
  return (
    <>
      {!pathname.startsWith('/ecosystem') && <EcosystemBand />}
      <FooterOriginal />
    </>
  );
}
