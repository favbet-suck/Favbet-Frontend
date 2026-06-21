import { act, renderHook } from '@testing-library/react';
import { EVENT_TIMER_ACTION, EVENT_TIMER_DIRECTIONS } from '../../constants';
import { useEventTimerCounters, useTimerCounter } from './index';

jest.useFakeTimers();

describe('useTimerCounter', () => {
  it('returns formatted time when the timer is valid', () => {
    const { result } = renderHook(() =>
      useTimerCounter(60, EVENT_TIMER_DIRECTIONS.ASC, EVENT_TIMER_ACTION.START)
    );

    expect(result.current).toBe('1:00');
  });

  it('resets counter and sets initial time on valid timer change', () => {
    const { result, rerender } = renderHook(
      ({ timer }) =>
        useTimerCounter(
          timer,
          EVENT_TIMER_DIRECTIONS.DESC,
          EVENT_TIMER_ACTION.START
        ),
      { initialProps: { timer: 60 } }
    );

    rerender({ timer: 120 });
    expect(result.current).toBe('2:00');
  });

  it('increments counter every second on START action', () => {
    const { result } = renderHook(() =>
      useTimerCounter(60, EVENT_TIMER_DIRECTIONS.ASC, EVENT_TIMER_ACTION.START)
    );

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(result.current).toBe('1:02');
  });

  it('pauses the timer and resets the time on PAUSE action', () => {
    const { result, rerender } = renderHook(
      ({ action }) => useTimerCounter(60, EVENT_TIMER_DIRECTIONS.ASC, action),
      { initialProps: { action: EVENT_TIMER_ACTION.START } }
    );

    act(() => {
      jest.advanceTimersByTime(3000);
      rerender({ action: EVENT_TIMER_ACTION.PAUSE });
    });

    expect(result.current).toBe('1:00');
  });

  it('stops counting when timer reaches zero in DESC direction', () => {
    const { result, rerender } = renderHook(() =>
      useTimerCounter(4, EVENT_TIMER_DIRECTIONS.DESC, EVENT_TIMER_ACTION.START)
    );

    act(() => {
      jest.advanceTimersByTime(4000);
      rerender({ action: EVENT_TIMER_ACTION.PAUSE });
    });

    expect(result.current).toBe('0:00');
  });

  it('adjusts time based on counter and direction (ASC)', () => {
    const { result } = renderHook(() =>
      useTimerCounter(60, EVENT_TIMER_DIRECTIONS.ASC, EVENT_TIMER_ACTION.START)
    );

    act(() => {
      jest.advanceTimersByTime(10000);
    });

    expect(result.current).toBe('1:10');
  });

  it('adjusts time based on counter and direction (DESC)', () => {
    const { result } = renderHook(() =>
      useTimerCounter(60, EVENT_TIMER_DIRECTIONS.DESC, EVENT_TIMER_ACTION.START)
    );

    act(() => {
      jest.advanceTimersByTime(25000);
    });

    expect(result.current).toBe('0:35');
  });
});

describe('useEventTimerCounters', () => {
  it('returns correct initial values', () => {
    const eventTimerMock = {
      timer: 60,
      timer2: 120,
      timerFactor: 1,
      timerVector: EVENT_TIMER_DIRECTIONS.ASC,
      action: EVENT_TIMER_ACTION.START
    };

    const { result } = renderHook(() => useEventTimerCounters(eventTimerMock));

    expect(result.current.eventTimerCounter).toBe('1:00');
    expect(result.current.eventTimerCounter2).toBe('2:00');
  });

  it('updates eventTimerCounter and eventTimerCounter2 on START action', () => {
    const eventTimerMock = {
      timer: 60,
      timer2: 120,
      timerFactor: 1,
      timerVector: EVENT_TIMER_DIRECTIONS.ASC,
      action: EVENT_TIMER_ACTION.START
    };

    const { result } = renderHook(() => useEventTimerCounters(eventTimerMock));

    act(() => {
      jest.advanceTimersByTime(3000);
    });

    expect(result.current.eventTimerCounter).toBe('1:03');
    expect(result.current.eventTimerCounter2).toBe('2:03');
  });

  it('handles timer2 when paused', () => {
    const eventTimerMock = {
      timer: 60,
      timer2: 120,
      timerFactor: 1,
      timerVector: EVENT_TIMER_DIRECTIONS.ASC,
      action: EVENT_TIMER_ACTION.PAUSE
    };

    const { result } = renderHook(() => useEventTimerCounters(eventTimerMock));

    act(() => {
      jest.advanceTimersByTime(5000);
    });

    expect(result.current.eventTimerCounter).toBe('1:00');
    expect(result.current.eventTimerCounter2).toBe('2:00');
  });

  it('stops counting when timer reaches zero in DESC direction', () => {
    const eventTimerMock = {
      timer: 4,
      timer2: 6,
      timerFactor: 1,
      timerVector: EVENT_TIMER_DIRECTIONS.DESC,
      action: EVENT_TIMER_ACTION.START
    };

    const { result } = renderHook(() => useEventTimerCounters(eventTimerMock));

    act(() => {
      jest.advanceTimersByTime(4000);
    });

    expect(result.current.eventTimerCounter).toBe('0:00');
    expect(result.current.eventTimerCounter2).toBe('0:02');
  });
});
