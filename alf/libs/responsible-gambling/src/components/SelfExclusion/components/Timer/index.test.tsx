import { act, render } from '@testing-library/react';
import { Timer } from './index';

jest.useFakeTimers();

describe('libs/responsible-gambling/SelfExclusion/Timer', () => {
  const onCancel = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render initial timer value with correct format', () => {
    const { getByText } = render(<Timer onCancel={onCancel} />);

    expect(getByText('00 : 59')).toBeInTheDocument();
  });

  it('should update timer every second', () => {
    const { getByText } = render(<Timer onCancel={onCancel} />);

    expect(getByText('00 : 59')).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(getByText('00 : 58')).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(getByText('00 : 57')).toBeInTheDocument();
  });

  it('should cleanup interval on unmount', () => {
    const { unmount } = render(<Timer onCancel={onCancel} />);

    const clearIntervalSpy = jest.spyOn(window, 'clearInterval');

    unmount();

    expect(clearIntervalSpy).toHaveBeenCalled();
  });
});
