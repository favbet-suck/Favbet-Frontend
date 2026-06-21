import { useState } from 'react';
import { Button, Overlay } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

type PreviewProps = {
  gameCode: string;
  provider: string;
};

const Preview = ({ gameCode, provider }: PreviewProps) => {
  const [isOverlayShown, setIsOverlayShown] = useState(true);
  const { t } = useI18n();
  const userId = useUserStore('id') as string | number | undefined;

  const handleClick = () => {
    logAction(LOG_ACTIONS.PLAY_INSTANT_GAME, {
      gameCode,
      gameProvider: provider,
      userId
    });

    setIsOverlayShown(false);
  };

  if (!isOverlayShown) {
    return null;
  }

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }}>
      <Button
        intent="primary"
        actionType="color2"
        size="s"
        className={styles.button}
        onClick={handleClick}
      >
        {t('games.playForReal')}
      </Button>
    </Overlay>
  );
};

export default Preview;
