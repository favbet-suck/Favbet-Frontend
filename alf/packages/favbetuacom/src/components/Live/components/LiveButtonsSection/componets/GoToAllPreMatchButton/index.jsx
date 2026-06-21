import { useCallback } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { MODE } from '@namespace/sports';
import { useSportBySportSlug } from '@namespace/sports/src/store';

import styles from './index.module.css';

export const GoToAllPreMatchButton = ({ sport }) => {
  const { sportSlug, sportName, sportId } = sport;
  const preMatchCurrentSport = useSportBySportSlug(sportSlug, MODE.PRE_MATCH);
  const { eventCount = 0 } = preMatchCurrentSport || {};
  const redirectSlug = eventCount > 0 ? sportSlug : '';
  const { t } = useI18n();
  const { preMatchSport } = useGeneralRoutes();
  const logAmplitude = useLogAmplitude();

  const handleClick = useCallback(() => {
    logAction(LOG_ACTIONS.PREMATCH_CLICK, {
      sportId,
      sportName
    });
    logAmplitude({
      actionName: LOG_ACTIONS.SPORTS_BOOK_SPORT_OPEN,
      attributes: {
        sport_id: sportId,
        sport_name: sportName,
        entry_point: 'goto_button'
      },
      isMatchPath: true
    });
  }, [sportId, sportName, logAmplitude]);

  return (
    <Box className={styles.wrapper} data-role="pre-match-events-button">
      <Button
        onClick={handleClick}
        to={`${preMatchSport}/${redirectSlug}`}
        size="xl"
        component={LocalizedLink}
        intent="quaternary"
        className={styles.button}
        data-role="pre-match-all-btn"
        fullWidth={true}
      >
        <Box gap="s" align="center" justify="center" padding="0 ms">
          <AText
            size="l"
            transform="uppercase"
            color="btn_crossection_txt_color_1"
            className={styles.buttonText}
          >
            {t('sportsBook.live.gotosport', [sportName])}
          </AText>
          <Box className={styles.iconWrapper}>
            <Icon
              size="s"
              name="icons/general/nav/next-nav"
              color="btn_crossection_txt_color_2"
            />
          </Box>
        </Box>
      </Button>
    </Box>
  );
};
