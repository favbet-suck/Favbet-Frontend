import { useCallback } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { MODE } from '../../constants';
import { useSportBySportSlug } from '../../store';

import styles from './index.module.css';

export const BaseAllPreMatchSportButton = ({ sport }) => {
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
    <Box className={styles.buttonWrapper} data-role="pre-match-sport-button">
      <Button
        onClick={handleClick}
        to={`${preMatchSport}/${redirectSlug}`}
        size="l"
        component={LocalizedLink}
        actionType="color3"
        intent="quaternary"
        className={styles.button}
        data-role="pre-match-all-btn"
      >
        <AText breed="BU" size="m" className={styles.gotoAll}>
          {t('sportsBook.live.gotosport', [sportName])}
          <Icon
            size="s"
            name="icons/general/nav/go-to"
            className={styles.gotoAllIcon}
          />
        </AText>
      </Button>
    </Box>
  );
};
