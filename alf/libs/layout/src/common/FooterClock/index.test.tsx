import { render, screen } from '@testing-library/react';
import { DateTime } from 'luxon';
import FooterClock from './index';

jest.useFakeTimers();
jest.spyOn(global, 'setInterval');

describe('FooterClock', () => {
  const MOCK_DATE = DateTime.fromISO('2025-07-22T12:34:56');
  const MOCK_DATE_FORMATTED = '22.07.2025 | 12:34:56';

  beforeEach(() => {
    jest.setSystemTime(new Date('2025-07-22T12:34:56Z'));
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.clearAllMocks();
  });

  it('renders with correct initial time', () => {
    render(<FooterClock classNames={{}} />);
    expect(
      screen.getByText(`(UTC ${MOCK_DATE.toFormat('Z')})`)
    ).toBeInTheDocument();
    expect(screen.getByText(MOCK_DATE_FORMATTED)).toBeInTheDocument();
  });
});
