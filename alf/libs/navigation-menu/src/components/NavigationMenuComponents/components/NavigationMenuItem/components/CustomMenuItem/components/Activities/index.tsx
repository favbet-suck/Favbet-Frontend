/* eslint-disable no-underscore-dangle */
import { useCallback, useEffect } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useAuthorizedCallback } from '@namespace/account';
import { useLocation } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import {
  smarticoActions,
  useIsSmarticoEnabled,
  useSmarticoStore
} from '@namespace/smartico';
import { MenuItem } from '../../../../../../../../common/MenuItem';
import {
  type CustomMenuItemComponentProps,
  type CustomNavigationMenuItem
} from '../../../../../../../../types';

import styles from './index.module.css';

const { SET_INBOX_MESSAGES_COUNT } = smarticoActions;

interface SmarticoProps {
  core_inbox_unread_count?: number;
}

export const Activities = ({
  item,
  classNames,
  isMenuCollapsed,
  onClick
}: CustomMenuItemComponentProps<CustomNavigationMenuItem>) => {
  const { isSmarticoEnabledInConfiguration } = useIsSmarticoEnabled();
  const { push } = useHistory();
  const { pathname } = useLocation();

  const { inboxMessagesCount } = useSmarticoStore();

  const isNotificationVisible = inboxMessagesCount > 0;

  const onWidgetOpen = () => {
    push(`${pathname}?sFrame=smartico/activities`);
  };

  const onClickInbox = useAuthorizedCallback(onWidgetOpen);

  const onInboxOpen = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();

    window._smartico?.dp?.('dp:inbox');
  }, []);

  useEffect(() => {
    if (window._smartico) {
      const setMessageCount = (props: SmarticoProps) => {
        if (props.core_inbox_unread_count !== undefined) {
          SET_INBOX_MESSAGES_COUNT(props.core_inbox_unread_count);
        }
      };

      // @ts-expect-error - TODO: fix this
      window._smartico.on('props_change', setMessageCount);
    }
  }, [window._smartico]);

  return isSmarticoEnabledInConfiguration ? (
    <Box
      className={clsx(
        styles.container,
        isMenuCollapsed && styles.menuCollapsed
      )}
    >
      <MenuItem
        item={{
          ...item,
          icon:
            isNotificationVisible && isMenuCollapsed
              ? '/minio/navigation-menu/activities-collapsed-with-notification.svg'
              : item.icon
        }}
        classNames={classNames?.item}
        onClick={(currentItem, e) => {
          onClickInbox();
          onClick?.(currentItem, e);
        }}
        isMenuCollapsed={isMenuCollapsed}
      />
      <AText
        size="s"
        color="po_txt_color_2"
        onClick={onInboxOpen}
        className={clsx(styles.counter, {
          [styles.isOpen]: isNotificationVisible
        })}
      >
        {inboxMessagesCount < 10 ? inboxMessagesCount : '9+'}
      </AText>
    </Box>
  ) : null;
};
