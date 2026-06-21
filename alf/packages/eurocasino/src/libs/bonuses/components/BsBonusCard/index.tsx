import { FC, MouseEvent, useCallback, useContext, useState } from 'react';
import { noop } from 'lodash-es';
import {
  bonusSystemStates,
  bsBonusesAggregatedStatusesMap,
  useBsBonus,
  useBsBonusActions
} from '@namespace/bonuses';
import { SiteSettingsContext } from '@namespace/cms';
import { ConfirmModal } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import BonusCard from '../../common/BonusCard';
import { BONUS_CARD_COLORS } from '../../constants';

export type BsBonusCardType = {
  bonusId: number;
  onAccept?: () => void;
  onWagerAccept?: () => void;
  isThereActiveBonus?: boolean;
  cardColor?: string;
  defaultImageUrl?: string;
  isShowFreeSpinsCountForPws?: boolean;
  isWagerAmountBeforeGameNameForPws?: boolean;
  isShowZeroTotalWagerForCompletedPws?: boolean;
  onBonusCancelConfirm?: () => void;
};

const BsBonusCard: FC<BsBonusCardType> = ({
  bonusId,
  onAccept,
  onWagerAccept,
  isThereActiveBonus,
  cardColor,
  defaultImageUrl: defaultImageUrlProp,
  isShowFreeSpinsCountForPws,
  isWagerAmountBeforeGameNameForPws,
  isShowZeroTotalWagerForCompletedPws,
  onBonusCancelConfirm = noop
}) => {
  const [isDisplayConfirmModal, setIsDisplayConfirmModal] = useState(false);
  const bonus = useBsBonus(bonusId, {
    isShowFreeSpinsCountForPws,
    isWagerAmountBeforeGameNameForPws,
    isShowZeroTotalWagerForCompletedPws
  });
  // @ts-expect-error: TODO: remove once typescript will be added SiteSettingsContext
  const [settings] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = settings || {};
  const { bonuses = {} } = otherSettings;
  const { isShowMultilangImages = false, isShowFundsImages = false } = bonuses;
  const { t, language } = useI18n();
  const { openDetails, acceptBonus, isRequestProcessing } = useBsBonusActions(
    bonus,
    onAccept,
    onWagerAccept
  );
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
    bonusModelId
  } = bonus;
  const bonusImage = isShowFundsImages ? bonusImageType : 'funds';

  const defaultImageUrl =
    defaultImageUrlProp ||
    `/images/bonuses/${
      isShowMultilangImages ? `${language}/` : ''
    }${bonusImage}.png`;

  const onBonusAccept = useCallback(
    (e: MouseEvent) => {
      e.stopPropagation();
      return isThereActiveBonus && state === bonusSystemStates.PROPOSED
        ? setIsDisplayConfirmModal(true)
        : acceptBonus({ e });
    },
    [acceptBonus, isThereActiveBonus, state]
  );

  return (
    <BonusCard
      bonus={bonus}
      onAccept={onBonusAccept}
      isShowButton={isShowButton}
      buttonTitle={t(`web.personaloffice.bonuses.button.${buttonType}`)}
      progressBarStatus={progressBarStatus}
      isWagerEnabled={isWagerEnabled}
      status={bsBonusesAggregatedStatusesMap[state]}
      countdownTimerTitle={countdownTimerTitle}
      isCountdownTimerEnabled={isCountdownTimerEnabled}
      openDetails={openDetails}
      detailsList={bonusDetailsList}
      imageUrl={defaultImageUrl}
      bonusName={bonusName}
      expireTime={expireTime}
      isRequestProcessing={isRequestProcessing}
      isBsBonus={true}
      cardColor={cardColor || BONUS_CARD_COLORS.BLUE}
      templateId={bonusModelId}
    >
      {isDisplayConfirmModal && (
        <ConfirmModal
          title={t('web.personaloffice.bonuses.notification.changebonus')}
          subtitle={t('web.personaloffice.bonuses.notification.changebonus2')}
          confirm={t('web.personaloffice.bonuses.button.changebonus.confirm')}
          close={t('web.personaloffice.bonuses.button.changebonus.close')}
          onConfirm={(e: MouseEvent) => {
            acceptBonus({
              e,
              options: {
                isRedirectToGameOnStartPwsBonus: false
              }
            })
              .then(onBonusCancelConfirm)
              .catch((error) => console.error(error));
            setIsDisplayConfirmModal(false);
          }}
          onClose={(e: MouseEvent) => {
            e.stopPropagation();
            setIsDisplayConfirmModal(false);
          }}
        />
      )}
    </BonusCard>
  );
};

export default BsBonusCard;
