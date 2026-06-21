import { render } from '@testing-library/react';
import { FORM_VALIDATION_TYPES } from '@namespace/forms';
import { SendChangePasswordLink } from '.';

jest.mock('@namespace/auth', () => {
  const spy = jest.fn();

  return {
    __esModule: true,
    spy,
    SendCodeToEmail: (props: object) => {
      spy(props);
      return null;
    }
  };
});

describe('SendChangePasswordLink', () => {
  it('passes correct props to SendCodeToEmail', () => {
    const EMAIL_FORMAT_RE = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+$/;
    const authMock: { spy: () => void } = jest.requireMock('@namespace/auth');

    render(
      <SendChangePasswordLink source="profile" redirectToRegister={false} />
    );

    const expected = expect.objectContaining({
      isClearErrorsOnChange: true,
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
          parameters: [EMAIL_FORMAT_RE, 'register.error.emailvalidation']
        }
      ]
    });

    expect(authMock.spy).toHaveBeenNthCalledWith(1, expected);
  });
});
