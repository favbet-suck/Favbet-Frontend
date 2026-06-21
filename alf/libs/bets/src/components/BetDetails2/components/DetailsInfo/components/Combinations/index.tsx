import { useCallback, useEffect, useMemo, useState } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { AMOUNT_MULTI_SYSTEM_FIELDS } from '../../../../../../constants';
import { betsActions, useMultiSystemDetails } from '../../../../../../store';
import { parseMultiSystemDetails } from '../../../../utils/parseMultiSystemDetails';
import { ExpandedMultiSystemCell } from '../ExpandedMultiSystemCell';

import styles from './index.module.css';

const { FETCH_BET_DETAILS } = betsActions;

type MultiSystemWin = {
  minWin?: number | string;
  maxWin?: number | string;
};

type MultiSystemDetails = {
  minMaxWins?: Record<string, MultiSystemWin>;
  systems?: Record<
    string,
    {
      combinations?: number | string;
      amount?: number | string;
    }
  >;
};

type CombinationsProps = {
  cardId?: number | string;
  sBidTypes?: string[];
  isExpandedMultiSystem?: boolean;
  isShowBetDetailsCombinationsTaxLabel?: boolean;
  cardCurrency?: string;
};

export const Combinations = ({
  cardId,
  sBidTypes = [],
  isExpandedMultiSystem = false,
  isShowBetDetailsCombinationsTaxLabel = false,
  cardCurrency = ''
}: CombinationsProps) => {
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();
  const [isExpanded, setIsExpanded] = useState(false);
  const details = useMultiSystemDetails(cardId ?? '') as MultiSystemDetails;
  const handleExpand = useCallback(() => {
    setIsExpanded(!isExpanded);
  }, [isExpanded, setIsExpanded]);
  const parsedDetails = useMemo(
    () => parseMultiSystemDetails(details, isMobile, cardCurrency),
    [cardCurrency, details, isMobile]
  );

  useEffect(() => {
    if (isExpandedMultiSystem && cardId) {
      FETCH_BET_DETAILS(cardId, true);
    }
  }, [cardId, isExpandedMultiSystem]);

  return (
    <Box
      data-role="bet-combination"
      direction="column"
      padding="s m"
      className={styles.combinationWrapper}
    >
      <Box justify="end" align="center" className={styles.combination}>
        <AText
          data-role="bet-combination-title"
          breed="BU"
          size="l"
          color="po_txt_color_1"
          className={styles.header}
        >
          {t('bets.betsDetails.info.combination')}
        </AText>
        <Box className={styles.bidTypes}>
          {sBidTypes.map((sBidType) => (
            <AText
              data-role={`bet-combination-${sBidType}`}
              key={sBidType}
              breed="BU"
              size="s"
              color="txt_color_4"
              className={styles.data}
            >
              {sBidType}
            </AText>
          ))}
        </Box>
        {isExpandedMultiSystem && (
          <Button
            intent="quaternary"
            className={styles.expandButton}
            onClick={handleExpand}
          >
            <Icon
              name={`icons/general/nav/arrow-${isExpanded ? 'up' : 'down'}`}
              size="m"
              color="po_txt_color_1"
            />
          </Button>
        )}
      </Box>
      {isExpanded && (
        <Box gap="s" direction="column">
          <Box justify="between" className={styles.combinationDetails}>
            {parsedDetails.map((rowDetails) => (
              <Box
                key={Object.keys(rowDetails).join()}
                justify="between"
                direction="column"
              >
                {Object.entries(rowDetails).map(([header, data]) => (
                  <ExpandedMultiSystemCell
                    key={header}
                    header={t(
                      `bets.betsDetails.info.multiSystem.${header}`,
                      header
                    )}
                    data={data}
                    amountField={AMOUNT_MULTI_SYSTEM_FIELDS.includes(header)}
                  />
                ))}
              </Box>
            ))}
          </Box>
          {isShowBetDetailsCombinationsTaxLabel && (
            <Box gap="s" padding="xxs 0">
              <Icon
                name="icons/general/state/info2"
                color="po_txt_color_1"
                size="s"
              />
              <AText breed="R" size="m" color="po_txt_color_1">
                {t('web.betslip.system.taxlabel')}
              </AText>
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
};
