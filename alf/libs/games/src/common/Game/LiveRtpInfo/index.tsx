import React from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { ILiveRtpInfoProps } from './types';

import styles from './index.module.css';

export const LiveRtpInfo: React.FC<ILiveRtpInfoProps> = ({ liveRtpInfo }) => {
  if (isEmpty(liveRtpInfo)) {
    return null;
  }

  const { rtp, arrowUp } = liveRtpInfo;

  return (
    <Box className={styles.rtpInfoWrapper} data-role="livertp-wrapper">
      <Box
        className={clsx([
          styles.rtpInfo,
          arrowUp ? styles.rtpInfoHot : styles.rtpInfoCold
        ])}
        align="center"
        data-role="livertp-container"
      >
        <AText
          breed="BU"
          size="xs"
          color={arrowUp ? 'tag_txt_4' : 'tag_txt_3'}
          data-role="livertp-amount"
        >
          RTP:
          {` ${rtp}%`}
        </AText>
        <Box left="xxs" data-role="livertp-icon-wrapper">
          <Icon
            name={arrowUp ? 'icons/general/nav/up' : 'icons/general/nav/down'}
            color={arrowUp ? 'tag_txt_4' : 'tag_txt_3'}
            size="xs"
            data-role="livertp-icon"
          />
        </Box>
      </Box>
    </Box>
  );
};
