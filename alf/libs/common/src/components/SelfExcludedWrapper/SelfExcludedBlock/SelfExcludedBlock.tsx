import { ReactElement } from 'react';
import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Image } from '@namespace/icons2';
import { useSelfExclusionPeriod } from '@namespace/responsible-gambling/src/hooks/useSelfExclusionPeriod';

import styles from './index.module.css';

type SelfExcludedBlockProps = {
  selfExclusion: Array<Parameters<typeof useSelfExclusionPeriod>[0]>;
};

export const SelfExcludedBlock = ({
  selfExclusion
}: SelfExcludedBlockProps): ReactElement => {
  const { isMobile } = useDeviceStore();

  const period = useSelfExclusionPeriod(selfExclusion[0]);

  const { title, subtitle = '' } = period || {};

  return (
    <Box
      className={styles.wrapper}
      direction="column"
      align="center"
      justify="center"
      data-role="self-excluded-block"
    >
      <Image
        className={styles.image}
        data-role="self-excluded-image"
        name="general/bonus_hunter"
      />
      <AText
        className={styles.text}
        size={isMobile ? '2xl' : '3xl'}
        data-role="self-excluded-text"
        color="txt_color_7"
        breed="BU"
        align="center"
      >
        {title}
      </AText>
      {subtitle && (
        <AText
          size={isMobile ? '2xl' : '3xl'}
          data-role="self-excluded-text"
          color="txt_color_7"
          breed="BU"
          align="center"
        >
          {subtitle}
        </AText>
      )}
    </Box>
  );
};
