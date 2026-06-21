import { render } from '@testing-library/react';
import { Timer } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="test-timer">{children}</div>
  )
}));

const mockT = jest.fn();
const mockGetDateTime = jest.fn();
jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    f: { getDateTime: mockGetDateTime },
    t: mockT
  })
}));

jest.mock('@namespace/helpers', () => ({
  useCountdown: jest.fn().mockReturnValue({
    days: '1',
    hours: '10',
    minutes: '5'
  })
}));

describe('Timer component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders localized formatted time correctly', () => {
    const nowMillis = 1000;
    const futureMillis = 1000 + 123456789;

    // Timer code calls:
    // f.getDateTime({ date: periodEndDt }).toMillis()
    // f.getDateTime().toMillis()
    mockGetDateTime
      .mockReturnValueOnce({ toMillis: () => futureMillis }) // periodEndDt
      .mockReturnValueOnce({ toMillis: () => nowMillis }); // now

    mockT.mockReturnValue('1d 10h 5m');

    render(<Timer periodEndDt="2025-10-06T12:00:00Z" />);

    expect(mockT).toHaveBeenCalledWith(
      'web.responsiblegambling.exclusionlimit.finishtimer.units',
      ['1', '10', '5']
    );
  });
});
