import { useCallback, useEffect, useState } from 'react';
import { debounce } from 'lodash-es';
import { Overlay } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const SwipeUp = () => {
  const { t } = useI18n();
  const { isLandscape }: { isLandscape: boolean } = useDeviceStore();
  const [mustScroll, setMustScroll] = useState(false);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (isLandscape) {
      setMustScroll(true);
    }
    setHeight(window.innerHeight);
  }, []);

  const handleScroll = useCallback(
    debounce(() => {
      setMustScroll(false);
    }, 200),
    [height, isLandscape]
  );

  const handleResize = useCallback(
    debounce(() => {
      if (window.innerHeight < height) {
        window.scrollTo(0, 0);
        setMustScroll(true);
      }
      setHeight(window.innerHeight);
    }, 200),
    [height]
  );

  useEffect(() => {
    window.addEventListener('touchend', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('touchend', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [handleScroll, handleResize]);

  return (
    <>
      {isLandscape && mustScroll && (
        <Overlay classNames={{ wrapperClass: styles.overlay }}>
          <div className={styles.text}>{t('games.launcher.swipeUp.text')}</div>
        </Overlay>
      )}
    </>
  );
};

export default SwipeUp;
