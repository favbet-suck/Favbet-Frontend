import { useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { Icon } from '@namespace/icons2';
import { useSearchParams } from '@namespace/router';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import { useActiveWalletFields, useUserStore } from '@namespace/user/src/store';
import { bonusesActions, useWagerBonuses } from '../../store';
import { useConvertationConfig } from '../../store/selectors';
import { BsSocketWagerBonusType } from '../../types';
import { WagerBonus } from './WagerBonus';

import styles from './index.module.css';

const { FETCH_WAGER_BONUSES, UPDATE_BS_WAGERING_BONUS } = bonusesActions;

const WagerBonuses = ({
  classNames = {},
  displayMoreIcon = 'icons/general/nav/collapse',
  displayLessIcon = 'icons/general/nav/expand',
  iconColor = 'btn_primary_txt_color_4',
  iconSize = 's',
  wagerBonusProps,
  wagerBonusClassNames = {},
  progressBarClassNames = {},
  isNeedLoad = true,
  isUseCurrencyFromBonus = false
}: {
  classNames?: Record<string, string>;
  displayMoreIcon?: string;
  displayLessIcon?: string;
  iconColor?: string;
  iconSize?: string;
  wagerBonusProps?: {
    progressBarProgressColor: string;
    progressBarContainerColor: string;
    currencyToSymbol: boolean;
    formatTitle?: boolean;
  };
  wagerBonusClassNames?: Record<string, string>;
  progressBarClassNames?: Record<string, string>;
  isNeedLoad?: boolean;
  isUseCurrencyFromBonus?: boolean;
}) => {
  const { containerClassName = '' } = classNames;
  const [isDisplayMore, setIsDisplayMore] = useState(false);
  const convertationConfig = useConvertationConfig();

  const wagerBonuses = useWagerBonuses(convertationConfig);

  const { isLoaded } = convertationConfig;

  const usesConvertation = !isEmpty(convertationConfig);
  // usesConvertation describes if the convertation flow active - check isLoaded flag if active otherwise return true
  const isRatesLoaded = !usesConvertation || isLoaded;

  const userId = useUserStore('id');
  const { currency } = useActiveWalletFields(['currency']);
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();

  const activeBonuses = useMemo(
    () => wagerBonuses.filter(({ outputMaxTotal }) => outputMaxTotal ?? false),
    [wagerBonuses]
  );

  const bonusesToShow = useMemo(
    () =>
      isDisplayMore
        ? activeBonuses
        : activeBonuses
            .filter(({ outputMaxTotal }) => outputMaxTotal ?? false)
            .slice(0, 1),
    [activeBonuses, isDisplayMore]
  );

  const { playMode = '' } = useSearchParams();

  useEffect(() => {
    if (userId && isNeedLoad && isRatesLoaded) {
      FETCH_WAGER_BONUSES({
        isPreWagerBonusesEnabled
      });
    }
    if (!playMode) {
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
    }

    return undefined;
  }, [userId, isPreWagerBonusesEnabled, isNeedLoad, playMode, isRatesLoaded]);

  return bonusesToShow.length > 0 ? (
    <div className={clsx([styles.container, containerClassName])}>
      {bonusesToShow.map((bonus) => (
        <WagerBonus
          classNames={wagerBonusClassNames}
          key={bonus?.name}
          bonus={bonus}
          currency={
            isUseCurrencyFromBonus && 'bonusCurrency' in bonus
              ? bonus.bonusCurrency
              : currency
          }
          wagerBonusProps={wagerBonusProps}
          progressBarClassNames={progressBarClassNames}
        />
      ))}
      {activeBonuses.length > 1 && (
        <Box justify="center" top="s">
          <Icon
            className={styles.expandIcon}
            onClick={(e) => {
              e.stopPropagation();
              setIsDisplayMore(!isDisplayMore);
            }}
            name={isDisplayMore ? displayMoreIcon : displayLessIcon}
            color={iconColor}
            size={iconSize}
          />
        </Box>
      )}
    </div>
  ) : null;
};

export default WagerBonuses;
