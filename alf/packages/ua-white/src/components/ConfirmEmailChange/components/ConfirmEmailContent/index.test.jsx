import { fireEvent, render, screen } from '@testing-library/react';
import { useHistory } from '@namespace/router';
import { ConfirmEmailContent } from './index';

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    login: '/login'
  })
}));

jest.mock('@namespace/icons2', () => ({
  Image: (props) => <div {...props}>Mocked Image</div>
}));

describe('ConfirmEmailContent', () => {
  const mockPush = jest.fn();

  beforeEach(() => {
    useHistory.mockReturnValue({ push: mockPush });
  });
  it('renders correct layout', () => {
    const { container } = render(<ConfirmEmailContent />);

    expect(container).toMatchSnapshot();
  });

  it('calls push with the correct login route on button click', () => {
    render(<ConfirmEmailContent />);

    const button = screen.getByText('web.login.successconfirmemail.button');
    fireEvent.click(button);

    expect(mockPush).toHaveBeenCalledWith('/login');
  });
});
