import { FC, useCallback } from 'react';
import { bonusesActions } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { BONUS_CARD_COLORS } from '../../constants';
import BsBonusCard, { BsBonusCardType } from '../BsBonusCard';

const { SET_IS_UPDATE_FUNDS_BONUS_LIST } = bonusesActions;

const PwsBonusCard: FC<BsBonusCardType> = (props) => {
  const { bonuses = {} } = useOtherSettings();
  const { isShowMultilangImages = false } = bonuses;
  const { language } = useI18n();

  const defaultImageUrl = `/images/bonuses/${
    isShowMultilangImages ? `${language}/` : ''
  }freespins.png`;

  const onBonusCancelConfirm = useCallback(() => {
    SET_IS_UPDATE_FUNDS_BONUS_LIST(true); // funds bonuses section may be updated after accept pws bonus with pwb cancel
  }, []);

  return (
    <BsBonusCard
      {...props}
      cardColor={BONUS_CARD_COLORS.ORANGE}
      defaultImageUrl={defaultImageUrl}
      isShowFreeSpinsCountForPws={true}
      isWagerAmountBeforeGameNameForPws={true}
      isShowZeroTotalWagerForCompletedPws={true}
      onBonusCancelConfirm={onBonusCancelConfirm}
    />
  );
};

export default PwsBonusCard;
