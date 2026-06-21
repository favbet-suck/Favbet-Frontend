import { renderHook } from '@testing-library/react';
import { DateTime } from 'luxon';
import { useRegistrationBonusTimer } from './index';

describe('useRegistrationBonusTimer', () => {
  const mockDateHelper = {
    getDateTime: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns 0 if registrationDate is not provided', () => {
    const { result } = renderHook(() =>
      useRegistrationBonusTimer(undefined, mockDateHelper)
    );

    expect(result.current).toBe(0);
  });

  it('returns 0 if DateHelper is not provided', () => {
    const { result } = renderHook(() =>
      useRegistrationBonusTimer('2026-02-10T10:00:00Z', undefined)
    );
    expect(result.current).toBe(0);
  });

  it('returns remaining time if currentTime < endTime and custom duration time', () => {
    const registrationDate = '2026-02-10T10:00:00Z';

    const registrationDateTime = DateTime.fromISO('2026-02-10T10:00:00');
    const currentTime = DateTime.fromISO('2026-02-10T10:00:00');

    mockDateHelper.getDateTime.mockImplementation(({ date } = {}) => {
      return date ? registrationDateTime : currentTime;
    });

    const { result } = renderHook(() =>
      useRegistrationBonusTimer(registrationDate, mockDateHelper, {
        hours: 1,
        minutes: 30,
        days: 1,
        seconds: 30
      })
    );

    expect(result.current).toBe(
      60 * 1000 * 60 + 30 * 1000 * 60 + 24 * 60 * 60 * 1000 + 30 * 1000
    );
  });

  it('returns 0 if currentTime > endTime', () => {
    const registrationDate = '2026-02-10T09:00:00Z';

    const registrationDateTime = DateTime.fromISO('2026-02-10T09:00:00');
    const currentTime = DateTime.fromISO('2026-02-10T10:30:00');

    mockDateHelper.getDateTime.mockImplementation(({ date } = {}) => {
      return date ? registrationDateTime : currentTime;
    });

    const { result } = renderHook(() =>
      useRegistrationBonusTimer(registrationDate, mockDateHelper, { hours: 1 })
    );

    expect(result.current).toBe(0);
  });

  it('returns 0 if currentTime === endTime, limit value', () => {
    const registrationDate = '2026-02-10T10:00:00Z';

    const registrationDateTime = DateTime.fromISO('2026-02-10T10:00:00');
    const currentTime = DateTime.fromISO('2026-02-10T10:30:00');

    mockDateHelper.getDateTime.mockImplementation(({ date } = {}) => {
      return date ? registrationDateTime : currentTime;
    });

    const { result } = renderHook(() =>
      useRegistrationBonusTimer(registrationDate, mockDateHelper, {
        minutes: 30
      })
    );

    expect(result.current).toBe(0);
  });
});
