import { fireEvent, render } from '@testing-library/react';
import { WithdrawalLimitToastMessage } from './index';

describe('WithdrawalLimitToastMessage', () => {
  const onClick = jest.fn();

  it('should render correct layout if isPassportInVerification is true', () => {
    const { container } = render(
      <WithdrawalLimitToastMessage
        isPassportInVerification={true}
        onClick={onClick}
      />
    );

    expect(container).toMatchSnapshot();
  });

  it('should render correct layout if isPassportInVerification is false', () => {
    const { container } = render(
      <WithdrawalLimitToastMessage
        isPassportInVerification={false}
        onClick={onClick}
      />
    );

    expect(container).toMatchSnapshot();
  });

  it('should call onClick function once user click on the button', () => {
    const { getByText } = render(
      <WithdrawalLimitToastMessage
        isPassportInVerification={false}
        onClick={onClick}
      />
    );

    const button = getByText(
      'web.balance.withdrawal.notification.notverified.button'
    );

    fireEvent.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
