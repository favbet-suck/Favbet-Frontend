import { render } from '@testing-library/react';
import { DateColumn } from './index';

const mockGetDateTime = jest.fn();
const mockToFormat = jest.fn();

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    f: {
      getDateTime: mockGetDateTime
    }
  }),
  DATE_FORMATS_TYPES: {
    DEPOSIT_HISTORY_DATE_TIME: 'DD/MM/YYYY HH:mm'
  }
}));

describe('DateColumn', () => {
  beforeEach(() => {
    mockGetDateTime.mockReturnValue({
      toFormat: mockToFormat
    });
    mockToFormat.mockReturnValue('01/09/2025 10:35');
  });

  it('should call getDateTime with correct arguments when only dt is provided', () => {
    const dt = '2025-09-01T07:35:51.414324Z';

    render(<DateColumn dt={dt} />);

    expect(mockGetDateTime).toHaveBeenCalledWith({ date: dt, fromUTC: false });
  });

  it('should call getDateTime twice when both dt and dtDone are provided', () => {
    const dt = '2025-09-01T07:35:51.414324Z';
    const dtDone = '2025-09-01T08:35:51.414324Z';

    render(<DateColumn dt={dt} dtDone={dtDone} />);

    expect(mockGetDateTime).toHaveBeenCalledTimes(2);
  });

  it('should call getDateTime only once when dtDone is provided but isNeedDoneTime is false', () => {
    const dt = '2025-09-01T07:35:51.414324Z';
    const dtDone = '2025-09-01T08:35:51.414324Z';

    render(<DateColumn dt={dt} dtDone={dtDone} isNeedDoneTime={false} />);

    expect(mockGetDateTime).toHaveBeenCalledTimes(1);
  });

  it('should not call getDateTime when dt is not provided', () => {
    render(<DateColumn />);

    expect(mockGetDateTime).not.toHaveBeenCalled();
  });

  it('should call getDateTime only for dtDone when only dtDone is provided without dt', () => {
    const dtDone = '2025-09-01T08:35:51.414324Z';

    render(<DateColumn dtDone={dtDone} />);

    expect(mockGetDateTime).toHaveBeenCalledWith({
      date: dtDone,
      fromUTC: false
    });
  });

  it('should not call getDateTime for dtDone when isNeedDoneTime is false', () => {
    const dtDone = '2025-09-01T08:35:51.414324Z';

    render(<DateColumn dtDone={dtDone} isNeedDoneTime={false} />);

    expect(mockGetDateTime).not.toHaveBeenCalled();
  });

  it('should not call getDateTime when empty string dates are provided', () => {
    const dt = '';
    const dtDone = '';

    render(<DateColumn dt={dt} dtDone={dtDone} />);

    expect(mockGetDateTime).not.toHaveBeenCalled();
  });
});
