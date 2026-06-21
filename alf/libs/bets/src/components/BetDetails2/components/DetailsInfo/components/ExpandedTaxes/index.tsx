import { useCallback, useState } from 'react';
import { Box, Button } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { useResizeObserver } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { Cell } from '../Cell';
import { ExpandedBox } from '../ExpandedBox';

import styles from '../../index.module.css';

const OFFICE_MOBILE_WIDTH = 768;

type ExpandedTaxesBet = {
  cardSumIn?: number | string;
  cardSumWin?: number | string;
  cardSumOut?: number | string;
  taxSumOut?: number | string;
  cardCurrency?: string;
};

type ExpandedTaxesProps = {
  bet?: ExpandedTaxesBet;
  isWin?: boolean;
};

export const ExpandedTaxes = ({
  bet = {},
  isWin = false
}: ExpandedTaxesProps) => {
  const {
    cardSumIn = 0,
    cardSumWin = 0,
    cardSumOut = 0,
    taxSumOut = 0,
    cardCurrency = ''
  } = bet;
  const { t, c } = useI18n();
  const [screenWidth] = useResizeObserver();
  const isOfficeMobile = screenWidth <= OFFICE_MOBILE_WIDTH;
  const [isExpanded, setIsExpanded] = useState(false);
  const handleExpand = useCallback(() => {
    setIsExpanded(!isExpanded);
  }, [isExpanded, setIsExpanded]);
  const payout = !cardSumOut
    ? Number(cardSumWin) - Number(taxSumOut)
    : Number(cardSumOut);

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
                className={styles.taxAmount}
                amount={`${c.formatCurrency(Number(cardSumIn))} ${cardCurrency}`}
                noFormattedAmount={cardSumIn}
                currentAmountSize="l"
                convertedAmountSize="s"
                additionalFormatting={true}
              />
            }
          />
          <Cell
            header={t(
              `bets.betsDetails.info.${isWin ? 'payoutAmount' : 'toWin'}`
            )}
            data={
              <Amount
                className={styles.taxAmount}
                amount={`${c.formatCurrency(payout)} ${cardCurrency}`}
                noFormattedAmount={payout}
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
              color="po_txt_color_3"
            />
          </Button>
        </Box>
        {isExpanded && !isOfficeMobile && <ExpandedBox bet={bet} />}
      </Box>
      {isExpanded && isOfficeMobile && <ExpandedBox bet={bet} />}
    </Box>
  );
};
