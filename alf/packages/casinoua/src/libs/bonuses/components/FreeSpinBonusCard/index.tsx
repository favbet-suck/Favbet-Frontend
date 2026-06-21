import { FC, useContext } from 'react';
import {
  freeSpinAggregatedStatusesMap,
  freeSpinStates,
  useFreeSpinBonus,
  useFreeSpinBonusActions
} from '@namespace/bonuses';
import { SiteSettingsContext } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import BonusCard from '../../common/BonusCard';
import { BONUS_CARD_COLORS } from '../../constants';
import { FormFactor, FreeSpinBonusType } from '../../types';

type FreeSpinBonusCardType = {
  bonusId: number;
  onAccept?: (bonus: FreeSpinBonusType, platform: FormFactor) => void;
  onWagerAccept?: () => void;
};

const FreeSpinBonusCard: FC<FreeSpinBonusCardType> = ({
  bonusId,
  onAccept,
  onWagerAccept
}) => {
  const bonus = useFreeSpinBonus(bonusId);
  // @ts-expect-error: TODO: remove once typescript will be added SiteSettingsContext
  const [settings] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = settings || {};
  const { bonuses = {} } = otherSettings;
  const { isShowMultilangImages = false } = bonuses;
  const { t, language } = useI18n();
  const { acceptFreeSpin, openDetails, isRequestProcessing } =
    // @ts-expect-error: TODO: add typing when /libs/bonuses will be covered by TS
    useFreeSpinBonusActions({ bonus, onAccept, onWagerAccept });
  const {
    state,
    imageUrl,
    isShowButton,
    buttonType,
    progressBarStatus,
    isWagerEnabled,
    countdownTimerTitle,
    isCountdownTimerEnabled,
    bonusDetailsList,
    isActivation,
    bonusName,
    expireTime,
    isReleased
  } = bonus;
  const isHideProgressBar = freeSpinStates.FREESPIN_RELEASED === state;

  return (
    <BonusCard
      bonus={bonus}
      onAccept={acceptFreeSpin}
      isShowButton={isShowButton}
      isHideProgressBar={isHideProgressBar}
      buttonTitle={t(`web.personaloffice.bonuses.button.${buttonType}`)}
      progressBarStatus={progressBarStatus}
      isWagerEnabled={isWagerEnabled}
      status={freeSpinAggregatedStatusesMap[state]}
      countdownTimerTitle={countdownTimerTitle}
      isCountdownTimerEnabled={isCountdownTimerEnabled}
      openDetails={openDetails}
      detailsList={bonusDetailsList}
      imageUrl={
        imageUrl ||
        `/images/bonuses/${
          isShowMultilangImages ? `${language}/` : ''
        }freespins.png`
      }
      bonusName={bonusName}
      expireTime={expireTime}
      isRequestProcessing={isRequestProcessing}
      isActivation={isActivation}
      bonusId={bonusId}
      isReleased={isReleased}
      cardColor={BONUS_CARD_COLORS.ORANGE}
    />
  );
};

export default FreeSpinBonusCard;
