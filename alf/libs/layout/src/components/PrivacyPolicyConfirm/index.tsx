import { useEffect, useRef, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  getSessionStorageValue,
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { useMatchPath } from '@namespace/router';
import {
  useAccountStatuses,
  useIsLoggedIn,
  userActions,
  useUserStore
} from '@namespace/user/src/store';
import PrivacyPolicyBanner from './PrivacyPolicyBanner';
import PrivacyPolicyNotification from './PrivacyPolicyNotification';

declare global {
  interface Window {
    closeBanner: () => void;
  }
}

const { UPDATE_POLICY } = userActions;

const PrivacyPolicyConfirm = () => {
  const showPrivacyPolicyRef = useRef<boolean>(
    getSessionStorageValue(
      SESSION_STORAGE_KEYS.SHOW_PRIVACY_POLICY_BANNER,
      false
    )
  );

  const [showPolicyAcceptance, setShowPolicyAcceptance] = useState(
    showPrivacyPolicyRef.current
  );
  const [notificationShowMore, setNotificationShowMore] = useState(false);

  const { isMobile } = useDeviceStore();

  const {
    policyBannerTitle = '',
    privacyPolicyRoutesBlocklist = [],
    customChat
  } = useOtherSettings();
  const matchBlockPages = useMatchPath(privacyPolicyRoutesBlocklist, {
    isReturnFullMatch: true
  });
  const isValidPage = isMobile ? isEmpty(matchBlockPages) : true;
  const isLoggedIn = useIsLoggedIn();
  const { currentPolicyContentId, id: userId } = useUserStore([
    'currentPolicyContentId',
    'id'
  ]);
  const { policyBlock } = useAccountStatuses();

  useEffect(() => {
    if (isLoggedIn) {
      const currentShowPrivacyPolicy = getSessionStorageValue(
        SESSION_STORAGE_KEYS.SHOW_PRIVACY_POLICY_BANNER,
        false
      );

      if (showPrivacyPolicyRef.current !== currentShowPrivacyPolicy) {
        setShowPolicyAcceptance(currentShowPrivacyPolicy);
      }
    }
  }, [isLoggedIn]);

  const handleAccept = async () => {
    try {
      await UPDATE_POLICY(userId);
    } catch (error: unknown) {
      console.error('Error accepting policy or fetching user data: ', error);
    }
  };

  const handleCancel = () => {
    setSessionStorageValue(
      SESSION_STORAGE_KEYS.SHOW_PRIVACY_POLICY_BANNER,
      true
    );
    setShowPolicyAcceptance(true);
    setNotificationShowMore(true);
  };

  const handleShowMoreToggle = () => {
    setNotificationShowMore((state: boolean) => !state);
  };

  window.closeBanner = handleCancel;

  const shouldShowPrivacyPolicy = policyBlock && isValidPage;

  if (!shouldShowPrivacyPolicy) {
    return null;
  }

  return showPolicyAcceptance ? (
    <PrivacyPolicyNotification
      onAccept={handleAccept}
      showMore={notificationShowMore}
      onShowMoreToggle={handleShowMoreToggle}
      currentPolicyContentId={currentPolicyContentId} // change to policy_id_1 for test on de1.me
      currentPolicyTitleId={policyBannerTitle}
    />
  ) : (
    <PrivacyPolicyBanner
      onAccept={handleAccept}
      onClose={handleCancel}
      currentPolicyContentId={currentPolicyContentId} // change to policy_id_1 for test on de1.me
      policyBannerTitle={policyBannerTitle}
      isShowCustomChat={!isEmpty(customChat)}
    />
  );
};

export default PrivacyPolicyConfirm;
