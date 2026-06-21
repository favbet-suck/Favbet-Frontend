import { useEffect, useLayoutEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { removeSlashFromTheEnd } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import {
  useIsModalOpenedFromSearchParams,
  useUrlParamManager,
  useURLParams
} from '@namespace/router';
import { REGISTRATION_LOG_TYPES } from '../../../../constants/registrationLogTypes';
import { ModalLayout } from '../../common/ModalLayout';
import { PreventLeaveModal } from './components/PreventLeaveModal';
import Single from './components/Single';

import styles from './index.module.css';

const DEFAULT_SELECTED_ID = -1;

export const RegisterModal = () => {
  const { t } = useI18n();
  const { automatically, 'promo-code': currentPromo } = useURLParams();
  const { setParam } = useUrlParamManager();
  const { pathname } = useLocation();
  const { isEnableWelcomePack = true, registerPromocodesByPage } =
    useOtherSettings();
  const [isLeaveModal, setLeaveModal] = useState(false);
  const [activeBonusId, setActiveBonusId] = useState<number | null>(
    isEnableWelcomePack ? DEFAULT_SELECTED_ID : null
  );
  const normalizedPath = removeSlashFromTheEnd(pathname);
  const promoCode = registerPromocodesByPage?.[normalizedPath];
  const { paramType } = useIsModalOpenedFromSearchParams();

  const handleClosePreventModal = () => {
    setLeaveModal(false);
  };

  const handleOpenPreventModal = () => {
    setLeaveModal(true);
  };

  const isAuto = automatically === 'true';

  useLayoutEffect(() => {
    if (promoCode && currentPromo !== promoCode) {
      setParam('promo-code', promoCode, paramType);
    }
  }, [promoCode, currentPromo, setParam, paramType]);

  useEffect(() => {
    logAction(LOG_ACTIONS.REGISTRATION_LOG, {
      type: isAuto
        ? REGISTRATION_LOG_TYPES.OPENED_AUTOMATICALLY
        : REGISTRATION_LOG_TYPES.OPENED_MANUALLY
    });
  }, [isAuto]);

  return (
    <>
      {isLeaveModal ? (
        <PreventLeaveModal closePreventModal={handleClosePreventModal} />
      ) : (
        <ModalLayout
          customCloseModal={handleOpenPreventModal}
          header={t('register.title')}
          modalType="sign-up"
          // isEnableWelcomePack={isEnableWelcomePack}
          isEnableWelcomePack={true}
        >
          <Single
            key={currentPromo || 'promo:none'}
            showSections={{
              showForgotPasswordSection: true,
              showRegisterSection: true
            }}
            classNames={{
              formClassName: styles.form
            }}
            setActiveBonusId={setActiveBonusId}
            activeBonusId={activeBonusId}
          />
        </ModalLayout>
      )}
    </>
  );
};
