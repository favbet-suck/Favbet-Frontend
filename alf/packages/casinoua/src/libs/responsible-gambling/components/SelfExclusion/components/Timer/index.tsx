import { FC, useEffect, useState } from 'react';
import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

type TimerProps = {
  text: string;
  onCancel: () => void;
};

const Timer: FC<TimerProps> = ({ onCancel, text }) => {
  const [timer, setTimer] = useState(59);

  useEffect(() => {
    let interval: number | null = null;
    if (timer > 0) {
      interval = window.setInterval(() => {
        setTimer(timer - 1);
      }, 1000);
    }
    if (timer === 0) {
      onCancel();
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [timer]);

  return (
    <Box align="center" direction="column">
      <AText
        align="center"
        className={styles.text}
        color="po_txt_color_1"
        breed="B"
        size="l"
      >
        {text}
      </AText>
      <AText color="po_txt_color_1" breed="BU" size="4xl">
        {`00 : ${timer > 9 ? timer : `0${timer}`}`}
      </AText>
    </Box>
  );
};

export default Timer;
