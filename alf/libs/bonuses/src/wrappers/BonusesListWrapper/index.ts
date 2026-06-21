import { useEffect } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { bonusesActions } from '../../store';

const { FETCH_BONUS_TEMPLATES_IMAGES } = bonusesActions;

export const BonusesListWrapper = () => {
  const { isNewBonusImagesEnabled = false } = useOtherSettings();

  useEffect(() => {
    if (isNewBonusImagesEnabled) {
      FETCH_BONUS_TEMPLATES_IMAGES();
    }
  }, [isNewBonusImagesEnabled]);

  return null;
};
