import { fireEvent, render, screen } from '@testing-library/react';
import { DisconnectedPopup } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/common', () => ({
  useFixScroll: jest.fn()
}));

describe('DisconnectedPopup', () => {
  let setIsDisconnected: jest.Mock;

  beforeEach(() => {
    setIsDisconnected = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders popup with title and description', () => {
    render(<DisconnectedPopup setIsDisconnected={setIsDisconnected} />);

    expect(screen.getByText('app.disconnectedPopup.title')).toBeInTheDocument();
    expect(
      screen.getByText('app.disconnectedPopup.description')
    ).toBeInTheDocument();
    expect(
      screen.getByText('app.disconnectedPopup.reload')
    ).toBeInTheDocument();
    expect(
      screen.getByText('app.disconnectedPopup.cancel')
    ).toBeInTheDocument();
  });

  it('calls setIsDisconnected(false) when cancel button is clicked', () => {
    render(<DisconnectedPopup setIsDisconnected={setIsDisconnected} />);

    fireEvent.click(screen.getByText('app.disconnectedPopup.cancel'));

    expect(setIsDisconnected).toHaveBeenCalledWith(false);
  });
});
