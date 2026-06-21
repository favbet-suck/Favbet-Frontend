import { ReactNode, useState } from 'react';
import { render } from '@testing-library/react';
import { useMultiSystemDetails } from '../../../../../../store';
import { ExpandedMultiSystem } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Button: () => <div data-testid="button" />
}));

jest.mock('@namespace/icons2', () => ({ Icon: () => null }));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isMobile: true
  }))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: jest.fn(() => [undefined, jest.fn()])
}));

jest.mock('../../../../../../constants', () => ({
  AMOUNT_MULTI_SYSTEM_FIELDS: []
}));

jest.mock('../../../../utils/parseMultiSystemDetails', () => ({
  __esModule: true,
  parseMultiSystemDetails: jest.fn((v) => v)
}));
jest.mock('../ExpandedMultiSystemCell', () => ({
  __esModule: true,
  ExpandedMultiSystemCell: jest.fn(({ header }: { header: string }) => (
    <div
      data-testid={header.replace('bets.betsDetails.info.multiSystem.', '')}
    />
  ))
}));

jest.mock('../../../../../../store', () => ({
  betsActions: {
    FETCH_BET_DETAILS: jest.fn()
  },
  useMultiSystemDetails: jest.fn()
}));

describe('libs/bets/src/components/BetDetails2/components/DetailsInfo/components/ExpandedMultiSystem', () => {
  it('should render "button" for "isExpandedMultiSystem" is true', () => {
    const { getByTestId } = render(
      <ExpandedMultiSystem
        isExpandedMultiSystem={true}
        cardId="123"
        cardCurrency="$"
      />
    );
    const result = getByTestId('button');

    expect(result).toBeInTheDocument();
  });

  it('should render "ExpandedMultiSystemCell"', () => {
    (useState as jest.Mock).mockImplementation(() => [true, jest.fn()]);
    (useMultiSystemDetails as jest.Mock).mockImplementation(() => [
      { randomKey: 'random-value' }
    ]);
    const { getByTestId } = render(
      <ExpandedMultiSystem
        isExpandedMultiSystem={true}
        cardId="123"
        cardCurrency="$"
      />
    );
    const { ExpandedMultiSystemCell } = jest.requireMock(
      '../ExpandedMultiSystemCell'
    );
    const result = getByTestId('randomKey');

    expect(result).toBeInTheDocument();
    expect(ExpandedMultiSystemCell).toHaveBeenCalled();
  });
});
