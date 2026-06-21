import {
  ComponentType,
  ReactElement,
  useCallback,
  useContext,
  useState
} from 'react';
import { get } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import {
  COMPONENTS_TYPES,
  PageComponentsContext,
  useSiteSettings
} from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { CoefTypeSwitcher } from '../CoefTypeSwitcher';
import { LineView } from '../LineView';
import { ThemesSwitcher } from '../ThemesSwitcher';
import { TimeZoneSwitcher } from '../TimeZoneSwitcher';
import { SecondarySubMenuItems } from './SecondarySubMenuItems';

import styles from './index.module.css';

type SecondaryMenuItem = {
  id: string | number;
  link: string;
  title?: string;
  icon?: string;
  isPrimary?: boolean;
};

type UserSettingsProps = {
  items?: SecondaryMenuItem[];
  showTimeZoneSelector?: boolean;
  showCoefSwitcher?: boolean;
  showLineSettings?: boolean;
  isShowLanguageUserSettings?: boolean;
  showSettings?: boolean;
};

export const UserSettings = ({
  items = [],
  showTimeZoneSelector = true,
  showCoefSwitcher = false,
  showLineSettings = false,
  isShowLanguageUserSettings = false,
  showSettings = false
}: UserSettingsProps): ReactElement => {
  const [isOpen, setIsOpen] = useState(false);
  const onClick = useCallback(() => setIsOpen((prevState) => !prevState), []);
  const { [COMPONENTS_TYPES.LANGUAGE]: LanguageComponent } = useContext<
    Record<string, ComponentType<Record<string, unknown>>>
  >(PageComponentsContext);
  const { otherSettings } = useSiteSettings();

  const { t } = useI18n();

  const isShowThemesSwitcher = get(
    otherSettings,
    'themes.isShowThemesSwitcher',
    false
  );

  return (
    <>
      {isOpen ? (
        <Box
          data-role="user-settings"
          justify="between"
          padding="s m"
          className={styles.container}
          align="center"
        >
          <Box className={styles.wrap}>
            <Box align="center">
              <Icon
                name="icons/general/state/settings"
                size="m"
                color="sub_menu_default"
              />
            </Box>
            {showTimeZoneSelector && (
              <Box data-role="user-settings-time-zone-switcher">
                <TimeZoneSwitcher
                  switcherClassName={styles.switcherContainer}
                  customTriggerClassNames={{
                    className: styles.customTriggerContainer
                  }}
                />
              </Box>
            )}
            {showCoefSwitcher && (
              <Box data-role="user-settings-coef-switcher">
                <AText
                  breed="B"
                  size="s"
                  color="sub_menu_default"
                  className={styles.settingsTitle}
                >
                  {t('web.settings.coefficients.title')}
                </AText>
                <CoefTypeSwitcher
                  switcherClassName={styles.switcherContainer}
                  customTriggerClassNames={{
                    className: styles.switcherTriggerContainer
                  }}
                />
              </Box>
            )}
            {showLineSettings && (
              <Box data-role="user-settings-line-view">
                <AText
                  data-role="user-settings-line-view-title"
                  breed="B"
                  size="s"
                  color="sub_menu_default"
                  className={styles.settingsTitle}
                >
                  {t('web.settings.lineview.title.desktop')}
                </AText>
                <LineView iconOptions={{ size: 'l' }} />
              </Box>
            )}
          </Box>
          <Box onClick={onClick} className={styles.cursor}>
            <Icon
              name="icons/general/action/close"
              size="s"
              color="txt_color_7"
              data-role="user-settings-close"
            />
          </Box>
        </Box>
      ) : (
        <Box padding="0 m" align="center" gap="m">
          {isShowThemesSwitcher && <ThemesSwitcher />}
          {isShowLanguageUserSettings && (
            <LanguageComponent
              classNames={{
                textClassName: styles.textClassName,
                dropdownClassName: styles.dropdownClassName
              }}
            />
          )}
          <SecondarySubMenuItems items={items} />
          {showSettings && (
            <>
              {items.length > 0 && (
                <Box
                  className={styles.separator}
                  data-role="user-settings-separator"
                />
              )}
              <Box
                align="center"
                onClick={onClick}
                className={styles.cursor}
                data-role="sports-settings-icon"
              >
                <Icon
                  name="icons/general/state/settings"
                  size="m"
                  color="sub_menu_default"
                />
              </Box>
            </>
          )}
        </Box>
      )}
    </>
  );
};
