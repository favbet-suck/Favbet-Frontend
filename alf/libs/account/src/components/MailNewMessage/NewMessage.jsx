import { useCallback } from 'react';
import { Box } from '@alf/uikit';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { useGetThemeConfig } from '@namespace/themes';
import PersonalOfficeWrapper from '../../common/PersonalOfficeWrapper';
import { useCreateMessage } from '../../hooks';

import styles from './index.module.css';

const MailNewMessage = () => {
  const { goBack } = useHistory();
  const { t } = useI18n();
  const createMessage = useCreateMessage();
  const { successNotification, errorNotification } = useNotifications();
  const { styles: messageStyles = {} } = useGetThemeConfig('MailNewMessage');
  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'subject',
      'data-role': 'new-message-subject',
      label: 'messages.sendMessage.subject',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
          parameters: [150]
        }
      ],
      classNames: {
        wrapperClassName: styles.formField
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.TEXTAREA,
      name: 'message',
      'data-role': 'new-message-text',
      label: 'messages.sendMessage.text',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.formField,
        className: styles.textarea
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'messages.sendMessage.sendButton',
      'data-role': 'new-message-button-submit',
      classNames: {
        className: styles.submitButton
      }
    }
  ];

  const submitMessage = useCallback(
    async ({ subject, message }) => {
      try {
        await createMessage(message, subject);
        successNotification(t('account.mail.messageSentNotification'));
        goBack();
      } catch {
        errorNotification(t('account.mail.messageSentErrorNotification'));
      }
    },
    [createMessage, goBack]
  );

  return (
    <Box
      component={PersonalOfficeWrapper}
      justify="between"
      align="start"
      direction="column"
    >
      <div style={messageStyles} className={styles.form}>
        <FormBuilder
          components={componentsList}
          onSubmit={submitMessage}
          formConfig={{
            defaultValues: {
              subject: '',
              message: ''
            }
          }}
        />
      </div>
    </Box>
  );
};

export default MailNewMessage;
