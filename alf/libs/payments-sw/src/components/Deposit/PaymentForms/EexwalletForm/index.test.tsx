import React, { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { PAYMENT_TYPES } from '../../../../constants';
import { useGetPaymentService } from '../../../../store';
import { EexwalletForm } from './index';

const redirectLink = 'https://example.com/redirect/';
const psLink = 'https://t.me/eexwallet_bot';

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: ({ children, ...props }: { children: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@alf/uikit', () => {
  const ReactLocal = jest.requireActual('react');
  return {
    Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
    AText: ({
      children,
      component,
      ...props
    }: {
      children: ReactNode;
      component?: React.ElementType;
    } & Record<string, unknown>) => {
      const Component = component ?? 'div';
      return ReactLocal.createElement(Component, props, children);
    }
  };
});

jest.mock('clsx', () => ({
  __esModule: true,
  default: (...args: Array<string | false | null | undefined>) =>
    args.filter(Boolean).join(' ')
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: (key: string) => key
  })
}));

jest.mock('../../../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn()
}));

const useGetPaymentServiceMock = jest.mocked(useGetPaymentService);

describe('@payments-sw/src/components/Deposit/PaymentForms/Eexwallet', () => {
  const userId = 111;
  const defaultProps = {
    isCreatingTransaction: false,
    shouldShowAmountCurrency: true,
    onDeposit: jest.fn()
  };

  beforeEach(() => {
    useUserStore.setState({ id: userId });

    useGetPaymentServiceMock.mockReturnValue({
      options: {
        redirect_link: redirectLink,
        ps_link: psLink,
        affLinkList: []
      }
    } as unknown as ReturnType<typeof useGetPaymentService>);
  });

  it('EexwalletForm renders', () => {
    const { container } = render(<EexwalletForm {...defaultProps} />);
    expect(container).toMatchSnapshot();
  });

  it('should call useGetPaymentService with DEPOSIT payment type', () => {
    render(<EexwalletForm {...defaultProps} />);
    expect(useGetPaymentServiceMock).toHaveBeenCalledWith(
      PAYMENT_TYPES.DEPOSIT
    );
  });

  it('should add userId as a param to redirect link', () => {
    const expectedRedirectLink = `${redirectLink}${userId}`;
    const { container } = render(<EexwalletForm {...defaultProps} />);
    const linkElement = container.querySelector(
      `a[href="${expectedRedirectLink}"]`
    );
    expect(linkElement).toBeTruthy();
    expect(linkElement?.getAttribute('href')).toEqual(expectedRedirectLink);
  });

  it('should render Telegram bot link with ps_link', () => {
    const { container } = render(<EexwalletForm {...defaultProps} />);
    const botLinkElement = container.querySelector(`a[href="${psLink}"]`);
    expect(botLinkElement).toBeTruthy();
    expect(botLinkElement?.textContent ?? '').toContain(
      'Telegram Bot Eexwallet'
    );
  });
});
