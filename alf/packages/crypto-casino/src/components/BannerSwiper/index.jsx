import { isEmpty, replace } from 'lodash-es';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { MODAL_QUERY_PARAMETER_NAME } from '@namespace/helpers';
import { BannerSwiper } from '@namespace/layout';
import { useMatchPath, useSearchParams } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { StickyMobileBlock } from '../StickyMobileBlock';
import { BannerFilters } from './components/BannerFilters';
import { MainLobbyJoinUsBanner } from './components/MainLobbyJoinUsBanner';
import { Skeleton } from './components/Skeleton';

import styles from './index.module.css';

export const Banner = ({ id }) => {
  const params = useSearchParams();
  const { config } = useConfig(id);

  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();

  const { lobby, games, casinoFavorite, casinoRecentlyPlayed } =
    useGeneralRoutes();

  const match = useMatchPath([lobby, games, `${games}/:categoryId`], {
    isReturnFullMatch: true
  });
  const isLobbyPage = !isEmpty(
    useMatchPath([lobby], {
      isReturnFullMatch: true
    })
  );
  const isNotFilteredCasinoGames = !isEmpty(
    useMatchPath([casinoFavorite, casinoRecentlyPlayed], {
      isReturnFullMatch: true
    })
  );

  const isPageInModal = Boolean(params[MODAL_QUERY_PARAMETER_NAME]);

  const bannerType = replace(config.height, /\D/g, '');

  const isCasinoType = bannerType === '1';

  if (!userInfoLoaded) {
    return <Skeleton />;
  }

  if ((isEmpty(match) && !isPageInModal) || isNotFilteredCasinoGames) {
    return null;
  }

  if (isLobbyPage && !isLoggedIn) {
    return (
      <>
        <MainLobbyJoinUsBanner />
        <StickyMobileBlock>
          <BannerFilters />
        </StickyMobileBlock>
      </>
    );
  }

  return (
    <>
      <BannerSwiper
        config={config}
        bannerType={bannerType}
        isCasinoType={isCasinoType}
        commonSwiperOptions={{ navigation: { arrows: false } }}
        casinoSwiperOptions={{ hideDots: true, autoHeight: true }}
        classNames={{
          sliderImage: styles.sliderImage,
          sliderContainer: styles.sliderContainer,
          sliderWrapper: styles.sliderWrapper,
          slider: styles.slider
        }}
      />
      {isLobbyPage && (
        <StickyMobileBlock>
          <BannerFilters />
        </StickyMobileBlock>
      )}
    </>
  );
};
