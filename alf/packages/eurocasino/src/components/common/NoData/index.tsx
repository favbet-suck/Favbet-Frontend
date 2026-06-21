import clsx from 'clsx';
import { AText, ATextSizeProps, Box, Button } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

type NoDataProps = {
  image: string;
  imageDataRole?: string;
  titleKey: string;
  titleSize?: ATextSizeProps;
  hintKey?: string;
  hintSecondRowKey?: string;
  buttonHint?: string;
  actionUrl?: string;
  compensateHeight?: string;
  CustomActions?: React.ReactNode;
  className?: string;
};

export const NoData = ({
  image,
  imageDataRole = 'no-data',
  titleKey,
  titleSize = 'xl',
  hintKey,
  hintSecondRowKey,
  buttonHint,
  actionUrl,
  compensateHeight,
  CustomActions,
  className
}: NoDataProps) => {
  const { t } = useI18n();

  return (
    <Box
      flexGrow="1"
      direction="column"
      className={clsx(styles.wrap, className)}
    >
      <Box
        flexGrow="1"
        align="center"
        justify="center"
        direction="column"
        gap="lg"
        style={{
          paddingBottom: compensateHeight ? `var(--${compensateHeight})` : 0
        }}
      >
        <Image
          name={image}
          width="120px"
          height="120px"
          alt="no data"
          data-role={imageDataRole}
        />
        <Box gap="s" align="center" justify="center" direction="column">
          <AText
            size={titleSize}
            transform="uppercase"
            align="center"
            className={styles.noDataTitle}
          >
            {t(titleKey)}
          </AText>
          <Box direction="column">
            {hintKey && (
              <AText
                size="m"
                breed="R"
                align="center"
                className={styles.noDataHintText}
              >
                {t(hintKey)}
              </AText>
            )}
            {hintSecondRowKey && (
              <AText
                size="m"
                breed="R"
                align="center"
                className={styles.noDataHintText}
              >
                {t(hintSecondRowKey)}
              </AText>
            )}
          </Box>
        </Box>
        {CustomActions ||
          (actionUrl && buttonHint && (
            <Button
              size="xl"
              intent="tertiary"
              component={LocalizedLink}
              to={actionUrl}
            >
              <AText breed="BU" size="s">
                {t(buttonHint)}
              </AText>
            </Button>
          ))}
      </Box>
    </Box>
  );
};
