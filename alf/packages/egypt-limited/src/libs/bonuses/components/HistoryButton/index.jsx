// delete

import clsx from 'clsx';
import { Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const HistoryButton = ({
  title = 'web.account.bonuses.historyButtonLabel',
  className,
  ...buttonProps
}) => {
  const { allTypesBonusesHistory } = useGeneralRoutes();
  const { t } = useI18n();

  return (
    <Button
      size="l"
      actionType="color2"
      intent="primary"
      className={clsx([styles.historyButton, className])}
      component={LocalizedLink}
      to={allTypesBonusesHistory}
      {...buttonProps}
    >
      {t(title)}
    </Button>
  );
};
