import { render } from '@testing-library/react';
import DocRequestedMsg from './index';

let mockT: jest.Mock;

jest.mock('@namespace/i18n', () => {
  mockT = jest.fn();
  return {
    useI18n: jest.fn().mockReturnValue({
      t: mockT
    })
  };
});

describe('DocRequestedMsg', () => {
  it('should call t function with correct arguments', () => {
    const email = 'test@example.com';

    render(<DocRequestedMsg email={email} />);

    expect(mockT).toHaveBeenCalledWith(
      'personalOffice.balance.sw.forms.selectCardNumber.additionalVerificationNeeded.warning',
      [`<a href="mailto:test@example.com">test@example.com</a>`]
    );
  });
});
