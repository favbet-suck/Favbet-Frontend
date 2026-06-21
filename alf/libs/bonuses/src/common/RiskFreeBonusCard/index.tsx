import { useContext } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { riskFreeAggregatedStatusesMap } from '../../constants';
import { useRiskFreeBonusActions } from '../../hooks/useRiskFreeBonusActions';
import { useRiskFreeBonus } from '../../store';
import { BonusCard } from '../BonusCard';

export const RiskFreeBonusCard = ({
  bonusId,
  onAccept
}: {
  bonusId: number;
  onAccept?: () => void;
}) => {
  const bonus = useRiskFreeBonus(bonusId);
  const [settings]: [
    | {
        otherSettings?: {
          bonuses?: {
            isShowMultilangImages?: boolean;
          };
        };
      }
    | undefined
  ] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = settings || {};
  const { bonuses = {} } = otherSettings;
  const { isShowMultilangImages = false } = bonuses;
  const { t, language } = useI18n();
  const { handleClick, openDetails, isRequestProcessing } =
    useRiskFreeBonusActions(bonus, onAccept);

  const {
    bonusName,
    expireTime,
    bonusModelId,
    isShowButton,
    buttonType,
    isCountdownTimerEnabled,
    countdownTimerTitle,
    bonusDetailsList,
    isActivation,
    state
  } = bonus;

  return (
    <BonusCard
      onAccept={handleClick}
      isShowButton={isShowButton}
      buttonTitle={t(`web.personaloffice.bonuses.button.${buttonType}`)}
      status={riskFreeAggregatedStatusesMap[state]}
      bonus={bonus}
      isCountdownTimerEnabled={isCountdownTimerEnabled}
      countdownTimerTitle={countdownTimerTitle}
      openDetails={openDetails}
      detailsList={bonusDetailsList}
      imageUrl={`/images/bonuses/${
        isShowMultilangImages ? `${language}/` : ''
      }riskFree.png`}
      bonusName={bonusName}
      bonusModelId={bonusModelId}
      expireTime={expireTime}
      isActivation={isActivation}
      isRequestProcessing={isRequestProcessing}
      cardType="riskFree"
    />
  );
};
