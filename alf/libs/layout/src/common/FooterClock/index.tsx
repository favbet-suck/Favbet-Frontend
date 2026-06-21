import { ReactElement, useCallback, useEffect, useState } from 'react';
import clsx from 'clsx';
import { DateTime } from 'luxon';
import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type FooterClockProps = {
  classNames: {
    customClockWrapper?: string;
  };
};

const FooterClock = ({ classNames = {} }: FooterClockProps): ReactElement => {
  const dateFormatType = `dd'.'LL'.'yyyy '|' HH':'mm':'ss`;
  const localTimeZone = DateTime.local().toFormat('Z');
  const [clock, setClock] = useState(DateTime.local().toFormat(dateFormatType));
  const { customClockWrapper = '' } = classNames;
  const getDateTime = useCallback(() => {
    setClock(DateTime.local().toFormat(dateFormatType));
  }, [DateTime]);

  useEffect(() => {
    const intervalId = setInterval(getDateTime, 1000);
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <Box
      align="center"
      className={clsx([styles.clockWrapper, customClockWrapper])}
    >
      <Icon
        size="xs"
        color="footer_txt_2"
        name="icons/general/item/clock"
        className={styles.icon}
      />
      <AText color="footer_txt_2" size="s" className={styles.clock}>
        {clock}
      </AText>
      <AText color="footer_txt_2" size="s">
        {` (UTC ${localTimeZone})`}
      </AText>
    </Box>
  );
};

export default FooterClock;
