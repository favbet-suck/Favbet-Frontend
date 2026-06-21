import { useCallback, useContext, useRef } from 'react';
import { noop } from 'lodash-es';
import { AText, Box, Overlay } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { useFixScroll } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { CheckboxLabel } from '../../../common/CheckboxLabel';

import styles from './index.module.css';

type SocialRegisterRulesConfirmNotificationProps = {
  onClose: () => void;
  notificationProps?: {
    onSubmit?: () => void;
  };
};

// FYI: checkbox logic copied from register form
export const SocialRegisterRulesConfirmNotification = ({
  onClose,
  notificationProps
}: SocialRegisterRulesConfirmNotificationProps) => {
  const rootRef = useRef(null);
  const { t } = useI18n();
  const { onSubmit = noop } = notificationProps || {};
  const [settings] = useContext(SiteSettingsContext) as [
    { otherSettings?: { isRegistrationCheckboxAutofill?: boolean } }
  ];
  const { otherSettings = {} } = settings || {};
  const { isRegistrationCheckboxAutofill = true } = otherSettings;

  const defaultValues = {
    confirmAge21: isRegistrationCheckboxAutofill,
    confirmRulesAgreements: isRegistrationCheckboxAutofill,
    receiveNotifications: isRegistrationCheckboxAutofill
  };

  const formMethods = useFormMethods({ defaultValues });
  const { trigger } = formMethods;

  useFixScroll('SocialRegisterRulesConfirmNotification', rootRef, true);

  const handleSubmit = useCallback(async () => {
    const isValidForm = await trigger(['confirmAge21']);

    if (isValidForm) {
      onSubmit();
      onClose();
    }
  }, [trigger, onSubmit, onClose]);

  const handleClose = () => {
    onClose();
  };

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmAge21',
      label: 'register.steps.welcome.age21',
      size: 'm',
      'data-role': 'register-checkbox-confirm-age',
      className: styles.checkedClassName,
      classNames: {
        checkboxClassName: styles.checkboxClassName,
        checkedClassName: styles.checkedClassName
      },
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ],
      LabelComponent: <CheckboxLabel />
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'web.login.socialmedia.noaccount.rulespopup.submit',
      'data-role': 'register-submit-button',
      size: 'xl',
      intent: 'primary',
      actionType: 'color1',
      fullWidth: true,
      classNames: { className: styles.submitButtonClass }
    }
  ];

  return (
    <Overlay
      classNames={{
        wrapperClass: styles.container
      }}
    >
      <Box
        ref={rootRef}
        className={styles.notificationContainer}
        direction="column"
        onClick={(e) => e.stopPropagation()}
      >
        <Box className={styles.closeIcon}>
          <Icon
            size="m"
            name="icons/general/action/close"
            color="txt_color_4"
            onClick={handleClose}
          />
        </Box>

        <Box direction="column" align="center">
          <Box bottom="ms">
            <Icon
              className={styles.attentionImg}
              name="icons/general/announcement"
              size="xl"
            />
          </Box>

          <AText size="l" breed="B" align="center" color="po_txt_color_1">
            {t('web.login.socialmedia.noaccount.rulespopup.text')}
          </AText>

          <Box top="m">
            <FormBuilder
              components={componentsList}
              onSubmit={handleSubmit}
              formMethods={formMethods}
            />
          </Box>
        </Box>
      </Box>
    </Overlay>
  );
};
