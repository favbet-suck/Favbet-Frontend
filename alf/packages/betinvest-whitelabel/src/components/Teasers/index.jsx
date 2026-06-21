import { TeasersVersion2 } from '@namespace/sports';
import { useGetIsMainLobby } from '../../libs/games';

import styles from './index.module.css';

export const Teasers = () => {
  const isMainLobby = useGetIsMainLobby();

  return (
    <TeasersVersion2
      {...(isMainLobby && {
        classNames: {
          teaserClassName: styles.teaser,
          teaserGeneralClassName: styles.lobbyTeaserGeneral
        }
      })}
    />
  );
};
