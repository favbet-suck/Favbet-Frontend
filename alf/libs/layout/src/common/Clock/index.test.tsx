import { render, screen } from '@testing-library/react';
import { DateTime } from 'luxon';
import { useI18n } from '@namespace/i18n';
import Clock from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

describe('Clock', () => {
  beforeEach(() => {
    jest.useFakeTimers({
      now: new Date('2025-07-22T12:34:56Z')
    });

    (useI18n as jest.Mock).mockReturnValue({
      f: {
        getFormats: () => ({
          CLOCK: 'HH:mm:ss dd MMM yyyy'
        }),
        getDateTime: ({ date }: { date: Date }) => DateTime.fromJSDate(date),
        localizeMonth: jest.fn()
      },
      language: 'en'
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders formatted time correctly', () => {
    render(<Clock />);

    expect(screen.getByText('12:34:56 22 Jul 2025')).toBeInTheDocument();
  });
});
