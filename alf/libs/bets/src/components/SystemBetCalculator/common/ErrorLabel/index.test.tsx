import { render } from '@testing-library/react';
import { ErrorLabel } from './ErrorLabel';

jest.mock('@alf/uikit', () => ({
  AText: () => <div />,
  Box: () => <div />
}));

jest.mock('@namespace/icons2', () => ({
  Icon: () => <div />
}));

describe('bets/components/SystemBetCalculator/ErrorLabel', () => {
  it('should render ErrorLabel', () => {
    const { container } = render(<ErrorLabel labelText="randomLabel" />);

    expect(container).toMatchSnapshot();
  });
});
