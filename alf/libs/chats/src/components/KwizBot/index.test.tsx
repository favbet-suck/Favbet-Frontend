import { render } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { useKwizBot } from '../../hooks/useKwizBot';
import { KwizBot } from './index';

jest.mock('../../hooks/useKwizBot');

describe('KwizBot', () => {
  const mockHandleOpenChat = jest.fn();
  const mockedUseKwizBot = jest.mocked(useKwizBot);

  beforeEach(() => {
    mockedUseKwizBot.mockReturnValue({
      handleOpenChat: mockHandleOpenChat
    });
  });

  it('should call handleOpenChat on mount when userInfoLoaded is true', () => {
    useUserStore.setState({ userInfoLoaded: true });

    render(<KwizBot />);
    expect(mockHandleOpenChat).toHaveBeenCalledWith(true);
  });

  it('should not call handleOpenChat if userInfoLoaded is false', () => {
    useUserStore.setState({ userInfoLoaded: false });

    render(<KwizBot />);
    expect(mockHandleOpenChat).not.toHaveBeenCalled();
  });

  it('should render a div with id "kwizbot-native-app"', () => {
    useUserStore.setState({ userInfoLoaded: true });

    const { container } = render(<KwizBot />);
    const element = container.querySelector('#kwizbot-native-app');

    expect(element).toBeInTheDocument();
  });

  it('should not call handleOpenChat again on re-render if userInfoLoaded is true', () => {
    useUserStore.setState({ userInfoLoaded: true });

    const { rerender } = render(<KwizBot />);
    rerender(<KwizBot />);

    expect(mockHandleOpenChat).toHaveBeenCalledTimes(1);
  });
});
