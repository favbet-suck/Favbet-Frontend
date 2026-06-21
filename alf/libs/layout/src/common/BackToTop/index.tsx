import { ReactElement } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useConfig } from '@namespace/cms';
import { scrollTo } from '@namespace/helpers';
import { SCROLLABLE_COLUMN } from '../../constants';

import styles from './index.module.css';

type BackToTopProps = {
  id: string;
  customButtonIcon: string;
  className: string;
};

export const onBackToTopClick = () => {
  scrollTo({ top: 0, behavior: 'smooth' });

  for (const el of document.querySelectorAll(`.${SCROLLABLE_COLUMN}`)) {
    if (el instanceof HTMLElement) {
      scrollTo({ el, top: 0, behavior: 'smooth' });
    }
  }

  logAction(LOG_ACTIONS.BACK_TO_TOP);
};

const BackToTop = ({
  id,
  customButtonIcon,
  className
}: BackToTopProps): ReactElement => {
  const { config = {} } = useConfig(id);
  const { margin, customButton = '', ...rest } = config;

  const customIcon = customButtonIcon || customButton;

  const customStyles = {
    backgroundImage: `url(${customIcon})`,
    ...rest
  };

  if (customIcon) {
    return (
      <Box
        style={customStyles}
        margin={margin}
        className={clsx([styles.backToTop, styles.custom, className])}
        onClick={onBackToTopClick}
        data-role="footer-back-to-top-button-new"
      />
    );
  }

  return (
    <Box
      margin={margin}
      className={styles.backToTop}
      onClick={onBackToTopClick}
      data-role="footer-back-to-top-button"
    />
  );
};

export default BackToTop;
