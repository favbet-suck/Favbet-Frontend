import { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import SnippetContent from '../SnippetContent';

import styles from './index.module.css';

type PrivacyPolicyNotificationProps = {
  currentPolicyContentId: string;
  onAccept: () => void;
  showMore: boolean;
  onShowMoreToggle: () => void;
  currentPolicyTitleId: string;
};

const PrivacyPolicyNotification = ({
  currentPolicyContentId,
  onAccept,
  showMore,
  onShowMoreToggle,
  currentPolicyTitleId
}: PrivacyPolicyNotificationProps) => {
  const { t } = useI18n();
  const scrollTopTarget = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showMore && scrollTopTarget.current) {
      scrollTopTarget.current.scrollIntoView(true);
    }
  }, [showMore]);

  return (
    <Box className={styles.overlay}>
      <Box
        className={clsx([
          styles.contentWrapper,
          showMore ? styles.full : styles.short
        ])}
      >
        <div ref={scrollTopTarget} className={styles.scrollTop} />

        {currentPolicyContentId && (
          <SnippetContent
            isShowContent={showMore}
            privacyPolicyId={currentPolicyContentId}
            privacyPolicyBannerTitle={currentPolicyTitleId}
          />
        )}
      </Box>
      <Box gap="s" className={styles.buttonWrapper}>
        <Button
          actionType="color1"
          intent="secondary"
          onClick={onShowMoreToggle}
          className={styles.button}
        >
          {t(
            `notifications.policychange.${showMore ? 'readless' : 'readmore'}`
          )}
        </Button>
        <Button onClick={onAccept} className={styles.button}>
          {t('notifications.policychange.accept')}
        </Button>
      </Box>
    </Box>
  );
};

export default PrivacyPolicyNotification;
