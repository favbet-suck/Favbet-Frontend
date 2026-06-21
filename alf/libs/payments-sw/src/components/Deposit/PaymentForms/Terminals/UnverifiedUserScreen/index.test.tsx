import { fireEvent, render } from '@testing-library/react';
import { useHistory } from '@namespace/router';
import { useVerifyUrl } from '../../../../../hooks';
import { UnverifiedUserScreen } from './index';

jest.mock('@namespace/icons2', () => ({
  Icon: () => null,
  Image: (props: object) => <div {...props}>Image</div>
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('../../../../../hooks', () => ({
  useVerifyUrl: jest.fn()
}));

describe('UnverifiedUserScreen', () => {
  const mockPush = jest.fn();
  const mockGetVerifyUrl = jest.fn();

  beforeEach(() => {
    mockPush.mockClear();
    mockGetVerifyUrl.mockClear();

    useHistory.mockReturnValue({ push: mockPush });
    (useVerifyUrl as jest.Mock).mockReturnValue(mockGetVerifyUrl);

    mockGetVerifyUrl.mockReturnValue('/verify');
  });

  it('should render correct layout', () => {
    const { container } = render(<UnverifiedUserScreen />);

    expect(container).toMatchSnapshot();
  });

  it('handles button click and redirects correctly', () => {
    const { getByText } = render(<UnverifiedUserScreen />);

    fireEvent.click(
      getByText('web.balance.sw.forms.unverified.button.profile')
    );

    expect(mockPush).toHaveBeenCalledWith('/verify');
  });
});
