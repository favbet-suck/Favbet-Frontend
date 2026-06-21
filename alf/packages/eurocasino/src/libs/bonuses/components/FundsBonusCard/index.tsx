import { FC, MouseEvent, useCallback, useContext } from 'react';
import {
  fundsAggregatedStatusesMap,
  useFundsBonus,
  useFundsBonusActions
} from '@namespace/bonuses';
import { SiteSettingsContext } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import BonusCard from '../../common/BonusCard';
import { BONUS_CARD_COLORS } from '../../constants';

export type FundsBonusCardType = {
  bonusId: number;
  onAccept?: () => void;
  onWagerAccept?: () => void;
  cardColor?: string;
  defaultImageUrl?: string;
};

const FundsBonusCard: FC<FundsBonusCardType> = ({
  bonusId,
  onAccept,
  onWagerAccept,
  cardColor,
  defaultImageUrl: defaultImageUrlProp
}) => {
  const bonus = useFundsBonus(bonusId);
  // @ts-expect-error: TODO: remove once typescript will be added SiteSettingsContext
  const [settings] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = settings || {};
  const { bonuses = {} } = otherSettings;
  const { isShowMultilangImages = false, isShowFundsImages = false } = bonuses;
  const { t, language } = useI18n();
  const { openDetails, acceptBonus, isRequestProcessing } =
    useFundsBonusActions(bonus, onAccept, onWagerAccept);
  const {
    bonusName,
    expireTime,
    state,
    isShowButton,
    buttonType,
    isWagerEnabled,
    progressBarStatus,
    countdownTimerTitle,
    isCountdownTimerEnabled,
    bonusDetailsList,
    bonusImageType,
    bonusModelId,
    imageUrl
  } = bonus;
  const bonusImage = isShowFundsImages ? bonusImageType : 'funds';

  const defaultImageUrl =
    defaultImageUrlProp ||
    `/images/bonuses/${
      isShowMultilangImages ? `${language}/` : ''
    }${bonusImage}.png`;

  const actualImageUrl = imageUrl || defaultImageUrl;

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
      imageUrl={actualImageUrl}
      bonusName={bonusName}
      expireTime={expireTime}
      isRequestProcessing={isRequestProcessing}
      cardColor={cardColor || BONUS_CARD_COLORS.BLUE}
      templateId={bonusModelId}
    />
  );
};

export default FundsBonusCard;
