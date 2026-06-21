import { isEmpty, replace } from 'lodash-es';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { BannerSwiper } from '@namespace/layout';
import { useMatchPath } from '@namespace/router';
import { useGetIsMainLobby } from '../../libs/games';

export const Banner = ({ id }) => {
  const { config } = useConfig(id);
  const { lobby, games } = useGeneralRoutes();

  const isMainLobby = useGetIsMainLobby();

  const match = useMatchPath([lobby, games], {
    isReturnFullMatch: true
  });

  const bannerType = replace(config.height, /\D/g, '');

  const isCasinoType = bannerType === '1';

  if (isEmpty(match) && isCasinoType) {
    return null;
  }

  return (
    <BannerSwiper
      config={config}
      bannerType={bannerType}
      isCasinoType={isCasinoType}
      commonSwiperOptions={{
        circular: true,
        navigation: { arrows: false, dots: false }
      }}
      casinoSwiperOptions={{
        circular: true,
        breakpoints: {
          320: { slidesPerView: 1.3 },
          768: { slidesPerView: 1.8 },
          ...(isMainLobby
            ? { 1024: { slidesPerView: 2.4 }, 1366: { slidesPerView: 3.3 } }
            : { 1024: { slidesPerView: 2.8 } })
        }
      }}
    />
  );
};
