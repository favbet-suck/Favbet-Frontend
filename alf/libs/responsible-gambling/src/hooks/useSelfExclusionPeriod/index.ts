import { useI18n } from '@namespace/i18n';
import { IS_LIMIT_DEFAULT } from '../../components/SelfExclusion/constants';
import { SelfExclusionData } from '../../components/SelfExclusion/types';

type SelfExclusionPeriod = {
  title: string;
  subtitle?: string;
};

const LIMIT_STATE_CANCELLED = 'cancelled';

export const useSelfExclusionPeriod = (
  limit: SelfExclusionData
): SelfExclusionPeriod | null => {
  const { t, f } = useI18n();

  const {
    period,
    state,
    activeTill,
    [IS_LIMIT_DEFAULT]: isDefaultLimit
  } = limit;

  const isLimitIndefinite = !period;
  const isCancelled = state === LIMIT_STATE_CANCELLED;

  const formattedActiveTill = f
    .getDateTime({ date: +activeTill * 1000 })
    .toFormat('dd.MM.yyyy HH:mm');

  if (isDefaultLimit) {
    return null;
  }

  if (isLimitIndefinite) {
    return isCancelled
      ? {
          title: t(
            'web.personaloffice.responsiblegambling.exclusionlimit.earlycancellation',
            [formattedActiveTill]
          )
        }
      : {
          title: t('responsibleGambling.exclusionLimit.finishDateIndefinite')
        };
  }

  return {
    title: t('responsibleGambling.exclusionLimit.finishDate'),
    subtitle: formattedActiveTill
  };
};
