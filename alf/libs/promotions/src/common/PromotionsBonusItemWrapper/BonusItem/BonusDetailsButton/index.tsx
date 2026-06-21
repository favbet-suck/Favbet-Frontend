import { useMemo } from 'react';
import { Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { BONUS_SOURCE_TYPE } from '../../../../constants';

type BonusDetailsButtonProps = {
  bonusSourceType?: string;
  bonusId?: number;
  isShowTakePart?: boolean;
};

export const BonusDetailsButton = ({
  bonusSourceType = '',
  bonusId,
  isShowTakePart = false
}: BonusDetailsButtonProps) => {
  const { push } = useHistory();
  const {
    fundsBonusDetails,
    bsBonusDetails,
    casinoBonusDetails,
    allTypesBonusesList
  } = useGeneralRoutes();
  const { t } = useI18n();

  const bonusLink = useMemo(() => {
    if (bonusSourceType?.startsWith('bs')) {
      return `${bsBonusDetails}/${bonusId}`;
    }

    return `${
      bonusSourceType === BONUS_SOURCE_TYPE.CRM_FREE_SPINS
        ? casinoBonusDetails
        : fundsBonusDetails
    }/${bonusId}`;
  }, [
    bonusId,
    bonusSourceType,
    bsBonusDetails,
    casinoBonusDetails,
    fundsBonusDetails
  ]);

  return (
    <Button
      onClick={() => push(!isShowTakePart ? bonusLink : allTypesBonusesList)}
      intent="secondary"
      size="m"
      actionType="color3"
      fullWidth={true}
      data-role="bonus-item-gotobonus-btn"
    >
      {t('web.bonuses.button.gotobonus')}
    </Button>
  );
};
