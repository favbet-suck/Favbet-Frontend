import { useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { VerificationField } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from '../../../index.module.css';

export const VerifiedEmail = ({
  hintProps,
  classNames,
  buttonProps,
  isDisplayVerificationButton = true
}: {
  buttonProps: object;
  classNames: {
    inputWrapClassName?: string;
    buttonClassName?: string;
  };
  hintProps: {
    iconClassName: string;
    iconNameStateVerified: string;
    iconColorStateVerified: string;
    textColor: string;
    hintClassName: string;
  };
  isDisplayVerificationButton?: boolean;
}) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { updateEmail } = useGeneralRoutes();

  const handleEditClick = useCallback(() => {
    push(updateEmail);
  }, [push, updateEmail]);

  const hint = (
    <Box>
      <div
        className={clsx(
          styles.verificationIconContainer,
          hintProps.iconClassName
        )}
      >
        <Icon
          name={hintProps.iconNameStateVerified}
          size="xs"
          color={hintProps.iconColorStateVerified}
        />
      </div>
      <AText size="s" color={hintProps.textColor}>
        {t('personalOffice.profile.data.emailVerified')}
      </AText>
    </Box>
  );

  return (
    <VerificationField
      name="email"
      label="personalOffice.profile.data.email"
      buttonText="web.personaloffice.profile.updateemail.editbutton"
      data-role="email-verification"
      hint={hint}
      isDisplayVerificationButton={isDisplayVerificationButton}
      onVerifyClick={handleEditClick}
      classNames={{
        wrapperClassName: clsx([
          classNames.inputWrapClassName,
          styles.inputWrap
        ]),
        buttonClassName: classNames.buttonClassName,
        hintClassName: hintProps.hintClassName
      }}
      buttonProps={buttonProps}
      disabled={true}
    />
  );
};
