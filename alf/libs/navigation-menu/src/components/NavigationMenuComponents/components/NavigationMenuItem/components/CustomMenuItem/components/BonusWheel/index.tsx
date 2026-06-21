import { useCallback } from 'react';
import { useAuthorizedCallback } from '@namespace/account';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { useNavigate } from '@namespace/router';
import { HASH_BONUS_WHEEL } from '@namespace/wheel-of-fortune';
import { MenuItem } from '../../../../../../../../common/MenuItem';
import {
  type CustomMenuItemComponentProps,
  type CustomNavigationMenuItem
} from '../../../../../../../../types';

export const BonusWheel = ({
  item,
  classNames,
  isMenuCollapsed,
  onClick
}: CustomMenuItemComponentProps<CustomNavigationMenuItem>) => {
  const { wheelOfFortune = {} } = useOtherSettings();
  const { enabled: isWheelEnabled } = wheelOfFortune;

  const navigate = useNavigate();
  const { search } = useLocation();

  const onHandleWheelCallback = () => {
    navigate({
      hash: HASH_BONUS_WHEEL,
      search
    });
  };

  const onClickWheel = useAuthorizedCallback(onHandleWheelCallback);

  const onMenuItemClick = useCallback(() => {
    logAction(LOG_ACTIONS.WHEEL_OF_FORTUNE_CLICK);
    onClickWheel();
  }, [onClickWheel]);

  return isWheelEnabled ? (
    <MenuItem
      item={item}
      onClick={(currentItem, e) => {
        onMenuItemClick();
        onClick?.(currentItem, e);
      }}
      classNames={classNames?.item}
      isMenuCollapsed={isMenuCollapsed}
    />
  ) : null;
};
