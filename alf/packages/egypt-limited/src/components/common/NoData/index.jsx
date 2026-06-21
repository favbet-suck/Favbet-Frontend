import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

export const NoData = ({
  image,
  imageDataRole = 'no-data',
  titleKey,
  titleSize = 'xl',
  hintBreed = 'R',
  hintKey,
  hintSecondRowKey,
  secondRowColor,
  hintColor,
  buttonHint,
  actionUrl,
  topSpacing,
  bottomSpacing,
  CustomActions,
  titleColor,
  className
}) => {
  const { t } = useI18n();

  const hintKeys = Array.isArray(hintKey) ? hintKey : [hintKey];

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
          ...(topSpacing && { paddingTop: `var(--${topSpacing})` }),
          ...(bottomSpacing && { paddingBottom: `var(--${bottomSpacing})` })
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
            {...(titleColor ? { color: titleColor } : {})}
          >
            {t(titleKey)}
          </AText>
          <Box direction="column">
            {hintKeys.map((hint) => (
              <AText
                size="m"
                key={hint}
                breed={hintBreed}
                align="center"
                className={styles.noDataHintText}
                {...(hintColor ? { color: hintColor } : {})}
              >
                {t(hint)}
              </AText>
            ))}
            {hintSecondRowKey && (
              <AText
                size="m"
                breed="R"
                align="center"
                className={styles.noDataHintText}
                {...(secondRowColor ? { color: secondRowColor } : {})}
              >
                {t(hintSecondRowKey)}
              </AText>
            )}
          </Box>
        </Box>
        {CustomActions ||
          (actionUrl && (
            <Button
              size="l"
              actionType="color2"
              component={LocalizedLink}
              to={actionUrl}
            >
              {t(buttonHint)}
            </Button>
          ))}
      </Box>
    </Box>
  );
};
