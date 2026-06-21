import { useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';

import styles from './index.module.css';

export const VerificationCollapse = ({
  iconComponent,
  title,
  description,
  descImage,
  processing,
  buttonText,
  onButtonClick
}) => {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);

  const onToggleCollapse = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <Box direction="column" className={styles.wrapper}>
      <Box
        onClick={onToggleCollapse}
        gap="s"
        align="center"
        justify="between"
        className={styles.titleWrapper}
      >
        {iconComponent}
        <AText
          breed="B"
          size="m"
          color="po_txt_color_1"
          className={styles.titleText}
        >
          {t(title)}
        </AText>
        <Icon
          sie="m"
          name="icons/general/down"
          className={clsx([isOpen && styles.transformIcon])}
        />
      </Box>

      {isOpen && (
        <Box direction="column" gap="s">
          <Box>
            <AText breed="R" size="s" color="po_txt_color_1">
              {t(description)}
            </AText>
            {descImage && (
              <Image
                name={descImage}
                height="33px"
                alt="monobank"
                className={styles.image}
              />
            )}
          </Box>
          <Button size="l" processing={processing} onClick={onButtonClick}>
            {t(buttonText)}
          </Button>
        </Box>
      )}
    </Box>
  );
};
