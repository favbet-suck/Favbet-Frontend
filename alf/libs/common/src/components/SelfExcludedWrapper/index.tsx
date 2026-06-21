import { ReactNode } from 'react';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { LIMIT_TYPES } from '@namespace/responsible-gambling/src/constants';
import { useLimits } from '@namespace/responsible-gambling/src/hooks/useLimits';
import { SelfExcludedBlock } from './SelfExcludedBlock';

export const SelfExcludedWrapper = ({
  children
}: {
  children: ReactNode;
}): ReactNode => {
  const [selfExclusion] = useLimits(LIMIT_TYPES.SELF_EXCLUSION);
  const { isShowSelfExcludedBlock = false } = useOtherSettings();
  const selfExclusionList = Array.isArray(selfExclusion) ? selfExclusion : [];

  if (!isShowSelfExcludedBlock || isEmpty(selfExclusionList)) {
    return children;
  }

  return <SelfExcludedBlock selfExclusion={selfExclusionList} />;
};
