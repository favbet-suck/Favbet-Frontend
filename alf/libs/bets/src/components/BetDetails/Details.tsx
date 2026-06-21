import { useContext, useEffect } from 'react';
import { isEmpty } from 'lodash-es';
import { Box, Overlay } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { PageContext, useGeneralRoutes } from '@namespace/cms';
import { CommonLoader } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { betsActions, useBetDetails, useBetsStore } from '../../store';
import { checkBetsMask } from '../../utils/checkBetsMask';
import { BetDetailsInfo } from './components/DetailsInfo';
import { RenderBetList } from './components/RenderBetList';

import styles from './index.module.css';

const { FETCH_BET_DETAILS } = betsActions;

type BetDetailsProps = {
  id: string;
};

type Config = {
  isTaxesEnabled: boolean;
  isShowDetailedTaxDropdown: boolean;
  enableCashout: boolean;
  shouldCalculateCoef: boolean;
  isExpandedMultiSystem: boolean;
};

type Component = {
  config?: Partial<Config>;
};

type Page = {
  components: Record<string, Component>;
};

export const BetDetails = ({ id }: BetDetailsProps) => {
  const { t, language } = useI18n();
  const { betDetails } = useGeneralRoutes();
  const { cardId } = useRouteParams(`${betDetails}/:cardId`);
  const { isBetsFetching } = useBetsStore(['isBetsFetching']);
  const details = useBetDetails(cardId);
  const { page }: { page: Page } = useContext(PageContext);
  const { components } = page;
  const { config = {} } = components?.[id] ?? {};
  const {
    isTaxesEnabled = false,
    isShowDetailedTaxDropdown = false,
    enableCashout = false,
    shouldCalculateCoef = false,
    isExpandedMultiSystem = false
  } = config;

  useEffect(() => {
    if (cardId) {
      FETCH_BET_DETAILS(cardId);
    }
  }, [cardId, language]);

  const {
    elements,
    cardcontainerCcType,
    cardResult,
    cardFlag,
    riskFree,
    listOfVariants
  } = details;
  const detailsList = {
    ...details,
    ...checkBetsMask(Number(cardFlag), cardResult, t, riskFree),
    listOfVariants: listOfVariants ?? undefined
  };

  return (
    <Box component={PersonalOfficeWrapper}>
      {isBetsFetching && (
        <Overlay>
          <CommonLoader />
        </Overlay>
      )}
      {!isEmpty(details) && (
        <Box direction="column" className={styles.detailsWrapper}>
          <BetDetailsInfo
            isTaxesEnabled={isTaxesEnabled}
            isExpandedMultiSystem={isExpandedMultiSystem}
            isShowDetailedTaxDropdown={isShowDetailedTaxDropdown}
            shouldCalculateCoef={shouldCalculateCoef}
            bet={detailsList}
            cardId={cardId}
            enableCashout={enableCashout}
          />
          <RenderBetList elements={elements} cardType={cardcontainerCcType} />
        </Box>
      )}
    </Box>
  );
};
