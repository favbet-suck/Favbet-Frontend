import { useEffect } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { bonusesActions, useBonusesStore } from '@namespace/bonuses/src/store';
import type { BsSocketWagerBonusType } from '@namespace/bonuses/src/types';
import { useOtherSettings } from '@namespace/cms/src';
import { Icon } from '@namespace/icons2';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';

import styles from './index.module.css';

const { FETCH_WAGER_BONUSES, UPDATE_BS_WAGERING_BONUS } = bonusesActions;

export const WageringProgress = () => {
  const bsWagerBonus = useBonusesStore('bsWagerBonus');
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();

  useEffect(() => {
    FETCH_WAGER_BONUSES({ isPreWagerBonusesEnabled });
  }, []);

  const { amountForWager = null } = bsWagerBonus || {};

  if (isEmpty(bsWagerBonus) || amountForWager === null) {
    return null;
  }

  return <MainComponent />;
};

const MainComponent = () => {
  const bsWagerBonus = useBonusesStore('bsWagerBonus') || {};

  const { wageredPercent = 0 } = bsWagerBonus;

  useEffect(() => {
    socketSubscribe({
      name: 'bonusSystemWageringProgress',
      types: ['bonusSystemWageringProgress'],
      callback: ({ data }: { data: BsSocketWagerBonusType }) =>
        UPDATE_BS_WAGERING_BONUS({
          bonusData: data
        })
    });

    return () => {
      socketUnsubscribe('bonusSystemWageringProgress');
    };
  }, []);

  return (
    <Box>
      <Icon size="l" color="notification_icon" name="icons/user_menu/wager" />
      <Box align="center" justify="center" className={styles.wageredPercent}>
        <AText size="2xs" color="notification_txt_color_1" breed="B">
          {Math.floor(wageredPercent || 0)}%
        </AText>
      </Box>
    </Box>
  );
};
