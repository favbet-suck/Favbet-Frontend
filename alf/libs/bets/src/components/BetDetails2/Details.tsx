import { useContext, useEffect } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box, Overlay } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { PageContext, useGeneralRoutes } from '@namespace/cms';
import { CommonLoader } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { betsActions, useBetDetails, useBetsStore } from '../../store';
import { checkBetsMask } from '../../utils/checkBetsMask';
import { BetDetailsInfo } from './components/DetailsInfo';
import { BetDetailsInfoBlock } from './components/DetailsInfoBlock';

import styles from './index.module.css';

const { FETCH_BET_DETAILS } = betsActions;

type BetDetails2Props = {
  id: string;
  classNames?: { betDetailsWrapper?: string };
  infoClassNames?: Record<string, string>;
  infoBlockClassNames?: Record<string, string>;
  isNeedCombination?: boolean;
};

type Config = {
  isTaxesEnabled: boolean;
  isShowDetailedTaxDropdown: boolean;
  enableCashout: boolean;
  shouldCalculateCoef: boolean;
  isExpandedMultiSystem: boolean;
  isShowGoToEventButton: boolean;
  isShowBetDetailsCombinationsTaxLabel: boolean;
};

type ComponentConfig = {
  config?: Partial<Config>;
};

type Page = {
  components: Record<string, ComponentConfig>;
};

export const BetDetails2 = ({
  id,
  classNames = {},
  infoClassNames = {},
  infoBlockClassNames = {},
  isNeedCombination = true
}: BetDetails2Props) => {
  const { t, language } = useI18n();
  const { betDetails } = useGeneralRoutes();
  const { cardId } = useRouteParams(`${betDetails}/:cardId`);
  const details = useBetDetails(cardId);
  const { isBetsFetching } = useBetsStore(['isBetsFetching']);
  const { isMobile } = useDeviceStore();

  const { betDetailsWrapper = '' } = classNames;

  const { page }: { page: Page } = useContext(PageContext);
  const { components } = page;
  const { config = {} } = components[id] ?? {};
  const {
    isTaxesEnabled = false,
    isShowDetailedTaxDropdown = false,
    enableCashout = false,
    shouldCalculateCoef = false,
    isExpandedMultiSystem = false,
    isShowGoToEventButton = true,
    isShowBetDetailsCombinationsTaxLabel = false
  } = config;

  useEffect(() => {
    if (cardId) {
      FETCH_BET_DETAILS(cardId);
    }
  }, [cardId, language]);

  const { elements, cardResult, cardFlag, riskFree, listOfVariants } = details;
  const detailsList = {
    ...details,
    ...checkBetsMask(Number(cardFlag), cardResult, t, riskFree),
    listOfVariants: listOfVariants ?? undefined
  };

  return (
    <Box
      component={!isMobile ? PersonalOfficeWrapper : 'div'}
      className={clsx(styles.betsHistoryDetails, betDetailsWrapper)}
    >
      {isBetsFetching && (
        <Overlay>
          <CommonLoader />
        </Overlay>
      )}
      {!isEmpty(details) && (
        <Box direction="column" className={styles.detailsWrapper}>
          <BetDetailsInfo
            isNeedCombination={isNeedCombination}
            isTaxesEnabled={isTaxesEnabled}
            isExpandedMultiSystem={isExpandedMultiSystem}
            isShowDetailedTaxDropdown={isShowDetailedTaxDropdown}
            isShowBetDetailsCombinationsTaxLabel={
              isShowBetDetailsCombinationsTaxLabel
            }
            shouldCalculateCoef={shouldCalculateCoef}
            bet={detailsList}
            cardId={cardId}
            enableCashout={enableCashout}
            classNames={infoClassNames}
          />
          <BetDetailsInfoBlock
            elements={elements}
            cardResult={cardResult}
            classNames={infoBlockClassNames}
            isShowGoToEventButton={isShowGoToEventButton}
          />
        </Box>
      )}
    </Box>
  );
};
