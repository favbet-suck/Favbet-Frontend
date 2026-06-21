import { type MouseEventHandler, useCallback, useState } from 'react';
import { Button } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { addBonusParticipant } from '../../api/addBonusParticipant';
import { DEFAULT_ACTIVE_TAG } from '../../constants';
import { promotionsActions } from '../../store';

type BonusTakePartButtonProps = {
  bonusSource: string;
  bonusTemplateId: string;
  onSuccessTakePart: (bonusInstanceId: number) => void;
  isDisable: boolean;
  promoId: string;
  activeTag?: string;
};

export const BonusTakePartButton = ({
  bonusSource,
  bonusTemplateId,
  onSuccessTakePart,
  isDisable,
  promoId,
  activeTag
}: BonusTakePartButtonProps) => {
  const { FETCH_PROMOTIONS } = promotionsActions;
  const { push } = useHistory();
  const { t } = useI18n();
  const { login, promotions } = useGeneralRoutes();
  const redirectLink = `${promotions}/bonuses/${DEFAULT_ACTIVE_TAG}`;
  const bonusLoginLink = `${login}?${REDIRECT_PARAM}${redirectLink}`;
  const isLoggedIn = useIsLoggedIn();
  const { errorNotification, successNotification } = useNotifications();
  const logAmplitude = useLogAmplitude();

  const [isJoinBonusInProcess, setIsJoinBonusInProcess] = useState(false);

  const handleTakePartClick: MouseEventHandler = useCallback(
    async (event) => {
      try {
        event?.stopPropagation();

        logAmplitude({
          actionName: LOG_ACTIONS.PROMOS_BONUS_TAKE_PART,
          attributes: {
            bonus_template_id: Number(bonusTemplateId),
            bonus_name: promoId,
            bonus_source: bonusSource === 'bs' ? 'bonus_system' : 'crm',
            ...(activeTag && { category_name: activeTag })
          }
        });

        if (!isLoggedIn) {
          push(bonusLoginLink);
          return;
        }

        setIsJoinBonusInProcess(true);

        const response = await addBonusParticipant({
          bonusTemplateId,
          bonusSource
        });
        const { status, errorCode, data } = response;
        const { bonusInstanceId = 0 } = data ?? {};

        if (status === 'success') {
          successNotification(t('web.bonuses.userparticipation.success'));
          onSuccessTakePart(bonusSource === 'bs' ? bonusInstanceId : 0);
        } else {
          throw new Error(errorCode);
        }

        setIsJoinBonusInProcess(false);
      } catch {
        setIsJoinBonusInProcess(false);
        errorNotification(t(`web.bonuses.userparticipation.error`));
      }
    },
    [
      isLoggedIn,
      bonusTemplateId,
      push,
      bonusLoginLink,
      successNotification,
      t,
      errorNotification,
      FETCH_PROMOTIONS,
      onSuccessTakePart,
      bonusSource
    ]
  );

  return (
    <Button
      intent="primary"
      size="m"
      actionType="color1"
      fullWidth={true}
      onClick={handleTakePartClick}
      processing={isJoinBonusInProcess}
      data-role="promo-bonus-item-take-part-btn"
      disabled={isDisable}
    >
      {t('web.bonuses.button.takepart')}
    </Button>
  );
};
