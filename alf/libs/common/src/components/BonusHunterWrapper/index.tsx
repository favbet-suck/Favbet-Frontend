import { ReactNode } from 'react';
import { useI18n } from '@namespace/i18n';
import { useAccountStatuses } from '@namespace/user/src/store';
import { BonusHunterBlock } from './BonusHunterBlock';

// TODO: discuss with @i.postol, maybe we need another category of wrappers like componentWrappers or move it to common components or something other
export const BonusHunterWrapper = ({ children }: { children: ReactNode }) => {
  const { t } = useI18n();
  const { isBonusHunter } = useAccountStatuses();

  if (!isBonusHunter) {
    return children;
  }

  return <BonusHunterBlock text={t('bonusHunter.unavailableSection')} />;
};
