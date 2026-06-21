import { useEffect, useRef } from 'react';
import { AText, Box, useOnClickOutside } from '@alf/uikit';
import {
  bonusesActions,
  useWagerBonuses,
  WagerBonuses
} from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useActiveWalletFields } from '@namespace/user/src/store';

import styles from './index.module.css';

const { FETCH_WAGER_BONUSES } = bonusesActions;

const WagerBonusesPopup = ({ isOpen, setIsOpen, blurAmount }) => {
  const containerRef = useRef(null);
  const iconRef = useRef(null);

  const { userSettings, isPreWagerBonusesEnabled = false } = useOtherSettings();
  const { isDisplayWagerBonuses = false } = userSettings;
  const wagerBonuses = useWagerBonuses();
  const { t, c } = useI18n();
  const { currency = '', bonusBalance } = useActiveWalletFields([
    'currency',
    'bonusBalance'
  ]);

  const showPopup = () => setIsOpen(true);
  const hidePopup = () => setIsOpen(false);

  useEffect(() => {
    if (isDisplayWagerBonuses) {
      FETCH_WAGER_BONUSES({ isPreWagerBonusesEnabled });
    }
  }, [isDisplayWagerBonuses, isPreWagerBonusesEnabled]);

  useOnClickOutside(hidePopup, containerRef, iconRef);

  return (
    <>
      {wagerBonuses?.length > 0 || Number(bonusBalance) > 0 ? (
        <Box
          align="center"
          className={styles.icon}
          ref={iconRef}
          onClick={isOpen ? hidePopup : showPopup}
        >
          <Icon
            size="xs"
            name={`icons/general/nav/${isOpen ? 'up' : 'down'}`}
            color="header_balance_txt"
            data-role="wager-bonuses-dropdown-icon"
            className={blurAmount && styles.blurIcon}
          />
        </Box>
      ) : null}

      {isOpen && (
        <Box
          data-role="wager-bonuses-menu-wrapper"
          ref={containerRef}
          className={styles.general}
          direction="column"
        >
          <Box direction="column" align="center" bottom="s">
            <AText breed="R" size="s" color="header_balance_txt">
              {t('personalOffice.userInfo.balance.bonus')}
            </AText>
            <Amount
              amount={`${c.formatCurrency(Number(bonusBalance))} ${currency}`}
              size="s"
              currentAmountSize="s"
              currentAmountColor="header_balance_txt"
              additionalFormatting={true}
              currencyToSymbol={true}
              currentCurrencyBreed="R"
              currentAmountBreed="R"
              convertedAmountBreed="R"
              convertedCurrencyBreed="R"
            />
          </Box>

          <WagerBonuses
            classNames={{
              containerClassName: styles.containerClassName
            }}
            wagerBonusClassNames={{
              bonusName: styles.bonusName,
              wagerPercentage: styles.wagerPercentage,
              wagerOptions: styles.wagerOptions,
              wagerDescriptionWrapper: styles.wagerDescriptionWrapper
            }}
            progressBarClassNames={{
              progressBarContainerClassName:
                styles.progressBarContainerClassName
            }}
            displayMoreIcon="icons/general/up"
            displayLessIcon="icons/general/down"
            iconColor="header_balance_txt"
            wagerBonusProps={{
              progressBarProgressColor: 'accent_color_2',
              progressBarContainerColor: 'header_balance_txt',
              currencyToSymbol: true
            }}
          />
        </Box>
      )}
    </>
  );
};

export default WagerBonusesPopup;
