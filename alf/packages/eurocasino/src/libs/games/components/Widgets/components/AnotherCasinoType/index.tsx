import { AnotherCasinoTypeList } from '@namespace/games';
import { GamesHeader } from '../../../GamesSection/GamesHeader';
import Logo from './images/live-casino-widget.png';
import { AnotherCasinoTypeItem } from './AnotherCasinoTypeItem';

import styles from './index.module.css';

type AnotherCasinoTypeProps = {
  feedName: string;
  gamesServiceUrl: string;
};

export const AnotherCasinoType = ({
  feedName,
  gamesServiceUrl
}: AnotherCasinoTypeProps) => (
  <AnotherCasinoTypeList
    feedName={feedName}
    gamesServiceUrl={gamesServiceUrl}
    // @ts-expect-error todo: fix types
    headerComponent={GamesHeader}
    itemComponent={AnotherCasinoTypeItem}
    classNames={{
      carouselOverride: styles.carousel,
      widgetWrapperOverride: styles.carousel,
      anotherCasinoTypeDesktopScrollableWidgetOverride: styles.carousel
    }}
    logoImg={Logo}
    slidesPerView="auto"
    limit={1}
  />
);
