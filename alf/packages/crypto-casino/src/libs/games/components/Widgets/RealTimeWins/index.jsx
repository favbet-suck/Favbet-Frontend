import { useOtherSettings } from '@namespace/cms';
import { CASINO_TYPE, RealTimeWinsList } from '@namespace/games';
import { RealTimeWinsItem } from './components/RealTimeWinsItem';
import { RealtimeWinsSkeleton } from './components/RealtimeWinsSkeleton';
import { SliderBadge } from './components/SliderBadge';
import { RealTimeWinsWrapper } from './components/WrapperComponent';
import {
  CASINO_GAME_LIST,
  DEFAULT_FAKE_CONFIG,
  DEFAULT_MIN_AMOUNT_FILTER_CONFIG,
  SLIDER_ITEMS_LENGTH
} from './constants';

import styles from './index.module.css';

export const RealTimeWins = () => {
  const {
    realTimeWinsMin = {},
    fakeRealTimeWins = {},
    realTimeWinsDelay = 2.5
  } = useOtherSettings();

  const {
    isEnabled: isFakeWinsEnabled,
    config: fakeWinsConfig = DEFAULT_FAKE_CONFIG
  } = fakeRealTimeWins;

  const {
    isEnabled: isMinAmountFilterEnabled,
    config: minAmountFilterConfig = DEFAULT_MIN_AMOUNT_FILTER_CONFIG
  } = realTimeWinsMin;

  return (
    <RealTimeWinsList
      isPauseOnHover={true}
      casinoType={CASINO_TYPE.CASINO}
      delay={realTimeWinsDelay}
      gameList={CASINO_GAME_LIST}
      wrapperComponent={RealTimeWinsWrapper}
      skeletonComponent={RealtimeWinsSkeleton}
      itemComponent={RealTimeWinsItem}
      sliderStartBadge={SliderBadge}
      sliderItemsLength={SLIDER_ITEMS_LENGTH}
      showWithErrorCondition={isFakeWinsEnabled}
      classNames={{
        carouselContainer: styles.carouselContainer,
        realTimeWinsHeaderTitleWrapper: styles.realTimeWinsHeaderTitleWrapper
      }}
      {...(isFakeWinsEnabled && { fakeWinsConfig })}
      {...(isMinAmountFilterEnabled && { minAmountFilterConfig })}
    />
  );
};
