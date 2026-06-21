import { type MouseEvent, useCallback } from 'react';
import clsx from 'clsx';
import { Button } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type ShowFilterButtonProps = {
  className?: string;
  label: string;
  onClick: () => void;
  changesCount?: number;
  isNeedShowFilterCounts?: boolean;
  selectedIconClassName?: string;
};

export const ShowFilterButton = ({
  className = '',
  label = '',
  onClick,
  changesCount,
  isNeedShowFilterCounts,
  selectedIconClassName = ''
}: ShowFilterButtonProps) => {
  const onButtonClick = useCallback(
    (e: MouseEvent) => {
      e.preventDefault();
      onClick?.();
    },
    [onClick]
  );

  return (
    <Button
      data-role="filters-btn"
      className={clsx(styles.button, className)}
      onClick={onButtonClick}
      intent="quaternary"
      actionType="color3"
      size="s"
      iconLeft={
        changesCount && !isNeedShowFilterCounts ? (
          <Icon
            name="icons/general/state/settings-selected"
            className={selectedIconClassName}
          />
        ) : (
          <Icon name="icons/general/state/settings-default" />
        )
      }
    >
      {label}
    </Button>
  );
};
