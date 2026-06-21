import { useSelfExclusionPeriod } from '@namespace/responsible-gambling';
import { NoData } from '../common/NoData';

export const SelfExcludedBlock = ({ selfExclusion }) => {
  const period = useSelfExclusionPeriod(selfExclusion[0]);

  const { title, subtitle = '' } = period || {};

  return (
    <NoData
      hintColor="state_info"
      titleColor="state_info"
      bottomSpacing="b-spacing-xxxl"
      image="general/shield_exclamation"
      titleKey="web.games.blocked.selfexcluded.title"
      hintKey={[title, subtitle]}
    />
  );
};
