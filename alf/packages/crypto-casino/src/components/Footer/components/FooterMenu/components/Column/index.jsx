import { kebabCase } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { GenericLink } from '@namespace/layout/src/common/GenericLink';

import styles from './index.module.css';

export const Column = ({ title = '', items = [] }) => {
  const { t } = useI18n();

  return (
    <Box data-role={title} direction="column" className={styles.container}>
      <AText
        className={styles.title}
        size="m"
        transform="uppercase"
        color="txt_color_1"
      >
        {t(title)}
      </AText>
      <ul className={styles.menu}>
        {items.map(({ id, title: itemTitle, link, Component = null }, idx) => {
          const key = idx + (itemTitle ?? id ?? '');
          return (
            <li
              data-role={itemTitle && kebabCase(itemTitle)}
              key={key}
              className={styles.menuItem}
            >
              {Component || (
                <GenericLink
                  itemTitle={itemTitle}
                  link={link}
                  entryPoint="footer"
                  analyticAction={LOG_ACTIONS.SECTION_OPEN}
                  linkCustomClass={styles.link}
                  linkClass={styles.link}
                />
              )}
            </li>
          );
        })}
      </ul>
    </Box>
  );
};
