import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { LocalizedNavLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const NavigationSection = ({ title, items = [] }) => {
  const { t } = useI18n();

  return (
    <Box direction="column" gap="m">
      <AText breed="B">{t(title)}</AText>
      <Box align="start" direction="column" gap="s">
        {items.map(({ link, title: navTitle }) => (
          <LocalizedNavLink
            key={navTitle}
            to={link}
            className={styles.link}
            onClick={() =>
              logAction(LOG_ACTIONS.MENU_CLICK, {
                menu_item_name: t(navTitle),
                to: link
              })
            }
          >
            {t(navTitle)}
          </LocalizedNavLink>
        ))}
      </Box>
    </Box>
  );
};
