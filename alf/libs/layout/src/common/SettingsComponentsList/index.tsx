import { ReactElement } from 'react';
import clsx from 'clsx';
import { AText, Box, ButtonSize, SelectContentSize } from '@alf/uikit';
import { CoefTypeSwitcher, TimeZoneSwitcher } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { LiteModeSwitcher } from '@namespace/lite-mode';
import { useSetLineView } from '@namespace/user';
import LanguageSelect from '../Language/LanguageSelect';
import { SettingsLineView } from '../SettingsLineView';
import SettingsSchemeSwitcher from '../SettingsSchemeSwitcher';

import styles from './index.module.css';

type Config = {
  isShowLanguage: boolean;
  isShowLineView: boolean;
  isShowOdds: boolean;
  isShowThemes: boolean;
  isShowTimeZone: boolean;
  arrowSize?: 'xs' | 's' | 'm';
  isShowLiteModeSwitcher?: boolean;
  isCustomLanguageSelect?: boolean;
  hasDesktopSelect?: boolean;
  lineViewButtonSize?: ButtonSize;
  selectContentSize?: SelectContentSize;
};

type SettingsComponentsListProps = {
  config: Config;
  languageSelectSize?: 'xs' | 's' | 'm';
  schemeSwitcherIconSize?: string;
};

const SettingsComponentsList = ({
  config,
  languageSelectSize,
  schemeSwitcherIconSize = 'm'
}: SettingsComponentsListProps): ReactElement => {
  const { t } = useI18n();
  const {
    isShowLanguage = true,
    isShowLineView = true,
    isShowOdds = true,
    isShowThemes = true,
    isShowTimeZone = true,
    isShowLiteModeSwitcher = false,
    isCustomLanguageSelect = false,
    hasDesktopSelect = false,
    lineViewButtonSize = 'm',
    selectContentSize = 'xs',
    arrowSize = 'xs'
  } = config;
  useSetLineView();

  return (
    <Box direction="column" className={styles.container}>
      {isShowLiteModeSwitcher && (
        <Box className={styles.sectionWrapper}>
          <LiteModeSwitcher />
        </Box>
      )}
      {isShowLanguage && (
        <Box
          data-role="settings-language-container"
          className={styles.sectionWrapper}
          direction="column"
        >
          <AText
            data-role="settings-language-title"
            className={styles.title}
            breed="R"
            size="m"
            color="input_label_txt"
          >
            {t('web.settings.language.title')}
          </AText>
          <LanguageSelect
            data-role="settings-language"
            title="web.settings.language"
            arrowSize={arrowSize}
            hasCheck={hasDesktopSelect}
            hasDesktopSelect={hasDesktopSelect}
            isCustomLanguageSelect={isCustomLanguageSelect}
            selectSize={languageSelectSize}
            classNames={{
              flagIconClass: styles.languageFlagIcon,
              containerClass: clsx(styles.languageSelect, {
                [styles.languageDesktopSelect]: hasDesktopSelect
              }),
              triggerContentClass: styles.languageTriggerContent,
              additionalMobileSelectStyleClass: styles.additionalLanguageSelect,
              additionSelectTitleStyleClass:
                styles.additionSelectTitleStyleClass,
              additionalSelectContentStyleClass: clsx(
                styles.additionalSelectContentStyleClass,
                {
                  [styles.additionalSelectContentStyleClassDesktop]:
                    hasDesktopSelect
                }
              ),
              additionSelectOptionStyleClass:
                styles.additionSelectOptionStyleClass,
              additionSelectOptionStyleActiveClass:
                styles.additionSelectOptionStyleActiveClass
            }}
            isFooter={false}
            isHeader={false}
            isCustomFooter={false}
            id=""
          />
        </Box>
      )}
      {isShowThemes && (
        <Box
          data-role="settings-color-scheme-container"
          className={styles.sectionWrapper}
          direction="column"
        >
          <AText
            data-role="settings-color-scheme-title"
            className={styles.title}
            breed="R"
            size="m"
            color="txt_color_2"
          >
            {t('web.settings.theme.title')}
          </AText>
          <SettingsSchemeSwitcher iconSize={schemeSwitcherIconSize} />
        </Box>
      )}
      {isShowTimeZone && (
        <Box
          data-role="settings-time-zone-container"
          className={styles.sectionWrapper}
          direction="column"
        >
          <AText
            data-role="settings-time-zone-title"
            className={styles.title}
            breed="R"
            size="m"
            color="txt_color_2"
          >
            {t('web.settings.timezone.title')}
          </AText>
          <TimeZoneSwitcher
            arrowSize={arrowSize}
            contentSize={selectContentSize}
            selectSize="s"
            switcherClassName={clsx([
              styles.switcherContainer,
              styles.timeZoneSwitcher
            ])}
            additionalContentStyles={styles.additionalPopoverStyles}
          />
        </Box>
      )}
      {isShowOdds && (
        <Box
          data-role="settings-coefficients-container"
          className={styles.sectionWrapper}
          direction="column"
        >
          <AText
            data-role="settings-coefficients-title"
            className={styles.title}
            breed="R"
            size="m"
            color="txt_color_2"
          >
            {t('web.settings.coefficients.title')}
          </AText>
          <CoefTypeSwitcher
            arrowSize={arrowSize}
            selectSize="s"
            contentSize={selectContentSize}
            switcherClassName={styles.switcherContainer}
            additionalContentStyles={styles.additionalPopoverStyles}
          />
        </Box>
      )}
      {isShowLineView && (
        <Box
          data-role="settings-line-view-container"
          className={styles.sectionWrapper}
          direction="column"
        >
          <AText
            data-role="settings-line-view-container"
            className={styles.title}
            breed="R"
            size="m"
            color="txt_color_2"
          >
            {t('web.settings.lineview.title.mobile')}
          </AText>
          <SettingsLineView buttonSize={lineViewButtonSize} />
        </Box>
      )}
    </Box>
  );
};

export default SettingsComponentsList;
