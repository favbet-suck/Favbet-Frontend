import { FC, useCallback, useState } from 'react';
import { AText, Box, ToggleCheckbox } from '@alf/uikit';
import { COOKIE_MANAGEMENT_TYPES } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Cookie } from '../../../../types';
import { ArrowIcon } from '../../common/ArrowIcon';
import { CookieItem } from '../CookieItem';

import styles from './index.module.css';

type CookieTypeItemProps = {
  type: string;
  title?: string;
  cookies: Cookie[];
  description?: string;
  selectionCookies: string[];
  clickOnList: () => void;
  setSelectionCookies: (type: string) => void;
};

export const CookieTypeItem: FC<CookieTypeItemProps> = ({
  type,
  title = '',
  cookies,
  description = '',
  selectionCookies,
  clickOnList,
  setSelectionCookies
}) => {
  const { t } = useI18n();

  const [isOpenCookiesList, setIsOpenCookiesList] = useState(false);

  const cookiesCount = cookies?.length;

  const onClick = useCallback(() => {
    setIsOpenCookiesList((prev) => !prev);

    clickOnList();
  }, [clickOnList]);

  return (
    <Box className={styles.blockWrapper} data-testid="cookie-type-item">
      <ArrowIcon
        actualIsOpen={isOpenCookiesList}
        onClick={onClick}
        data-role={`cookies-modal-type-${type}-arrow`}
      />
      <Box className={styles.blockContent} direction="column">
        <Box className={styles.titleBlock} align="center">
          {type !== COOKIE_MANAGEMENT_TYPES.NECESSARY && (
            <ToggleCheckbox
              checked={selectionCookies.includes(type)}
              data-role={`cookie-${type}-`}
              onClick={() => setSelectionCookies(type)}
              className={styles.toggle}
              data-testid="cookie-type-toggle"
            />
          )}
          <AText
            className={styles.title}
            size="l"
            breed="B"
            color="po_txt_color_1"
            data-testid="cookie-type-title"
            data-role={`cookies-modal-type-title-${type}`}
          >
            {t(title)}
          </AText>
          {Boolean(cookiesCount) && (
            <Box
              align="center"
              justify="center"
              className={styles.count}
              data-testid="cookie-type-count"
            >
              <AText
                data-role={`cookies-modal-type-count-${type}`}
                size="xs"
                overflow="ellipsis"
                color="po_txt_color_2"
              >
                {cookiesCount}
              </AText>
            </Box>
          )}
        </Box>
        {description && (
          <AText
            size="m"
            color="po_txt_color_1"
            data-testid="cookie-type-description"
            data-role={`cookies-modal-type-description-${type}`}
          >
            {t(description)}
          </AText>
        )}
        {isOpenCookiesList && (
          <Box
            direction="column"
            className={styles.cookiesList}
            data-testid="cookie-type-list"
          >
            <Box className={styles.line} />
            {cookies.map((cookieItem) => {
              return (
                <CookieItem
                  key={cookieItem.name}
                  clickOnList={clickOnList}
                  {...cookieItem}
                />
              );
            })}
          </Box>
        )}
      </Box>
    </Box>
  );
};
