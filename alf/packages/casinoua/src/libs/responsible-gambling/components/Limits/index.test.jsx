import { useState } from 'react';
import { render } from '@testing-library/react';
import Limit from './Limit';

jest.mock('./components/ConfirmationDialog', () => () => (
  <div data-testid="saving-confirmation" />
));
jest.mock('./components/TurnOffConfirmDialog', () => () => (
  <div data-testid="turn-off-confirmation" />
));
jest.mock('./components/MainPage', () => () => <div data-testid="main-page" />);

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: ({ children }) => children
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{ user: {} }]),
  useState: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useComponentConfig: jest.fn().mockReturnValue({ config: { type: '' } })
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props) => global.mockComponent('Icon')(props)
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    f: {
      getFormats: jest.fn().mockReturnValue({
        CASINO_ROUNDS_DATE_FORMAT: ''
      }),
      getDateTime: jest.fn((value) => ({
        toFormat: () => value
      }))
    }
  })
}));

jest.mock('../../hooks/useLimits', () => () => [[], jest.fn(), {}]);

describe('libs/responsible-gambling/Limits', () => {
  it('should render "MainPage"', async () => {
    useState.mockImplementation(() => [false, jest.fn()]);

    const { getByTestId } = render(<Limit />);
    const result = getByTestId('main-page');

    await result;
  });

  it('should render "TurnOffConfirmationDialog"', async () => {
    useState.mockImplementation(() => [true, jest.fn()]);

    const { getByTestId } = render(<Limit />);
    const result = getByTestId('turn-off-confirmation');

    await result;
  });

  it('should render "ConfirmationDialog"', async () => {
    useState.mockImplementation(() => [true, jest.fn()]);

    const { getByTestId } = render(<Limit />);
    const result = getByTestId('saving-confirmation');

    await result;
  });
});
