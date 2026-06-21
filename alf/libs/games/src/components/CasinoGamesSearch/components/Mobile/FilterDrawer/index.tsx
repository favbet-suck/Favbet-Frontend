import { useRef } from 'react';
import { Box, Button, NavigationDrawer, Overlay } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const FilterDrawer = ({
  onToggle,
  children = null,
  title,
  onResetClick = () => {},
  onApplyClick = () => {},
  wasFilterChanged,
  isFilterFilled,
  filterId = '',
  isOpen
}: {
  onToggle: () => void;
  children?: React.ReactNode;
  title?: string;
  onResetClick?: () => void;
  onApplyClick?: () => void;
  wasFilterChanged?: boolean;
  isFilterFilled?: boolean;
  filterId?: string;
  isOpen?: boolean;
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  useFixScroll(`${filterId}CasinoSearchFilterDropdown`, containerRef, isOpen);

  const { t } = useI18n();
  return isOpen ? (
    <Overlay
      classNames={{
        wrapperClass: styles.overlayWrapper
      }}
    >
      <NavigationDrawer
        ref={containerRef}
        title={title}
        onClose={onToggle}
        classNames={{
          wrapper: styles.drawerWrapper,
          title: styles.drawerTitle,
          footer: styles.drawerFooterWrapper,
          close: styles.closeIcon
        }}
        body={children}
        footer={
          <Box
            className={styles.drawerFooterContainer}
            data-role={`filter-drawer-footer-wrapper${filterId ? `_${filterId}` : ''}`}
          >
            <Button
              intent="secondary"
              className={styles.drawerFooterButton}
              onClick={onResetClick}
              disabled={!isFilterFilled}
              data-role="reset-button"
            >
              {t('web.games.search.filters.reset')}
            </Button>
            <Button
              className={styles.drawerFooterButton}
              onClick={onApplyClick}
              disabled={!wasFilterChanged}
              data-role="apply-button"
            >
              {t('web.games.search.filters.apply')}
            </Button>
          </Box>
        }
        icon={
          <Icon
            name="icons/general/action/close"
            size="s"
            color="txt_color_4"
            data-role="navigation-drawer-icon-close"
          />
        }
        dataRoleSuffix={filterId}
      />
    </Overlay>
  ) : null;
};
