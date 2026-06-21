import { useContext, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { identity, isEmpty, isNil, omitBy } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { PageContext } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useUrlParamManager } from '@namespace/router';
import GuestContent from '../../../../common/GuestContent';
import { passwordRecoveryComponentsMap } from '../../constants';

import styles from './index.module.css';

const PasswordRecovery = ({
  id,
  componentsMap = {},
  customWrapperClassName = '',
  isHeader = true,
  rulesList,
  classNames = {},
  stepperID = 'steps',
  isShowHeaderBeforeStepLine,
  stepsMapper = identity,
  onClose,
  isPageInPopup = false,
  customConfig = {},
  setActiveStep
}) => {
  const { t } = useI18n();
  const { page } = useContext(PageContext);
  const { components = {} } = page || {};
  const { config = customConfig } = components[id] || {};
  const steps = config[stepperID];

  const { getParam, deleteParam } = useUrlParamManager();
  const [token, setToken] = useState(null);

  useEffect(() => {
    const routeToken = getParam('token');

    if (routeToken) {
      setToken(routeToken);
      deleteParam('token');
    }
  }, []);

  const mergedComponentsMap = useMemo(
    () => ({
      ...passwordRecoveryComponentsMap,
      ...componentsMap
    }),
    []
  );

  const defaultFormData = omitBy(
    {
      token,
      rulesList
    },
    isNil
  );

  return (
    <GuestContent
      header={isHeader ? '' : t('passwordRecovery.header')}
      data-role="password-recovery-page"
      config={{
        ...config,
        steps: stepsMapper(steps)
      }}
      isShowHeaderBeforeStepLine={isShowHeaderBeforeStepLine}
      successMessage={t('passwordRecovery.success')}
      defaultActiveStep={Boolean(token) && steps.length}
      defaultFormData={!isEmpty(defaultFormData) && defaultFormData}
      classNames={{
        wrapperClassName: clsx(styles.wrapper, customWrapperClassName),
        cancelButtonClassNames: styles.cancelBtn,
        ...classNames
      }}
      componentsMap={mergedComponentsMap}
      onClose={onClose}
      onChangeStep={(stepNum, success) => {
        const stepType = steps[stepNum - 1].type;
        setActiveStep?.(success ? 'success' : stepType);
        logAction(LOG_ACTIONS.PASS_RECOVERY, {
          StepN: stepType
        });
      }}
      isPageInPopup={isPageInPopup}
    />
  );
};

export default PasswordRecovery;
