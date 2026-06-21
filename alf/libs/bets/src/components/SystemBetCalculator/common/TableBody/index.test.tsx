import { render } from '@testing-library/react';
import { TableBody } from './TableBody';

jest.mock('@alf/uikit', () => ({
  AText: () => <div />,
  Box: () => <div />
}));

describe('bets/components/SystemBetCalculator/TableBody', () => {
  it('should render TableBody', () => {
    const systemMatrix = [
      {
        row: [{ coef: 1, winning: true, key: 'random-key', index: 0 }],
        winAmount: 1,
        coefficient: 1
      }
    ];

    const { container } = render(
      <TableBody systemMatrix={systemMatrix} stake={1} />
    );

    expect(container).toMatchSnapshot();
  });
});
