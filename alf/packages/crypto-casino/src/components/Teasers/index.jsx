import clsx from 'clsx';
import { useGetIsMainLobby } from '@namespace/games';
import { TeasersVersion2 } from '@namespace/sports';
import { TeasersHeader } from './components/TeasersHeader';

import styles from './index.module.css';

export const Teasers = () => {
  const isMainLobby = useGetIsMainLobby();

  return (
    <TeasersVersion2
      {...(isMainLobby
        ? {
            sportTeaserRedirect: false,
            redirectAfterBet: true,
            headerComponent: TeasersHeader,
            navigationOptions: { dots: false },
            arrowOptions: { name: 'icons/general/nav/left' },
            classNames: {
              widgetClassName: styles.widget,
              teaserClassName: styles.teaser,
              teaserGeneralClassName: styles.teaserGeneral,
              leftArrowClassName: clsx(styles.leftArrow, styles.arrow),
              rightArrowClassName: clsx(styles.rightArrow, styles.arrow),
              imageWrapperClassName: styles.imageWrapper,
              contentClassName: styles.slideContent
            }
          }
        : {
            classNames: {
              imageWrapperClassName: styles.imageWrapper,
              contentClassName: styles.slideContent
            }
          })}
    />
  );
};
