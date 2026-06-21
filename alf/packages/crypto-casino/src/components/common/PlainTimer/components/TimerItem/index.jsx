import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

export const TimerItem = ({
  time,
  title,
  enableSpaces = false,
  classNames = {}
}) => {
  const {
    wrapperClassName = '',
    timeClassName = '',
    titleClassName = ''
  } = classNames;

  return (
    <Box
      gap={enableSpaces ? 'xxs' : 0}
      className={clsx(styles.timerItemWrapper, wrapperClassName)}
    >
      <AText
        className={clsx(styles.dataItemTime, timeClassName)}
        align="center"
      >
        {time}
      </AText>
      <AText
        breed="R"
        color="po_txt_color_1"
        className={clsx(styles.dataItemTitle, titleClassName)}
      >
        {title}
      </AText>
    </Box>
  );
};
