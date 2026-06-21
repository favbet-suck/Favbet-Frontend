import { MouseEvent, useCallback, useContext, useState } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import { ConfirmModal } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import {
  bonusSystemStates,
  bsBonusesAggregatedStatusesMap
} from '../../constants';
import { useBsBonusActions } from '../../hooks/useBsBonusActions';
import { useBsBonus } from '../../store';
import { BonusCard } from '../BonusCard';

export const BsBonusCard = ({
  bonusId,
  onAccept,
  onWagerAccept,
  isThereActiveBonus
}: {
  bonusId: number;
  onAccept?: () => void;
  onWagerAccept?: () => void;
  isThereActiveBonus?: boolean;
}) => {
  const [isDisplayConfirmModal, setIsDisplayConfirmModal] = useState(false);
  const bonus = useBsBonus(bonusId);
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
  const { openDetails, acceptBonus, isRequestProcessing } = useBsBonusActions(
    bonus,
    onAccept,
    onWagerAccept
  );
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
    bonusImageType
  } = bonus;

  const bonusImage = isShowFundsImages ? bonusImageType : 'funds';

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
      imageUrl={`/images/bonuses/${
        isShowMultilangImages ? `${language}/` : ''
      }${bonusImage}.png`}
      bonusName={bonusName}
      bonusModelId={bonusModelId}
      expireTime={expireTime}
      isRequestProcessing={isRequestProcessing}
      isBsBonus={true}
      intent={isShowWagerButton ? 'secondary' : 'primary'}
      cardType="funds"
    >
      {isDisplayConfirmModal && (
        <ConfirmModal
          data-testid="confirm-modal"
          data-role="funds-bonus"
          title={t('web.personaloffice.bonuses.notification.changebonus')}
          subtitle={t('web.personaloffice.bonuses.notification.changebonus2')}
          confirm={t('web.personaloffice.bonuses.button.changebonus.confirm')}
          close={t('web.personaloffice.bonuses.button.changebonus.close')}
          onConfirm={(e: MouseEvent) => {
            acceptBonus({ e });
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
