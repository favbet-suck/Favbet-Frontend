import { useContext } from 'react';
import { Accordion, Box } from '@alf/uikit';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import { IS_PRERENDER } from '@namespace/helpers';
import { LocalizedNavLink, useI18n } from '@namespace/i18n';
import { Column } from './components/Column';

import styles from './index.module.css';

export const FooterMenu = ({ id }) => {
  const { t } = useI18n();
  const [{ components = {} }] = useContext(SiteSettingsContext);
  const { footer = { footerMenuConfig: {} } } = useOtherSettings();

  const { config = {} } = components[id] || footer?.footerMenuConfig;
  const { items = [] } = config;

  return (
    <Box className={styles.wrapper}>
      <Box className={styles.columnsWrapper}>
        {items.map(({ title, link, items: subItems = [] }, index) => {
          const key = index + title;
          return subItems.length ? (
            <Column title={title} items={subItems} key={key} />
          ) : (
            <Box key={key} align="center" margin="0 m 0 m">
              <LocalizedNavLink to={link}>{title}</LocalizedNavLink>
            </Box>
          );
        })}
      </Box>
      <Box className={styles.accordionWrapper} direction="column" gap="xs">
        {items.map(({ title, items: subItems = [] }, index) => {
          const key = index + title;
          return (
            <Accordion
              key={key}
              withArrows={true}
              isOpen={IS_PRERENDER || undefined}
              classNames={{
                containerClassName: styles.accordionContainer,
                headerClassName: styles.accordionHeader,
                openAccordion: styles.accordionOpenHeader,
                arrowsWrapperClassName: styles.accordionArrowsWrapper
              }}
              title={t(title)}
              arrowsSize="2xs"
            >
              <Box direction="column">
                {subItems.map((item) => (
                  <Box key={key} className={styles.accordionItem}>
                    <LocalizedNavLink
                      to={item.link}
                      className={styles.accordionLink}
                    >
                      {t(item.title)}
                    </LocalizedNavLink>
                  </Box>
                ))}
              </Box>
            </Accordion>
          );
        })}
      </Box>
    </Box>
  );
};
