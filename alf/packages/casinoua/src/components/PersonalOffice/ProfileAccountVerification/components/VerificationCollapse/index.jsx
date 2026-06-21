import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';

import styles from './index.module.css';

export const VerificationCollapse = ({
  image,
  title,
  subTitle,
  icon,
  iconColor
}) => {
  const { t } = useI18n();

  return (
    <Box direction="column" className={styles.wrapper}>
      <Box
        gap="s"
        align="center"
        justify="between"
        className={styles.titleWrapper}
      >
        <Box direction="column">
          <AText
            breed="B"
            size="s"
            color="po_txt_color_1"
            className={styles.titleText}
          >
            {t(title)}
          </AText>
          <AText breed="R" size="xs" color="po_txt_color_3">
            {t(subTitle)}
          </AText>
        </Box>

        <Box>
          {image && <Image name={image} height="32px" alt={t(title)} />}
          {icon && (
            <Icon name={icon} size="xl" alt={t(title)} color={iconColor} />
          )}
        </Box>
      </Box>
    </Box>
  );
};
