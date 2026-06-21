import { useMemo } from 'react';
import clsx from 'clsx';
import { AText, BottomSheetPopup, Box } from '@alf/uikit';
import { Close, VideoPlayer } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { BROWSER_TYPES, detectBrowser } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { VIDEO_SRC_MAP } from '../../constants';

import styles from './index.module.css';

const currentBrowser = detectBrowser();

export type InstructionsPWAProps = {
  setInstructions: (value: boolean) => void;
  classNames?: {
    closeClassName?: string;
    countClassName?: string;
    containerClassName?: string;
  };
};

export const InstructionsPWA = ({
  setInstructions,
  classNames
}: InstructionsPWAProps) => {
  const { t } = useI18n();

  const { isIOS, isAndroid } = useDeviceStore();

  const platformLowerCase = isAndroid ? 'android' : 'ios';

  const steps = useMemo(
    () => [
      {
        id: 1,
        title: t('web.pwa.instruction.step1.text', [currentBrowser]),
        content: t('web.pwa.instruction.step1.subtext', [currentBrowser])
      },
      {
        id: 2,
        title: t(`web.pwa.instruction.step2.text.${platformLowerCase}`),
        content: t(`web.pwa.instruction.step2.subtext.${platformLowerCase}`, [
          currentBrowser
        ])
      },
      {
        id: 3,
        title: t(`web.pwa.instruction.step3.text.${platformLowerCase}`),
        content: t(`web.pwa.instruction.step3.subtext.${platformLowerCase}`)
      }
    ],
    [currentBrowser, platformLowerCase]
  );

  const { currentOS, streamUrl } = useMemo(() => {
    if (isIOS) {
      const isValid = currentBrowser === BROWSER_TYPES.Chrome;

      return {
        currentOS: 'iOS',
        streamUrl: VIDEO_SRC_MAP.iOS[isValid ? currentBrowser : 'default']
      };
    }

    if (isAndroid) {
      return {
        currentOS: 'Android',
        streamUrl: VIDEO_SRC_MAP.Android
      };
    }

    return {
      currentOS: '',
      streamUrl: VIDEO_SRC_MAP.iOS.default
    };
  }, [isIOS, isAndroid]);

  const {
    closeClassName = '',
    countClassName = '',
    containerClassName = ''
  } = classNames || {};

  const renderSteps = () => {
    return steps.map(({ id, title, content }) => (
      <Box gap="s" key={id}>
        <Box
          className={clsx(styles.count, countClassName)}
          justify="center"
          align="center"
        >
          <AText breed="B" size="s">
            {id}
          </AText>
        </Box>
        <Box flex="1" direction="column">
          <AText breed="B" size="l">
            {title}
          </AText>
          <AText
            size="m"
            component="p"
            className={styles.subtext}
            dangerouslySetInnerHTML={{
              __html: content
            }}
          />
        </Box>
      </Box>
    ));
  };

  const onClose = () => setInstructions(false);

  return (
    <BottomSheetPopup onClose={onClose}>
      <Box
        direction="column"
        gap="m"
        className={clsx(styles.container, containerClassName)}
      >
        <Box align="center" justify="center" className={styles.header}>
          <AText size="l" breed="B">
            {t('web.pwa.instruction.title', [currentOS])}
          </AText>
          <Close
            onClose={onClose}
            className={clsx(styles.close, closeClassName)}
          />
        </Box>
        <Box direction="column" gap="m">
          {renderSteps()}
        </Box>
        <VideoPlayer
          height="210"
          streamUrl={streamUrl}
          type="video/mp4"
          mute={true}
        />
      </Box>
    </BottomSheetPopup>
  );
};
