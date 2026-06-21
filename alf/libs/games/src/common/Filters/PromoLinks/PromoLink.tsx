import { FC } from 'react';
import { AText, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { IPromoLinkProps } from './types';

import styles from './index.module.css';

const PromoLink: FC<IPromoLinkProps> = ({ name, link }) => {
  const { t } = useI18n();
  const { promos: promo, tournaments: tournament } = useGeneralRoutes();
  const links = { promo, tournament };
  const keys = { promo: 'promotions', tournament: 'tournaments' };

  return (
    <LocalizedLink
      to={link || links[name]}
      className={styles.link}
      data-role="promo-link"
    >
      <Button
        intent="quaternary"
        size="l"
        className={styles.button}
        onClick={() =>
          name === 'promo'
            ? logAction(LOG_ACTIONS.TO_PROMO_FROM_CASINO)
            : undefined
        }
        iconLeft={
          <Icon
            size="s"
            color="btn_quaternary_color_3"
            name={`icons/nav_menu/${name}`}
            className={styles.icon}
            data-role="promo-links-icon"
          />
        }
        data-role="promo-links-button"
      >
        <AText
          breed="BU"
          size="m"
          className={styles.label}
          data-role="promo-links-text"
        >
          {t(`games.filters.${keys[name]}`)}
        </AText>
      </Button>
    </LocalizedLink>
  );
};

export default PromoLink;
