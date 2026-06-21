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
        <AText breed="RU" size="xs" color={arrowUp ? 'tag_txt_2' : 'tag_txt_3'}>
          RTP:
        </AText>
        <AText
          breed="BU"
          size="xs"
          className={styles.rtpValue}
          color={arrowUp ? 'tag_txt_2' : 'tag_txt_3'}
        >
          {`${rtp}%`}
        </AText>
        <Box left="xxs">
          <Icon
            name={arrowUp ? 'icons/general/nav/up' : 'icons/general/nav/down'}
            color={arrowUp ? 'tag_txt_2' : 'tag_txt_3'}
            size="xs"
          />
        </Box>
      </Box>
    </Box>
  );
};
