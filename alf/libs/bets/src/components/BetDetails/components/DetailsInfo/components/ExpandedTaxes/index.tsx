import { useCallback, useState } from 'react';
import { Box, Button } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { useResizeObserver } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { ExpandedTaxesProps } from '../../../types';
import { Cell } from '../Cell';
import { ExpandedBox } from '../ExpandedBox';

import styles from '../../index.module.css';

const OFFICE_MOBILE_WIDTH = 768;

export const ExpandedTaxes = ({
  bet = {},
  isWin = false
}: ExpandedTaxesProps) => {
  const {
    cardSumIn = 0,
    cardSumWin = 0,
    cardSumOut = 0,
    cardCurrency = ''
  } = bet;
  const { t, c } = useI18n();
  const [screenWidth] = useResizeObserver();
  const isOfficeMobile = screenWidth <= OFFICE_MOBILE_WIDTH;
  const [isExpanded, setIsExpanded] = useState(false);
  const handleExpand = useCallback(() => {
    setIsExpanded(!isExpanded);
  }, [isExpanded, setIsExpanded]);

  return (
    <Box
      direction="column"
      className={`${styles.expandedWrapper} ${
        isExpanded ? styles.isExpanded : ''
      }`}
    >
      <Box className={styles.expandedContainer}>
        <Box align="center" justify="between" className={styles.expandedHeader}>
          <Cell
            header={t('bets.betsDetails.info.betAmount')}
            data={
              <Amount
                amount={`${c.formatCurrency(Number(cardSumIn))} ${cardCurrency}`}
                noFormattedAmount={cardSumIn}
                currentAmountSize="l"
                convertedAmountSize="s"
                additionalFormatting={true}
              />
            }
          />
          <Cell
            header={
              isWin
                ? t('bets.betsDetails.info.payoutAmount')
                : t('bets.betsDetails.info.toWin')
            }
            data={
              <Amount
                amount={`${c.formatCurrency(
                  Number(isWin ? cardSumOut : cardSumWin)
                )} ${cardCurrency}`}
                noFormattedAmount={isWin ? cardSumOut : cardSumWin}
                currentAmountSize="l"
                convertedAmountSize="s"
                additionalFormatting={true}
              />
            }
          />
          <Button
            intent="quaternary"
            className={styles.expandButton}
            onClick={handleExpand}
          >
            <Icon
              name={`icons/general/nav/arrow-${isExpanded ? 'up' : 'down'}`}
              size="m"
              color="txt_color_6"
            />
          </Button>
        </Box>
        {isExpanded && !isOfficeMobile && <ExpandedBox bet={bet} />}
      </Box>
      {isExpanded && isOfficeMobile && <ExpandedBox bet={bet} />}
    </Box>
  );
};
