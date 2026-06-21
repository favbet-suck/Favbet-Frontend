import { render } from '@testing-library/react';
import { LocalizedLink } from '@namespace/i18n';
import { InfoScreen } from '../InfoScreen';
import { FirstDepositInfoMessage } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    deposit: '/deposit'
  })
}));

jest.mock('../InfoScreen', () => ({
  InfoScreen: jest.fn()
}));

describe('FirstDepositInfoMessage', () => {
  it('should render InfoScreen with correct props when activePaymentName is not provided', () => {
    render(<FirstDepositInfoMessage />);

    expect(InfoScreen).toHaveBeenCalledWith(
      {
        title:
          'personalOffice.balance.sw.forms.withdraw.default.emptyCardsText',
        image: 'wallet',
        actionTitle:
          'personalOffice.balance.sw.forms.withdraw.default.emptyCards.action.title',
        actionProps: {
          component: LocalizedLink,
          to: '/deposit'
        }
      },
      undefined
    );
  });

  it('should render InfoScreen with correct props when activePaymentName is provided', () => {
    render(<FirstDepositInfoMessage activePaymentName="test" />);

    expect(InfoScreen).toHaveBeenCalledWith(
      {
        title: 'personalOffice.balance.sw.forms.withdraw.test.emptyCardsText',
        image: 'wallet',
        actionTitle:
          'personalOffice.balance.sw.forms.withdraw.test.emptyCards.action.title',
        actionProps: {
          component: LocalizedLink,
          to: '/deposit'
        }
      },
      undefined
    );
  });
});
