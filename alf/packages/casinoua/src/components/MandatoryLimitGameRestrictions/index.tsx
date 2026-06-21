import { NotAllowedPlayInfo } from '../../libs/games/components/NotAllowedPlayInfo';
import { RESTRICTED_ACCESS_COMPONENTS } from '../../libs/games/constants';

const MandatoryLimitGameRestrictions = () => {
  return (
    <NotAllowedPlayInfo
      componentViewType={RESTRICTED_ACCESS_COMPONENTS.MANDATORY_LIMIT}
    />
  );
};

export default MandatoryLimitGameRestrictions;
