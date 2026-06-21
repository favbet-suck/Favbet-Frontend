import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import LanguageSelect from './LanguageSelect';
import { LanguageProps } from './types';

import styles from './index.module.css';

const Language = ({
  id,
  isFooter = true,
  isHeader = false,
  hasAdditionalHeaderColor = false,
  classNames,
  isCustomFooter,
  isCustomLanguageSelect = false,
  hasDesktopSelect = false,
  isOpenExternal,
  title
}: LanguageProps) => {
  const { isDesktop } = useDeviceStore();
  const { isLandBase = false } = useOtherSettings();

  return (
    <Box
      justify="center"
      right={(isDesktop && !isCustomFooter) || isHeader ? 's' : undefined}
      className={clsx([
        styles.wrapper,
        !isLandBase && isFooter ? styles.footerLanguageSelect : '',
        isCustomFooter ? styles.customFooter : '',
        classNames?.wrapper
      ])}
      data-role="language-switcher"
    >
      <LanguageSelect
        isFooter={!isLandBase && isFooter}
        isHeader={isHeader}
        isCustomFooter={isCustomFooter}
        isCustomLanguageSelect={isCustomLanguageSelect}
        isOpenExternal={isOpenExternal}
        classNames={{
          ...classNames,
          containerClass: clsx(
            `${styles.select}  languageDropdownContainer`,
            classNames?.containerClass
          ),
          contentClass: styles.triggerClassName,
          triggerContentClass: clsx([
            classNames?.triggerContent,
            styles.triggerContent
          ]),
          triggerContentTitleClass: clsx([
            classNames?.triggerContentTitle,
            styles.triggerContentTitle,
            hasAdditionalHeaderColor && isHeader && styles.header
          ]),
          arrowColor: clsx([
            classNames?.arrowColor,
            styles.arrowColor,
            hasAdditionalHeaderColor && isHeader && styles.header
          ])
        }}
        id={id}
        hasDesktopSelect={hasDesktopSelect}
        title={title}
        arrowSize="s"
        selectSize="xs"
      />
    </Box>
  );
};

export default Language;
