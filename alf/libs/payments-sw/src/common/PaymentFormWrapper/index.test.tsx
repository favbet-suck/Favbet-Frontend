import { render } from '@testing-library/react';
import { PaymentFormWrapper } from './index';

jest.mock('@alf/uikit', () => ({
  Box: (props: unknown) => global.mockComponent('Box')(props),
  Overlay: () => <div data-testid="loader" />
}));

jest.mock('@namespace/common', () => ({
  CommonLoader: (props: unknown) => global.mockComponent('CommonLoader')(props)
}));

jest.mock('../ServiceProperties/connector', () => ({
  ServiceProperties: (props: unknown) =>
    global.mockComponent('ServiceProperties')(props)
}));

jest.mock('../InfoMessage', () => ({
  InfoMessage: (props: unknown) => global.mockComponent('InfoMessage')(props)
}));

jest.mock('../FirstDepositInfoMessage', () => ({
  FirstDepositInfoMessage: (props: unknown) =>
    global.mockComponent('FirstDepositInfoMessage')(props)
}));

jest.mock('@namespace/themes', () => ({
  useThemeComponents: jest.fn().mockReturnValue({})
}));

jest.mock('../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue({
    userTokens: [],
    activePaymentType: 'withdraw'
  }),
  STORE_PROPS: {}
}));

jest.mock('../CreateMicrotransactionInfoMessage', () => ({
  CreateMicrotransactionInfoMessage: () => (
    <div data-testid="CreateMicrotransactionInfoMessage" />
  )
}));

describe('payments-sw/src/common/PaymentFormWrapper', () => {
  it('should render without props', () => {
    const { container } = render(<PaymentFormWrapper />);
    expect(container).toMatchSnapshot();
  });

  it('should render with props', () => {
    const { container } = render(
      <PaymentFormWrapper isUserCardsLoaded={true} />
    );
    expect(container).toMatchSnapshot();
  });

  it('if isLoading === true, should render common loader ', () => {
    const { getByTestId } = render(<PaymentFormWrapper isLoading={true} />);

    const loader = getByTestId('loader');

    expect(loader).toBeInTheDocument();
  });

  it('if isLoading === false, should not render common loader ', () => {
    const { queryByTestId } = render(<PaymentFormWrapper isLoading={false} />);

    const loader = queryByTestId('loader');

    expect(loader).not.toBeInTheDocument();
  });

  it('should render CreateMicrotransactionInfoMessage component if isMicrotransactionsEnabled is true and card list is empty', () => {
    const fetchCards = jest.fn();

    const { getByTestId } = render(
      <PaymentFormWrapper
        isLoading={false}
        isUserCardsLoaded={true}
        isMicrotransactionsEnabled={true}
        cardList={[]}
        fetchCards={fetchCards}
      />
    );

    const createMicrotransactionInfoMessage = getByTestId(
      'CreateMicrotransactionInfoMessage'
    );

    expect(createMicrotransactionInfoMessage).toBeInTheDocument();
  });
});
