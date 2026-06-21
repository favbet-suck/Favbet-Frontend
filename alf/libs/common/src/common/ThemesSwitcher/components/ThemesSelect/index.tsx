import { ReactElement, useMemo } from 'react';
import { Box, Select, SELECT_TYPE } from '@alf/uikit';
import { SelectOnChangeDataType } from '@alf/uikit/src/components/Select/types';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { ThemeIcon } from '../../common/ThemeIcon';

import styles from './index.module.css';

type ThemeItem = {
  name: string;
};

type ThemesSelectClassNames = {
  containerClass?: string;
  triggerContentClass?: string;
  triggerContentTitleClass?: string;
  arrowColor?: string;
  triggerContentClassActive?: string;
  errorBorderClass?: string;
};

type ThemesSelectProps = {
  activeTheme: string;
  classNames?: ThemesSelectClassNames;
  onChange: (option: SelectOnChangeDataType) => void;
  availableThemes: ThemeItem[];
};

export const ThemesSelect = ({
  activeTheme,
  classNames = {},
  onChange,
  availableThemes
}: ThemesSelectProps): ReactElement => {
  const { t, language } = useI18n();

  const { isDesktop, isDesktopDevice } = useDeviceStore();
  const options = useMemo(
    () =>
      availableThemes.map(({ name }) => ({
        iconElement: (
          <ThemeIcon themeName={name} availableThemes={availableThemes} />
        ),
        title: t(`themes.theme.name.${name}`),
        value: name
      })),
    [availableThemes, language]
  );

  const themesClassNames = {
    triggerClass: styles.trigger,
    ...classNames
  };

  return (
    <Box align="center">
      <Select
        value={activeTheme}
        options={options}
        onChange={onChange}
        additionalMobileSelectStyle={styles.mobileSelect}
        className={styles.container}
        additionSelectContentStyle={styles.contentStyle}
        additionSelectTitleStyle={styles.contentTitle}
        additionSelectOptionStyle={{
          active: styles.selectOptionActive,
          item: styles.selectOption
        }}
        additionSelectStyles={themesClassNames}
        selectType={SELECT_TYPE.ADDITIONAL}
        isDesktop={isDesktop || isDesktopDevice}
        hasIcon={true}
        hasCheck={false}
        hasDesktopSelect={true}
      />
    </Box>
  );
};
