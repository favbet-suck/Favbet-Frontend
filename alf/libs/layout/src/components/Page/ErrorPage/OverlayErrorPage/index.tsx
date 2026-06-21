import React, { ReactElement } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useHead } from '@namespace/common';
import { COLOR_SCHEME_DARK } from '@namespace/helpers';
import { LocalizedLink } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useColorScheme } from '@namespace/themes';

import styles from './index.module.css';

type DefaultErrorPageImage = {
  light: string;
  dark: string;
};

export interface DefaultErrorPageProps {
  errorCode?: string | number;
  text?: string;
  link?: string;
  buttonText?: string;
  image?: ReactElement | DefaultErrorPageImage | null;
  imgName?: string;
}

export const DefaultErrorPage = ({
  errorCode,
  text,
  link,
  buttonText,
  image,
  imgName
}: DefaultErrorPageProps): ReactElement => {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme.selectedColorMode === COLOR_SCHEME_DARK;

  const src =
    image && typeof image === 'object'
      ? (image as DefaultErrorPageImage)?.[isDark ? 'dark' : 'light']
      : undefined;

  const renderImage = () => {
    if (React.isValidElement(image)) {
      return image;
    }
    return src ? (
      <img
        data-role={`error-${errorCode}-code-value`}
        src={src}
        alt={text}
        className={styles.image404}
      />
    ) : (
      <Image
        data-role={`error-${errorCode}-code-value`}
        name={imgName || 'general/404'}
        alt={text}
        className={styles.image404}
      />
    );
  };

  useHead({
    meta: [{ name: 'prerender-status-code', content: String(errorCode) }]
  });

  return (
    <Box
      className={styles.page404}
      direction="column"
      justify="center"
      align="center"
    >
      <Box
        className={styles.contentWrapper}
        direction="column"
        justify="end"
        align="center"
      >
        <Box className={styles.textContainer} direction="column" align="center">
          {renderImage()}
          <AText
            className={styles.text}
            data-role={`error-${errorCode}-title-text`}
            breed="BU"
            size="xl"
            color="txt_color_7"
          >
            {text}
          </AText>
          {link && (
            <Button
              data-role={`error-${errorCode}-button-text`}
              to={link}
              component={LocalizedLink}
              size="m"
              actionType="color1"
              intent="primary"
              className={styles.homeLink}
            >
              {buttonText}
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
};
