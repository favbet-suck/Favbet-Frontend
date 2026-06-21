import { render } from '@testing-library/react';
import { MockedComponentProps } from '../../types/mockedComponentProps';
import Moneybox from './Moneybox';

jest.mock('../../hooks/useMoneyboxBalance', () => ({
  useMoneyboxBalance: jest.fn(() => ({}))
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(() => ({
    payments: {
      moneybox: {
        enabled: true
      }
    }
  }))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{}])
}));

jest.mock('@namespace/analytics', () => ({
  useLogAmplitude: jest.fn().mockReturnValue(jest.fn()),
  LOG_ACTIONS: {}
}));

jest.mock(
  '../Withdraw/PreWagerConfirmModal/hooks/usePrewagerConfirmModal',
  () => ({
    usePrewagerConfirmModal: jest.fn(() => ({}))
  })
);

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: (props: MockedComponentProps) =>
    global.mockComponent('PersonalOfficeWrapper')(props)
}));

describe('payments-sw/src/components/Moneybox', () => {
  it.skip('should renders Moneybox', () => {
    const { container } = render(<Moneybox />);
    expect(container).toMatchSnapshot();
  });
});
