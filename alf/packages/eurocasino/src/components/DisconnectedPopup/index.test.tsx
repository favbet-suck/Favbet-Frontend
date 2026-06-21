import { render, screen } from '@testing-library/react';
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
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders popup with title and description', () => {
    render(<DisconnectedPopup />);

    expect(screen.getByText('app.disconnectedPopup.title')).toBeInTheDocument();
    expect(
      screen.getByText('app.disconnectedPopup.description')
    ).toBeInTheDocument();
    expect(
      screen.getByText('app.disconnectedPopup.reload')
    ).toBeInTheDocument();
  });
});
