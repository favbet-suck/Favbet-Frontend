import { useRef, useState } from 'react';
import { AText, Box, useOnClickOutside } from '@alf/uikit';
import { IS_PRERENDER } from '@namespace/helpers';
import { transformLangToISO, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import Language from '../../../Header/components/Language';
import { LanguageFlagComponent } from '../../../Header/components/Language/components/LanguageFlagComponent';

import styles from './index.module.css';

export const LanguageSelect = () => {
  const { t, language } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const toggleOpen = () => setIsOpen((prev) => !prev);
  const handleClose = () => setIsOpen(false);

  useOnClickOutside(handleClose, containerRef);

  return (
    <Box direction="column" justify="end" gap="m" className={styles.wrapper}>
      <AText
        size="m"
        color="footer_txt_2"
        className={styles.title}
        transform="uppercase"
      >
        {t('footer.language.title')}
      </AText>
      <Box onClick={toggleOpen} ref={containerRef}>
        <Box className={styles.trigger} gap="xs" padding="mxxs" align="center">
          <LanguageFlagComponent
            size="s"
            iso={transformLangToISO(language)}
            data-role="language-flag-icon"
          />
          <AText color="txt_color_2" className={styles.languageText}>
            {t(`languages.${language}`)}
          </AText>
          <Icon
            size="s"
            color="input_txt"
            className={styles.triggerIcon}
            name={`icons/general/${isOpen ? 'up' : 'down'}`}
          />
        </Box>
        <Language
          classNames={{
            customWrapperClassName: styles.customTriggerWrapper,
            customContentClassName: styles.customContentWrapper,
            customContainerClassName: styles.customContainer,
            customTriggerClassName: styles.customTrigger
          }}
          hasDesktopSelect={true}
          isOpenExternal={IS_PRERENDER || undefined}
        />
      </Box>
    </Box>
  );
};
