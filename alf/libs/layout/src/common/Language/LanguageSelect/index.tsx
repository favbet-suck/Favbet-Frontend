import { ComponentType, useCallback, useContext } from 'react';
import clsx from 'clsx';
import { Select, SELECT_TYPE } from '@alf/uikit';
import { SiteSettingsContext, useConfig } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { scrollTo } from '@namespace/helpers';
import {
  transformLangToISO,
  useChangeLanguage,
  useI18n
} from '@namespace/i18n';
import { Flag } from '@namespace/icons2';
import { getThemesComponent, useGetThemeConfig } from '@namespace/themes';
import { FlagProps, LanguageOption, LanguageSelectProps } from '../types';

import styles from './index.module.css';

const LanguageSelect = ({
  classNames = {},
  isFooter,
  isHeader,
  isCustomFooter,
  id,
  title,
  arrowSize = 's',
  isCustomLanguageSelect,
  selectSize = 'xs',
  hasCheck = false,
  'data-role': dataRole,
  isOpenExternal,
  iconDropDownName
}: LanguageSelectProps) => {
  const {
    containerClass,
    flagIconClass,
    additionalMobileSelectStyleClass,
    customSelectContentStyle,
    contentTitle,
    additionalSelectContentStyleClass,
    additionSelectTitleStyleClass,
    additionSelectOptionStyleActiveClass,
    additionSelectOptionStyleClass
  } = classNames;
  const { t, language } = useI18n();
  const [settings]: [
    {
      siteConfig?: {
        languages?: string[];
      };
      otherSettings?: {
        languageConfig?: {
          showDropdownIconWhenOnlyOneOption?: boolean;
          disableDropdownWhenOnlyOneOption?: boolean;
          hasDesktopSelect?: boolean;
          hasPlaceholderRuFlag?: boolean;
        };
      };
    }
  ] = useContext(SiteSettingsContext);
  const { siteConfig = {}, otherSettings = {} } = settings;
  const { languages = [] } = siteConfig;
  const { languageConfig = {} } = otherSettings;
  const {
    showDropdownIconWhenOnlyOneOption = true,
    disableDropdownWhenOnlyOneOption = false,
    hasDesktopSelect = false,
    hasPlaceholderRuFlag = false
  } = languageConfig;
  const partnerClassnames = useGetThemeConfig('LanguageSelect');
  const { config = {} } = useConfig(id);
  const { enableRuFlag = false, showFlagIcons = true } = config;

  const [setNewLanguage] = useChangeLanguage();
  const { isDesktop } = useDeviceStore();
  const handleClick = useCallback(
    async (newLanguage: LanguageOption) => {
      await setNewLanguage(String(newLanguage.value));
      scrollTo();
    },
    [setNewLanguage]
  );
  const FlagComponent = getThemesComponent<FlagProps>(
    Flag as ComponentType<FlagProps>, // used "as" for specify a particular component type
    'LanguageFlagComponent'
  );

  const langArray = languages.map((name) => ({
    iconElement: (
      <FlagComponent
        size="s"
        iso={transformLangToISO(name, hasPlaceholderRuFlag || enableRuFlag)}
        className={`${styles.flagIcon} ${flagIconClass}`}
        data-role="language-flag-icon"
      />
    ),
    title: t(`${title || 'languages.short'}.${name}`),
    value: name
  }));

  const languageClassNames = {
    triggerClass: `${styles.trigger} languageDropdownTrigger`,
    triggerContentClass: partnerClassnames.tiggerContentClass,
    triggerContentTitleClass: partnerClassnames.triggerContentTitleClass,
    ...classNames
  };

  return (
    <Select
      data-role={dataRole}
      value={language}
      options={langArray}
      onChange={handleClick}
      className={clsx([
        containerClass,
        styles.container,
        isCustomFooter && styles.customFooter,
        partnerClassnames.languageSelect
      ])}
      size={selectSize}
      arrowSize={arrowSize}
      hasDesktopSelect={hasDesktopSelect}
      additionalMobileSelectStyle={clsx([
        additionalMobileSelectStyleClass,
        styles.mobileSelect
      ])}
      additionSelectContentStyle={clsx([
        additionalSelectContentStyleClass,
        styles.contentStyle,
        isHeader && styles.header,
        customSelectContentStyle
      ])}
      additionSelectTitleStyle={clsx([
        additionSelectTitleStyleClass,
        styles.contentTitle,
        isHeader && styles.header,
        contentTitle,
        partnerClassnames.additionSelectTitleStyleClass
      ])}
      additionalPopoverStyle={clsx([
        isFooter && styles.popover,
        classNames?.contentClassName
      ])}
      isCustomLanguageSelect={isCustomLanguageSelect}
      additionSelectStyles={languageClassNames}
      additionSelectOptionStyle={{
        active: clsx(
          additionSelectOptionStyleActiveClass,
          styles.selectOptionActive,
          isHeader && styles.header
        ),
        item: clsx(
          additionSelectOptionStyleClass,
          styles.selectOption,
          isHeader && styles.header
        )
      }}
      isDesktop={isDesktop || hasDesktopSelect}
      hasIcon={showFlagIcons}
      hasCheck={hasCheck}
      selectType={SELECT_TYPE.ADDITIONAL}
      showDropdownIconWhenOnlyOneOption={showDropdownIconWhenOnlyOneOption}
      disableDropdownWhenOnlyOneOption={disableDropdownWhenOnlyOneOption}
      isOpenExternal={isOpenExternal}
      isDisabledBottomElement={true}
      iconDropDownName={iconDropDownName}
    />
  );
};

export default LanguageSelect;
