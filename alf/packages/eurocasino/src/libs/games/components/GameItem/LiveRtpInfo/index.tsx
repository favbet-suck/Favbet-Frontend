import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { ILiveRtpInfo } from '../../../types';

import styles from './index.module.css';

type LiveRtpInfoProps = {
  liveRtpInfo?: ILiveRtpInfo;
};

export const LiveRtpInfo: React.FC<LiveRtpInfoProps> = ({ liveRtpInfo }) => {
  if (isEmpty(liveRtpInfo)) {
    return null;
  }

  const { rtp, arrowUp } = liveRtpInfo;

  return (
    <Box className={styles.rtpInfoWrapper}>
      <Box
        className={clsx([
          styles.rtpInfo,
          arrowUp ? styles.rtpInfoHot : styles.rtpInfoCold
        ])}
        align="center"
      >
        <AText breed="BU" size="xs" color="tag_txt_1">
          RTP:
        </AText>
        <AText
          breed="BU"
          size="xs"
          className={styles.rtpValue}
          color="tag_txt_1"
        >
          {`${rtp}%`}
        </AText>
        <Box left="xxs">
          <Icon
            name={arrowUp ? 'icons/general/up' : 'icons/general/down'}
            color="tag_txt_1"
            size="xs"
          />
        </Box>
      </Box>
    </Box>
  );
};
