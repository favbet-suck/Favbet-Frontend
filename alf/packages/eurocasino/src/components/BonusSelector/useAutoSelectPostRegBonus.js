import { useEffect, useRef } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useSearchParams } from '@namespace/router';

export const useAutoSelectPostRegBonus = ({
  selectableBonuses = [],
  activeBonusSystemBonusId,
  handleBonusClick
}) => {
  const { isAfterRegistration = false } = useSearchParams();
  const { postRegBonusAutoSelectConfig = {} } = useOtherSettings();
  const { isEnabled, bonusCampaignId } = postRegBonusAutoSelectConfig;
  const isSelectingRef = useRef(false);
  const isAutoSelectDoneRef = useRef(false);

  useEffect(() => {
    const hasSelectedBonus = !!activeBonusSystemBonusId;
    const shouldSkip =
      isAutoSelectDoneRef.current ||
      !isAfterRegistration ||
      !isEnabled ||
      isSelectingRef.current ||
      hasSelectedBonus ||
      !bonusCampaignId;

    if (shouldSkip) {
      return;
    }

    const matchingBonus = selectableBonuses.find(
      ({ campaignId, bonusId }) =>
        Number(campaignId) === Number(bonusCampaignId) && !!bonusId
    );

    if (!matchingBonus) {
      return;
    }

    isAutoSelectDoneRef.current = true;
    isSelectingRef.current = true;

    const selectPromise = handleBonusClick({
      bonusId: matchingBonus.bonusId,
      type: matchingBonus.type,
      isSelectedDeposit: matchingBonus.isSelectedDeposit
    });

    Promise.resolve(selectPromise).finally(() => {
      isSelectingRef.current = false;
    });
  }, [
    activeBonusSystemBonusId,
    bonusCampaignId,
    handleBonusClick,
    isAfterRegistration,
    isEnabled,
    selectableBonuses
  ]);
};
