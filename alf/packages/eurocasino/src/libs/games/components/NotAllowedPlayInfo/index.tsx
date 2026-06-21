import { Box } from '@alf/uikit';
import { useLocation } from '@namespace/i18n';
import { useAccountStatuses, useUserStore } from '@namespace/user/src/store';
import { getViewType } from './getViewType';
import { useCreateContentData } from './useCreateContentData';

import styles from './index.module.css';

type NotAllowedPlayInfoProps = {
  header?: React.ReactNode;
  componentViewType?: string;
};

export const NotAllowedPlayInfo: React.FC<NotAllowedPlayInfoProps> = ({
  header,
  componentViewType
}) => {
  const accountStatuses = useAccountStatuses();
  const userOptions = useUserStore('userOptions');
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const smarticoFrame = query.get('sFrame');
  const {
    isPassportVerifiedByRisk,
    isAdditionalInformationRequired,
    isPassportInVerification,
    isAddictedUser
  } = accountStatuses;

  const viewType = getViewType({
    isPassportVerifiedByRisk,
    isAdditionalInformationRequired,
    isPassportInVerification,
    isAddictedUser,
    userOptions
  });

  const ContentComponent = useCreateContentData(componentViewType || viewType);

  if (smarticoFrame && !componentViewType) {
    return null;
  }

  return (
    <>
      {header && <Box className={styles.headerContainer}>{header}</Box>}
      <ContentComponent />
    </>
  );
};
