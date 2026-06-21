import { memo, ReactElement, useContext } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import {
  PageComponentsContext,
  SiteSettingsContext,
  useOtherSettings
} from '@namespace/cms';
import { ErrorBoundary, ReCaptcha } from '@namespace/common';
import {
  ComponentsMap,
  FooterProps,
  MenuContentProps,
  SiteSettingsContextProps
} from './types';

import styles from './index.module.css';

const MenuContent = ({
  column = [],
  components,
  componentsMap,
  isCustomFooter
}: MenuContentProps): ReactElement => (
  <>
    {column.map((componentId) => {
      const Content = components[componentId]
        ? componentsMap[components[componentId].type]
        : null;

      return Content ? (
        <ErrorBoundary componentId={componentId} key={componentId}>
          <Content
            id={componentId}
            config={components[componentId]?.config}
            isFooter={true}
            isCustomFooter={isCustomFooter}
          />
        </ErrorBoundary>
      ) : null;
    })}
  </>
);
export const Footer = memo(
  ({ classNames = {}, isCustomFooter = false }: FooterProps) => {
    const { isShowReCaptchaSection = false } = useOtherSettings();
    const [settings]: [SiteSettingsContextProps] =
      useContext(SiteSettingsContext);
    const componentsMap = useContext(PageComponentsContext) as ComponentsMap;
    const {
      components = {},
      componentsMobile = {},
      footer = {},
      footerMobile = {}
    } = settings;
    const currentComponents = isCustomFooter ? componentsMobile : components;
    const { components: footerRows = [] } = isCustomFooter
      ? footerMobile
      : footer;
    const {
      components: componentsClassName = '',
      row: rowClassName = '',
      recaptchaStyles = ''
    } = classNames;

    if (!footerRows.length) {
      return null;
    }

    return (
      <Box
        justify="center"
        direction="column"
        className={clsx(
          styles.container,
          isCustomFooter && styles.customFooter,
          isCustomFooter && 'customFooter'
        )}
        flexShrink={0}
        data-role="page-footer-container"
      >
        <Box
          align="center"
          direction="column"
          className={`${styles.components} ${componentsClassName}`}
          data-role="footer-rows-wrapper"
        >
          {footerRows.map((column = [], idx: number) => (
            <Box
              className={`${styles.row} ${rowClassName}`}
              // eslint-disable-next-line react/no-array-index-key
              key={idx}
              data-role="footer-row"
            >
              <MenuContent
                column={column}
                components={currentComponents}
                componentsMap={componentsMap}
                isCustomFooter={isCustomFooter}
              />
              {footerRows.length - 1 === idx && isShowReCaptchaSection && (
                <ReCaptcha className={recaptchaStyles} />
              )}
            </Box>
          ))}
        </Box>
      </Box>
    );
  }
);

export default Footer;
