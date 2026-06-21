import { useCallback, useContext, useRef } from 'react';
import clsx from 'clsx';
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
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';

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
    const isValidForm = await trigger([
      'confirmAge21',
      'confirmRulesAgreements',
      'receiveNotifications'
    ]);

    if (isValidForm) {
      onSubmit();
      onClose();
    }
  }, [trigger, onSubmit, onClose]);

  const handleClose = () => {
    onClose();
  };

  const CheckboxLabel = () => {
    return (
      <AText component="span" size="m">
        {t('register.steps.welcome.confirmRulesAgreements')}
        <AText
          data-role="register-via-social-link-agreement"
          breed="B"
          color="accent_color_6"
          component={LocalizedLink}
          to="/offer_agreement"
          className={clsx([styles.link, styles.linkUnderline])}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_1')}
        </AText>
        <AText
          data-role="register-via-social-link-conditions"
          breed="B"
          color="accent_color_6"
          component={LocalizedLink}
          to="/rules"
          className={clsx([styles.link, styles.linkUnderline])}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_2')}
        </AText>
        <AText
          data-role="register-via-social-link-policy"
          breed="B"
          color="accent_color_6"
          component={LocalizedLink}
          to="/privacy_policy"
          className={clsx([styles.link, styles.linkUnderline])}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_3')}
        </AText>
        {t('register.steps.welcome.confirmRulesAgreement_4')}
      </AText>
    );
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
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'receiveNotifications',
      label: 'register.steps.welcome.commercialMailing',
      size: 'm',
      'data-role': 'register-checkbox-confirm-mailing',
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
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmRulesAgreements',
      LabelComponent: <CheckboxLabel />,
      size: 'm',
      'data-role': 'register-checkbox-privacy',
      className: styles.checkedClassName,
      classNames: {
        checkboxInputClassName: styles.checkboxInput,
        checkboxClassName: styles.checkboxClassName,
        checkedClassName: styles.checkedClassName
      },
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'web.login.socialmedia.noaccount.rulespopup.submit',
      'data-role': 'register-submit-button',
      size: 'l',
      intent: 'primary',
      actionType: 'color4',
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
            size="l"
            name="icons/general/action/close"
            color="txt_color_4"
            onClick={handleClose}
          />
        </Box>

        <Box direction="column" align="center">
          <Image className={styles.attentionImg} name="general/attention2" />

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
