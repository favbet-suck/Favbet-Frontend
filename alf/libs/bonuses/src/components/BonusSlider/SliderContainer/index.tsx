import { SwiperCarousel } from '@alf/uikit';
import {
  NormalizedBsDepositBonus,
  NormalizedCrmDepositFreeSpinBonus,
  NormalizedCrmDepositFundsBonus
} from '../../../types';
import { SliderHeader } from './components/SliderHeader';
import { SliderItem } from './components/SliderItem';

export const SliderContainer = ({
  bonuses,
  handleBonusClick,
  activeBonusId,
  userCurrency
}: {
  bonuses: (
    | NormalizedCrmDepositFundsBonus
    | NormalizedBsDepositBonus
    | NormalizedCrmDepositFreeSpinBonus
  )[];
  handleBonusClick: (args: { bonusId: number; type: string }) => void;
  activeBonusId: number | null;
  userCurrency: string;
}) => {
  return (
    <SwiperCarousel
      headerComponent={
        <SliderHeader bonuses={bonuses} activeBonusId={activeBonusId} />
      }
      navigation={{
        arrows: false
      }}
      autoPlay={false}
      animationDuration={200}
      slidesPerView="auto"
      spaceBetween={8}
    >
      {bonuses.map((bonus) => (
        <SliderItem
          bonus={bonus}
          key={bonus.bonusId}
          onClick={handleBonusClick}
          activeBonusId={activeBonusId}
          userCurrency={userCurrency}
        />
      ))}
    </SwiperCarousel>
  );
};
