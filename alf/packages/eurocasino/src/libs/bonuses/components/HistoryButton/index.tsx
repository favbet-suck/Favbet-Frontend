import { FC } from 'react';
import clsx from 'clsx';
import { Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type HistoryButtonType = {
  title?: string;
  className?: string;
  size?: 's' | 'l' | 'm' | 'xl';
};

export const HistoryButton: FC<HistoryButtonType> = ({
  title = 'web.account.bonuses.historyButtonLabel',
  className,
  ...buttonProps
}) => {
  const { bonusesV2AllHistory } = useGeneralRoutes();
  const { t } = useI18n();

  return (
    <Button
      size="l"
      actionType="color1"
      intent="secondary"
      className={clsx([styles.historyButton, className])}
      component={LocalizedLink}
      to={bonusesV2AllHistory}
      {...buttonProps}
    >
      {t(title)}
    </Button>
  );
};
