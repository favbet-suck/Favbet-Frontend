import { FC } from 'react';
import { Box } from '@alf/uikit';
import PromoLink from './PromoLink';
import { IPromoLinksProps } from './types';

import styles from './index.module.css';

const PromoLinks: FC<IPromoLinksProps> = ({ config }) => {
  const { tournamentsURL, promotionsURL } = config;

  if (!promotionsURL && !tournamentsURL) {
    return null;
  }

  return (
    <Box
      className={styles.linksWrap}
      justify="center"
      data-role="casino-promo-link"
    >
      {tournamentsURL && <PromoLink name="tournament" link={tournamentsURL} />}
      {promotionsURL && <PromoLink name="promo" link={promotionsURL} />}
    </Box>
  );
};

export default PromoLinks;
