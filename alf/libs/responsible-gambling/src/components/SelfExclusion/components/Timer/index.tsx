import { FC, useEffect, useState } from 'react';
import { AText } from '@alf/uikit';

interface IProps {
  onCancel: () => void;
}

export const Timer: FC<IProps> = ({ onCancel }) => {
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
    <AText color="po_txt_color_1" breed="BU" size="4xl">
      {`00 : ${timer > 9 ? timer : `0${timer}`}`}
    </AText>
  );
};
