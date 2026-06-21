import { FC, useCallback, useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { ArrowIcon } from '../../common/ArrowIcon';

import styles from './index.module.css';

type CookieItemProps = {
  name?: string;
  title?: string;
  description?: string;
  clickOnList: () => void;
};

export const CookieItem: FC<CookieItemProps> = ({
  name = '',
  title = '',
  description = '',
  clickOnList
}) => {
  const { t } = useI18n();

  const [isOpenCookieDescription, setIsOpenCookieDescription] = useState(false);

  const onClick = useCallback(() => {
    setIsOpenCookieDescription((prev) => !prev);

    clickOnList();
  }, [clickOnList]);

  return (
    <Box
      className={styles.cookieItemWrapper}
      direction="column"
      data-testid="cookie-item"
      data-role="cookies-modal-type-inner-item"
    >
      <ArrowIcon
        actualIsOpen={isOpenCookieDescription}
        onClick={onClick}
        arrowsSize="xs"
        arrowsColor="accent_color_1"
        className={styles.icon}
      />
      <Box className={styles.cookieItem} direction="column">
        <AText size="m" breed="B" color="po_txt_color_1">
          {t(title)}
        </AText>
        {isOpenCookieDescription && (
          <Box
            direction="column"
            className={styles.descriptionWrapper}
            data-testid="cookie-item-description"
          >
            <AText
              size="s"
              color="po_txt_color_3"
              breed="B"
              data-testid="cookie-item-name"
            >
              {t(name)}
            </AText>
            <AText
              size="s"
              color="po_txt_color_3"
              data-testid="cookie-item-description-text"
            >
              {t(description)}
            </AText>
          </Box>
        )}
      </Box>
    </Box>
  );
};
