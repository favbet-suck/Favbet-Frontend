import { useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { InputField } from '@namespace/forms';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const PromoCodeField = ({
  isPrefilled = false,
  isEnableWelcomePack
}) => {
  const [isHiddenContentVisible, setHiddenContentVisible] =
    useState(isPrefilled);

  const toggleHiddenContent = () => {
    setHiddenContentVisible((prev) => !prev);
  };

  return (
    <Box
      direction="column"
      className={clsx(!isEnableWelcomePack && styles.container)}
    >
      <AText className={styles.title} onClick={toggleHiddenContent}>
        Have a promo code?&nbsp;
        <Icon
          name="icons/general/nav/right"
          size="2xs"
          className={clsx(styles.icon, {
            [styles.iconDown]: isHiddenContentVisible
          })}
          color="input_txt"
        />
      </AText>
      <Box
        className={clsx(styles.hiddenContent, {
          [styles.visible]: isHiddenContentVisible
        })}
      >
        <InputField
          name="promo"
          placeholder="register.steps.welcome.promoCode"
          size="s"
        />
      </Box>
    </Box>
  );
};
