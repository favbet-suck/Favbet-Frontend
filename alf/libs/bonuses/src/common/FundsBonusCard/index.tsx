import { MouseEvent, useCallback, useContext } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { fundsAggregatedStatusesMap } from '../../constants';
import { useFundsBonusActions } from '../../hooks/useFundsBonusActions';
import { useFundsBonus } from '../../store';
import { BonusCard } from '../BonusCard';

export const FundsBonusCard = ({
  bonusId,
  onAccept,
  onWagerAccept
}: {
  bonusId: number;
  onAccept?: () => void;
  onWagerAccept?: () => void;
}) => {
  const bonus = useFundsBonus(bonusId);
  const [settings]: [
    | {
        otherSettings?: {
          bonuses?: {
            isShowMultilangImages?: boolean;
            isShowFundsImages?: boolean;
          };
        };
      }
    | undefined
  ] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = settings || {};
  const { bonuses = {} } = otherSettings;
  const { isShowMultilangImages = false, isShowFundsImages = false } = bonuses;
  const { t, language } = useI18n();
  const { openDetails, acceptBonus, isRequestProcessing } =
    useFundsBonusActions(bonus, onAccept, onWagerAccept);
  const {
    bonusName,
    expireTime,
    bonusModelId,
    state,
    isShowButton,
    buttonType,
    isWagerEnabled,
    isShowWagerButton,
    progressBarStatus,
    countdownTimerTitle,
    isCountdownTimerEnabled,
    bonusDetailsList,
    bonusImageType,
    imageUrl
  } = bonus;

  const bonusImage = isShowFundsImages ? bonusImageType : 'funds';

  const onBonusAccept = useCallback(
    (e: MouseEvent) => {
      e.stopPropagation();
      acceptBonus({ e });
    },
    [acceptBonus]
  );

  return (
    <BonusCard
      bonus={bonus}
      onAccept={onBonusAccept}
      isShowButton={isShowButton}
      buttonTitle={t(`web.personaloffice.bonuses.button.${buttonType}`)}
      progressBarStatus={progressBarStatus}
      isWagerEnabled={isWagerEnabled}
      status={fundsAggregatedStatusesMap[state]}
      countdownTimerTitle={countdownTimerTitle}
      isCountdownTimerEnabled={isCountdownTimerEnabled}
      openDetails={openDetails}
      detailsList={bonusDetailsList}
      imageUrl={
        imageUrl ||
        `/images/bonuses/${
          isShowMultilangImages ? `${language}/` : ''
        }${bonusImage}.png`
      }
      bonusName={bonusName}
      bonusModelId={bonusModelId}
      expireTime={expireTime}
      isRequestProcessing={isRequestProcessing}
      intent={isShowWagerButton ? 'secondary' : 'primary'}
      cardType="funds"
    />
  );
};
