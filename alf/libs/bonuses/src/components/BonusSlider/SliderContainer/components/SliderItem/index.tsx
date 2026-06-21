import {
  ForwardedRef,
  forwardRef,
  useCallback,
  useMemo,
  useState
} from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useGetImage } from '@namespace/themes';
import { BONUS_SLIDER_BONUS_TYPES } from '../../../../../constants';
import { useBonusImageUrl } from '../../../../../hooks/useBonusImageUrl';
import {
  NormalizedBsDepositBonus,
  NormalizedCrmDepositFreeSpinBonus,
  NormalizedCrmDepositFundsBonus
} from '../../../../../types';
import { Description } from './Description';

import styles from '../../../index.module.css';

export const SliderItem = forwardRef(
  (
    {
      bonus,
      activeBonusId,
      onClick,
      userCurrency
    }: {
      bonus:
        | NormalizedBsDepositBonus
        | NormalizedCrmDepositFreeSpinBonus
        | NormalizedCrmDepositFundsBonus;
      activeBonusId: number | null;
      onClick: (args: { bonusId: number; type: string }) => void;
      userCurrency: string;
    },
    ref: ForwardedRef<HTMLAnchorElement>
  ) => {
    const [isImageLoadError, setIsImageLoadError] = useState(false);
    const { type, bonusId, imageColorAccent, typeCheckingBonusType } = bonus;
    const { isSelectedDeposit } = typeCheckingBonusType === 'bs' ? bonus : {};
    const isActiveBonus =
      (type === BONUS_SLIDER_BONUS_TYPES.DEFAULT && !activeBonusId) ||
      isSelectedDeposit ||
      bonusId === activeBonusId;
    const getImg = useGetImage();

    const { accentImageUrl = '', defaultImageUrl = '' } =
      useBonusImageUrl(bonus);

    const onBonusClick = useCallback(() => {
      onClick({ bonusId, type });
    }, [bonusId, onClick, type]);

    const currentImageUrl = useMemo(() => {
      if (isImageLoadError) {
        return `/images/bonuses/${getImg(
          'bonusPlaceholderLight',
          'bonusPlaceholderDark'
        )}.png`;
      }

      return isActiveBonus ? accentImageUrl : defaultImageUrl;
    }, [
      isImageLoadError,
      isActiveBonus,
      accentImageUrl,
      defaultImageUrl,
      getImg
    ]);

    return (
      <Box
        ref={ref}
        className={clsx(
          styles.itemContainer,
          isActiveBonus && styles.activeBonus,
          isActiveBonus && styles[imageColorAccent]
        )}
        justify="between"
        onClick={onBonusClick}
      >
        <Description
          isActiveBonus={isActiveBonus}
          bonus={bonus}
          userCurrency={userCurrency}
        />
        <Box>
          <img
            src={currentImageUrl}
            alt="bonus_slider_item_background"
            onError={() => setIsImageLoadError(true)}
            className={styles.image}
          />
        </Box>
      </Box>
    );
  }
);
