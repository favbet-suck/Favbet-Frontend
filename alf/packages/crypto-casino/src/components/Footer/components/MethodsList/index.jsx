import { useState } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon as IconComponent } from '@namespace/icons2';

import styles from './index.module.css';

export const MethodsList = () => {
  const { t } = useI18n();
  const [isExpanded, setIsExpanded] = useState(false);
  const { footer } = useOtherSettings();
  const { isMobile } = useDeviceStore();

  const { methodsList = [] } = footer;

  if (isEmpty(methodsList)) {
    return null;
  }

  const limitPerRow = isMobile ? 6 : 8;
  const hasToggle = methodsList.length > limitPerRow;

  const collapsedVisibleCount = hasToggle ? limitPerRow - 1 : limitPerRow;

  const visibleMethods =
    isExpanded || !hasToggle
      ? methodsList
      : methodsList.slice(0, collapsedVisibleCount);

  return (
    <Box className={styles.wrapper}>
      <Box className={styles.methodsWrapper}>
        {visibleMethods.map(({ label, icon }) => (
          <Box key={label} align="center" justify="center">
            <img src={icon} alt={label} className={styles.methodIcon} />
          </Box>
        ))}

        {hasToggle && (
          <Box
            className={styles.collapsableButton}
            onClick={() => setIsExpanded((prev) => !prev)}
            align="center"
            justify="center"
          >
            <AText className={styles.collapsableText}>
              {t(`footer.methods.${isExpanded ? 'less' : 'more'}`)}
            </AText>
            <IconComponent
              name={`icons/general/nav/${isExpanded ? 'left' : 'right'}`}
              size="2xs"
              className={styles.collapsableIcon}
            />
          </Box>
        )}
      </Box>
    </Box>
  );
};
