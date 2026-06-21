import { FC, ReactNode } from 'react';
import clsx from 'clsx';
import { Image } from '@namespace/icons2';
import { AText } from '../../../AText';
import { Box } from '../../../Box';

import styles from './index.module.css';

interface ClassNames {
  text?: string;
  infoText?: string;
}

interface EmptyProps {
  image?: ReactNode;
  text: string;
  infoText?: string;
  className?: string;
  classNames?: ClassNames;
}

export const Empty: FC<EmptyProps> = ({
  image,
  text,
  infoText,
  className = '',
  classNames = {}
}) => (
  <Box
    direction="column"
    align="center"
    justify="center"
    className={clsx([styles.wrapper, className])}
    data-role="empty-wrapper"
  >
    {image || (
      <Image
        name="general/looking_for"
        className={styles.image}
        alt=""
        data-role="empty-image"
      />
    )}
    <AText
      className={clsx([styles.text, classNames.text])}
      breed="BU"
      align="center"
      data-role="empty-text"
    >
      {text}
    </AText>
    {infoText && (
      <Box margin="s 0 0 0" data-role="empty-info-text-wrapper">
        <AText
          className={clsx([styles.infoText, classNames.infoText])}
          breed="R"
          align="center"
          data-role="empty-info-text"
        >
          {infoText}
        </AText>
      </Box>
    )}
  </Box>
);
