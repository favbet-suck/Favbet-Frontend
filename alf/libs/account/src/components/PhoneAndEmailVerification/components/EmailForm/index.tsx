import { useAccountStatuses } from '@namespace/user/src/store';
import { EmptyEmail } from './components/EmptyEmail';
import { NotVerifiedEmail } from './components/NotVerifiedEmail';
import { VerifiedEmail } from './components/VerifiedEmail';

const STATUSES = {
  EMPTY: 'EMPTY',
  NOT_VERIFIED: 'NOT_VERIFIED',
  VERIFIED: 'VERIFIED'
};

type EmailForm = {
  rules?: object;
  classNames?: { inputWrapClassName?: string; buttonClassName?: string };
  buttonProps: object;
  hintProps: {
    iconNameStateVerified?: string;
    iconNameStateNotVerified?: string;
    iconColorStateNotVerified?: string;
    iconColorStateVerified?: string;
    iconClassName?: string;
    textColor?: string;
    hintClassName?: string;
  };
  email: string;
  isEmailSaved: boolean;
  isDisplayVerificationButton?: boolean;
};

export const EmailForm = ({
  classNames = {},
  buttonProps,
  hintProps,
  email,
  isEmailSaved = true,
  rules = {},
  isDisplayVerificationButton = true
}: EmailForm) => {
  const accountStatuses = useAccountStatuses();

  const { inputWrapClassName, buttonClassName } = classNames;
  const { isEmailVerified } = accountStatuses;

  const {
    iconNameStateVerified = 'icons/general/state/success',
    iconNameStateNotVerified = 'icons/general/state/warning',
    iconColorStateNotVerified = 'state_warning',
    iconColorStateVerified = 'state_success',
    iconClassName = '',
    textColor = 'po_txt_color_3',
    hintClassName = ''
  } = hintProps;

  let emailStatus;

  if (isEmailSaved) {
    emailStatus = isEmailVerified ? STATUSES.VERIFIED : STATUSES.NOT_VERIFIED;
  } else {
    emailStatus = STATUSES.EMPTY;
  }

  switch (emailStatus) {
    case STATUSES.EMPTY: {
      return (
        <EmptyEmail
          rules={rules}
          inputWrapClassName={inputWrapClassName}
          buttonClassName={buttonClassName}
        />
      );
    }

    case STATUSES.NOT_VERIFIED: {
      return (
        <NotVerifiedEmail
          rules={rules}
          email={email}
          buttonProps={buttonProps}
          hintProps={{
            iconClassName,
            iconNameStateNotVerified,
            iconColorStateNotVerified,
            textColor,
            hintClassName
          }}
          classNames={{
            inputWrapClassName,
            buttonClassName
          }}
        />
      );
    }

    default: {
      return (
        <VerifiedEmail
          isDisplayVerificationButton={isDisplayVerificationButton}
          buttonProps={buttonProps}
          classNames={{
            inputWrapClassName,
            buttonClassName
          }}
          hintProps={{
            iconClassName,
            iconNameStateVerified,
            iconColorStateVerified,
            textColor,
            hintClassName
          }}
        />
      );
    }
  }
};
