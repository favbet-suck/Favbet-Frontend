import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useAccountStatuses, useUserStore } from '@namespace/user/src/store';
import { getViewType } from './getViewType';
import { useCreateContentData } from './useCreateContentData';

import styles from './index.module.css';

export const NotAllowedPlayInfo = ({ header }) => {
  const userOptions = useUserStore('userOptions');
  const {
    isPassportVerifiedByRisk,
    additionalInformationRequired,
    isPassportInVerification,
    isAddictedUser
  } = useAccountStatuses();

  const viewType = getViewType({
    isPassportVerifiedByRisk,
    additionalInformationRequired,
    isPassportInVerification,
    isAddictedUser,
    userOptions
  });
  const { title, text, backgroundClass, button } =
    useCreateContentData(viewType);

  return (
    <>
      {header && <Box className={styles.headerContainer}>{header}</Box>}
      <Box align="center" direction="column" className={styles.wrapper}>
        <Box className={clsx([styles.bgImages, styles[backgroundClass]])} />
        <Box className={styles.stopLogo} />

        <Box>{title && title}</Box>
        {button && button}

        <Box className={styles.textContainer}>{text}</Box>
      </Box>
    </>
  );
};
