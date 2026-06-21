import { useCallback, useEffect, useReducer } from 'react';
import clsx from 'clsx';
import { AlertNotification, Tabs } from '@alf/uikit';
import { SendCodeToEmail as RecoveryByEmailStep1 } from '@namespace/auth';
import { useGeneralRoutes } from '@namespace/cms';
import { FORM_VALIDATION_TYPES } from '@namespace/forms';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';
import { getToastMessage } from '../utils/getToastMessage';
import { Step1 as RecoveryByPhoneStep1 } from './RecoveryByPhone/Step1';
import { EMAIL_FORMAT_RE } from './constants';
import { ACTIONS, reducer } from './reducer';

import styles from './index.module.css';

const DEFAULT_TAB_INDEX = 1;
const EMAIL_STEPPER_NAME = 'emailSteps';
const PHONE_STEPPER_NAME = 'phoneSteps';
const tabIndexToStepperMap = [EMAIL_STEPPER_NAME, PHONE_STEPPER_NAME];
const EMAIL_NOT_FOUND_ERROR_CODE = 'accounting_error_67';

export const normalizeTabIndex = (index) => {
  const num = Number(index);

  return Number.isFinite(num) && num >= 0 && num < tabIndexToStepperMap.length
    ? num
    : DEFAULT_TAB_INDEX;
};

export const SendChangePasswordMultiWays = ({
  onTabChange,
  onStepError,
  onStepSuccess,
  ...props
}) => {
  const { push } = useHistory();
  const { forgotPassword } = useGeneralRoutes();
  const searchParams = useSearchParams();
  const { tab: tabIndex = '1', value } = searchParams;
  const { t } = useI18n();
  const initialTabIndex = normalizeTabIndex(tabIndex);

  const [state, dispatch] = useReducer(reducer, {
    initialTabIndex,
    prefillEmailValue: '',
    prefillPhoneValue: '',
    isShowNotification: false,
    notificationMessage: ''
  });

  useEffect(() => {
    const newInitialTabIndex = initialTabIndex;
    const newStepperId = tabIndexToStepperMap[newInitialTabIndex];

    onTabChange(newStepperId);
    const message = getToastMessage(newInitialTabIndex);
    if (value) {
      dispatch({
        type: ACTIONS.APPLY_TAB_AND_PREFILLS,
        payload: { index: newInitialTabIndex, prefillValue: value, message }
      });
    } else {
      dispatch({
        type: ACTIONS.CLEAR_PREFILL_VALUE,
        payload: { index: newInitialTabIndex }
      });
    }
  }, [onTabChange, tabIndex, value, initialTabIndex]);

  const onCloseNotification = useCallback(() => {
    dispatch({ type: ACTIONS.HIDE_NOTIFICATION });
  }, []);

  useEffect(() => {
    if (!state.isShowNotification) {
      return;
    }

    const timeoutId = setTimeout(() => {
      onCloseNotification();
    }, 5000);
    // eslint-disable-next-line consistent-return
    return () => clearTimeout(timeoutId);
  }, [state.isShowNotification, onCloseNotification]);

  const handleTabChange = useCallback(
    (index) => {
      push(`${forgotPassword}?tab=${index}`);
    },
    [forgotPassword, push]
  );

  const handleEmailStepError = useCallback(
    (data = {}) => {
      if (String(data.errorCode) === EMAIL_NOT_FOUND_ERROR_CODE) {
        const email = getLocalStorageValue(
          LOCAL_STORAGE_KEYS.EMAIL_FROM_PASSWORD_RECOVERY,
          ''
        );

        return onStepSuccess?.({ email });
      }

      return onStepError?.(data);
    },
    [onStepError, onStepSuccess]
  );

  const tabs = [
    {
      key: 'email-tab',
      label: t('personalOffice.profile.data.email'),
      component: (
        <RecoveryByEmailStep1
          initialValue={state.prefillValue}
          redirectToRegister={true}
          isClearErrorsOnChange={true}
          validationTypes={[
            {
              type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
              parameters: [EMAIL_FORMAT_RE, 'register.error.emailvalidation']
            }
          ]}
          onStepSuccess={onStepSuccess}
          onStepError={handleEmailStepError}
          {...props}
        />
      ),
      onActive: handleTabChange
    },
    {
      key: 'phone-tab',
      label: t('web.forgotpassword.phone.title'),
      component: (
        <RecoveryByPhoneStep1
          initialValue={state.prefillValue}
          onStepError={onStepError}
          onStepSuccess={onStepSuccess}
          {...props}
        />
      ),
      onActive: handleTabChange
    }
  ];

  return (
    <>
      {state.isShowNotification && (
        <AlertNotification
          type="error"
          classNames={{
            messageClassName: clsx([styles.floatingRight]),
            textClassName: styles.content,
            typeIcon: styles.icon
          }}
          iconSize="s"
          crossIconSize="xs"
          closeIconColor="btn_close_light_color"
          message={t(state.notificationMessage)}
          onClose={onCloseNotification}
        />
      )}
      <Tabs
        classNames={{
          tabsClassName: styles.wrapper,
          tabClassName: styles.tab,
          componentClassName: styles.tabContent,
          tabActiveClassName: styles.activeTab
        }}
        list={tabs}
        initialTabIndex={state.initialTabIndex}
        activeTabIndex={state.initialTabIndex}
      />
    </>
  );
};
