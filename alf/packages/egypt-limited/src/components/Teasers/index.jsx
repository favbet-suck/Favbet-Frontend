import { TeasersVersion2 } from '@namespace/sports';
import { useGetIsMainLobby } from '../../libs/games';

import styles from './index.module.css';

export const Teasers = () => {
  const isMainLobby = useGetIsMainLobby();

  return (
    <TeasersVersion2
      {...(isMainLobby && {
        redirectAfterBet: true,
        classNames: {
          teaserClassName: styles.teaser,
          slideWrapper: styles.slideWrapper,
          teaserGeneralClassName: styles.lobbyTeaserGeneral
        },
        breakpoints: {
          320: { slidesPerView: 1.2 },
          576: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1366: { slidesPerView: 5 }
        }
      })}
    />
  );
};
