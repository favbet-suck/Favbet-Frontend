import { render } from '@testing-library/react';
import LockedText from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

describe('account/PhoneAndEmailVerification/LockedText', () => {
  it('should render without props', () => {
    const TIME = 7542e3;
    const { container } = render(<LockedText time={TIME} />);

    expect(container).toMatchSnapshot();
  });

  it('should render with correct time format"', () => {
    const TIME = 7542e3;
    const { container, getByText } = render(<LockedText time={TIME} />);
    const expected = getByText('02:05:42');

    expect(expected).toBeTruthy();
    expect(container).toMatchSnapshot();
  });
});
