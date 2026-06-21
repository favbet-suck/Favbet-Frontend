import { render } from '@testing-library/react';
import { BonusProgressDetails } from './index';

import styles from './index.module.css';

jest.mock('@namespace/common', () => ({
  Amount: () => <div data-testid="amount-component" />
}));

describe('libs/bonuses/common/BonusProgressDetails', () => {
  test('Renders without errors if `detailsList` is not passed', () => {
    const { getByTestId } = render(<BonusProgressDetails />);

    expect(getByTestId('bonus-progress-list')).toBeEmptyDOMElement();
  });

  test('show Amount if isBonusAmount=true', () => {
    const { getByTestId } = render(
      <BonusProgressDetails
        detailsList={[
          {
            name: 'Bonus Name',
            value: '500',
            isBonusAmount: true
          }
        ]}
      />
    );

    expect(getByTestId('amount-component')).toBeInTheDocument();
  });

  test('show AText value if isBonusAmount=false', () => {
    const { getByText } = render(
      <BonusProgressDetails
        detailsList={[
          {
            name: 'Bonus Name',
            value: '199991',
            isBonusAmount: false
          }
        ]}
      />
    );

    expect(getByText('199991')).toBeInTheDocument();
  });

  test('Applies the `noOpacity` and `notDisabled` classes if the corresponding flags are passed', () => {
    const { getByTestId } = render(
      <BonusProgressDetails
        detailsList={[
          {
            name: 'Bonus Name',
            value: '100%',
            isAlwaysWithoutOpacity: true,
            isNotDisabled: true
          }
        ]}
      />
    );

    const listItem = getByTestId('bonus-progress-list').querySelector('li');

    expect(listItem).toHaveClass(styles.noOpacity);
    expect(listItem).toHaveClass(styles.notDisabled);
  });
});
