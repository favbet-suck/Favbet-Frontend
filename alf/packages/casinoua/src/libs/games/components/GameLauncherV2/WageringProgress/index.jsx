import { useEffect } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { bonusesActions, useBonusesStore } from '@namespace/bonuses';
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

  const { amountForWager } = bsWagerBonus || {};

  if (isEmpty(bsWagerBonus) || amountForWager === null) {
    return null;
  }

  return <MainComponent />;
};

const MainComponent = () => {
  const bsWagerBonus = useBonusesStore('bsWagerBonus');

  const { wageredPercent } = bsWagerBonus;

  useEffect(() => {
    socketSubscribe({
      name: 'bonusSystemWageringProgress',
      types: ['bonusSystemWageringProgress'],
      callback: ({ data }) =>
        UPDATE_BS_WAGERING_BONUS({
          bonusData: data
        })
    });

    return () => {
      socketUnsubscribe('bonusSystemWageringProgress');
    };
  }, []);

  return (
    <Box className={styles.general}>
      <Box className={clsx([styles.amountSection])}>
        <AText breed="B" size="m">
          {Math.floor(wageredPercent) || 0} %
        </AText>

        <Box className={styles.backBg} />
      </Box>
      <Box
        align="center"
        className={clsx([styles.animationContainer, styles.animationBtn])}
      >
        <Icon
          name="icons/user_menu/bonuses"
          size="l"
          color="btn_primary_txt_color_3"
        />
      </Box>
    </Box>
  );
};
