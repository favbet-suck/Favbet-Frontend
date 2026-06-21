import { useEffect } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { OTHER_BONUS_TYPES, useGetBonusesCounters } from '@namespace/bonuses';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import {
  ALL_TYPES_BONUSES_COUNT,
  BONUSES_SECTION_ACTIVE,
  BONUSES_SECTION_AVAILABLE
} from '../../../../constants';
import { PromoConfig } from '../../../../store/normalize/types';

import styles from './index.module.css';

export const BonusesSectionToggle = ({
  normalizedPromoTabs
}: {
  normalizedPromoTabs: PromoConfig;
}) => {
  const isDisplayCounter = normalizedPromoTabs.bonuses?.showCounterActive;
  const counters = useUserStore('counters');
  const bonusesCount = counters[ALL_TYPES_BONUSES_COUNT];
  const { promotions: promotionsPath } = useGeneralRoutes();
  const { t } = useI18n();
  const { tag: tagPath } = useRouteParams(`${promotionsPath}/:category/:tag`);
  const fetchBonusCounter = useGetBonusesCounters([
    OTHER_BONUS_TYPES.ALL_TYPES_BONUSES
  ]);

  useEffect(() => {
    if (tagPath === BONUSES_SECTION_ACTIVE && isDisplayCounter) {
      fetchBonusCounter();
    }
  }, [isDisplayCounter, tagPath]);

  return (
    <Box className={styles.container} data-role="bonus-section-toggle">
      {[BONUSES_SECTION_AVAILABLE, BONUSES_SECTION_ACTIVE].map(
        (bonusSection) => {
          const isActive = bonusSection === tagPath;

          return (
            <Button
              key={bonusSection}
              component={LocalizedLink}
              to={`${promotionsPath}/bonuses/${bonusSection}`}
              className={clsx(styles.button, isActive && styles.active)}
              intent={isActive ? 'primary' : 'quaternary'}
              size="m"
              actionType="color3"
              data-role={`bonusSectionToggleButton_${bonusSection}`}
            >
              {t(`web.bonuses.${bonusSection}.title`)}
              {bonusSection === BONUSES_SECTION_ACTIVE &&
                isDisplayCounter &&
                bonusesCount > 0 && (
                  <Box
                    align="center"
                    justify="center"
                    className={styles.counterContainer}
                    data-role="bonus-section-button-content"
                  >
                    <AText
                      breed="R"
                      color="sc_counter_text_default"
                      size="xs"
                      data-role="bonus-section-count"
                    >
                      {bonusesCount}
                    </AText>
                  </Box>
                )}
            </Button>
          );
        }
      )}
    </Box>
  );
};
