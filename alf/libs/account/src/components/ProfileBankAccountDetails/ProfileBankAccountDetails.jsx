import { useCallback, useMemo, useState } from 'react';
import { Box, Button, InfoMessage } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n, useLocation } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { PersonalOfficeWrapper } from '../../common';
import { useBankAccounts } from '../../hooks';

import styles from './index.module.css';

const ProfileBankAccountDetails = () => {
  const { errorNotification, successNotification } = useNotifications();
  const { bankAccounts: bankAccountsLink } = useGeneralRoutes();
  const { push } = useHistory();
  const { t } = useI18n();
  const { pathname = [] } = useLocation();
  const accountId = useMemo(() => pathname.match(/\d/g)?.join(''), [pathname]);
  const { onDelete, onUpdate, onCreate, currentAccount } =
    useBankAccounts(accountId);
  const [isShowConfirm, setIsShowConfirm] = useState(false);
  const toggle = () => setIsShowConfirm((prev) => !prev);

  const defaultValues = {
    accountName: currentAccount?.accountName || '',
    bankName: currentAccount?.bankName || '',
    bankAccount: currentAccount?.bankAccount || '',
    unpBank: currentAccount?.unpBank || '',
    personalUserBankAccount: currentAccount?.personalUserBankAccount || '',
    bik: currentAccount?.bik || ''
  };

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'accountName',
      label: 'personalOffice.bankAccounts.form.accountName',
      classNames: {
        wrapperClassName: styles.fieldWrap,
        inputClassName: styles.inputField
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.MIN_LENGTH_VALIDATOR,
          parameters: [5, 'validators.minValidator', [5]]
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'bankName',
      label: 'personalOffice.bankAccounts.form.bankName',
      classNames: {
        wrapperClassName: styles.fieldWrap,
        inputClassName: styles.inputField
      },
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'bankAccount',
      label: 'personalOffice.bankAccounts.form.bankAccount',
      classNames: {
        wrapperClassName: styles.fieldWrap,
        inputClassName: styles.inputField
      },
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'unpBank',
      label: 'personalOffice.bankAccounts.form.unp',
      classNames: {
        wrapperClassName: styles.fieldWrap,
        inputClassName: styles.inputField
      },
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
          parameters: [/^[\d]{9,}$/, 'bank.details.validators.unp']
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'personalUserBankAccount',
      label: 'personalOffice.bankAccounts.form.personalUserBankAccount',
      classNames: {
        wrapperClassName: styles.fieldWrap,
        inputClassName: styles.inputField
      },
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
          parameters: [
            /^(?=.*[A-Z])(?=.*\d)[A-Z\d]{28}$/,
            'bank.details.validators.iban'
          ]
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'bik',
      label: 'personalOffice.bankAccounts.form.bik',
      classNames: {
        wrapperClassName: styles.fieldWrap,
        inputClassName: styles.inputField
      },
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
          parameters: [
            /^(?=.*[A-Z])(?=.*\d)[A-Z\d]{8,11}$/,
            'bank.details.validators.bik'
          ]
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.bankAccounts.form.save',
      classNames: {
        className: styles.saveBtn
      }
    }
  ];

  const submitDelete = async () => {
    try {
      await onDelete();
      successNotification(t('personalOffice.bankAccounts.successDelete'));
      push(bankAccountsLink);
    } catch {
      errorNotification(t('personalOffice.bankAccounts.errorDelete'));
    }
  };

  const submitUpdate = async (data) => {
    try {
      await onUpdate(data);
      successNotification(t('personalOffice.bankAccounts.successUpdate'));
      push(bankAccountsLink);
    } catch {
      errorNotification(t('personalOffice.bankAccounts.errorUpdate'));
    }
  };

  const submitCreate = async (data) => {
    try {
      await onCreate(data);
      successNotification(t('personalOffice.bankAccounts.successCreate'));
      push(bankAccountsLink);
    } catch (e) {
      errorNotification(t(`accountingMessages.${e.message}`));
    }
  };

  const submit = useCallback(
    async (data) => {
      if (accountId) {
        await submitUpdate(data);
      } else {
        submitCreate(data);
      }
    },
    [accountId, submitUpdate, submitCreate]
  );

  return (
    <Box component={PersonalOfficeWrapper} direction="column">
      <Box className={styles.formWrapperInner} direction="column">
        <InfoMessage icon="info">
          <p>{t('personalOffice.bankAccounts.create.text_0')}</p>
          <ul className={styles.list}>
            <li>{`${t('personalOffice.bankAccounts.create.listItem_0')}`}</li>
            <li>{`${t('personalOffice.bankAccounts.create.listItem_1')}`}</li>
            <li>{`${t('personalOffice.bankAccounts.create.listItem_2')}`}</li>
          </ul>
        </InfoMessage>
        <>
          {(!accountId || (accountId && currentAccount)) && (
            <FormBuilder
              wrapperClassName={styles.form}
              components={componentsList}
              onSubmit={submit}
              formConfig={{ defaultValues }}
            />
          )}
          {accountId &&
            (isShowConfirm ? (
              <Box direction="row" className={styles.confirm}>
                <Button
                  className={styles.confirmDeleteBtn}
                  onClick={submitDelete}
                  intent="primary"
                  actionType="color1"
                  size="m"
                >
                  {t('personalOffice.bankAccounts.form.confirmDeleteQuestion')}
                </Button>
                <Button
                  className={styles.confirmBtn}
                  intent="tertiary"
                  actionType="color1"
                  size="m"
                  onClick={toggle}
                >
                  {t('personalOffice.bankAccounts.form.cancel')}
                </Button>
              </Box>
            ) : (
              <Box top="m" direction="row" className={styles.confirm}>
                <Button
                  intent="primary"
                  actionType="color1"
                  size="m"
                  className={styles.confirmBtn}
                  onClick={toggle}
                >
                  {t('personalOffice.bankAccounts.form.delete')}
                </Button>
              </Box>
            ))}
        </>
      </Box>
    </Box>
  );
};

export default ProfileBankAccountDetails;
