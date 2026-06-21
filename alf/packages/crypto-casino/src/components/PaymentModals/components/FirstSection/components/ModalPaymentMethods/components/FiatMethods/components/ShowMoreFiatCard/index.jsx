import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const ShowMoreFiatCard = ({ title, icons, onClick, isExpanded }) => {
  const { t } = useI18n();
  const visibleIcons = icons.slice(0, 2);
  const hiddenCount = Math.max(icons.length - 2, 0);

  return (
    <Box
      className={styles.cardWrapper}
      align="center"
      direction="column"
      gap="s"
      onClick={onClick}
    >
      {isExpanded ? (
        <Box className={styles.showLessWrapper}>
          <Icon
            name="icons/general/nav/left"
            size="s"
            color="btn_primary_txt_color_2"
            className={styles.showLessIcon}
          />
        </Box>
      ) : (
        <Box className={styles.iconsWrapper}>
          {visibleIcons.map((icon, idx) => (
            <img
              key={`${icon}-title`}
              alt=""
              src={`/minio/payadmitIconsPopup/${icon}.svg`}
              className={clsx(
                styles.icon,
                idx === 0 ? styles.icon1 : styles.icon2
              )}
            />
          ))}
          {hiddenCount > 0 && (
            <Box className={styles.counter}>
              <AText
                breed="B"
                color="txt_color_1"
                className={styles.counterText}
              >{`+${hiddenCount}`}</AText>
            </Box>
          )}
        </Box>
      )}

      <AText color="txt_color_1">
        {t(`web.paymentsPopup.methods.${title}`)}
      </AText>
    </Box>
  );
};
