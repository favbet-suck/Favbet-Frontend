import { DateTime, Settings } from 'luxon';
import { formatters } from '../../../mocks';
import { makeDatesByDaysInterval, makeDatesByWeeksInterval } from './index';

describe('promotions/src/common/DateTime/components/ScheduleDateTime/utils', () => {
  beforeEach(() => {
    const date = DateTime.local(2023, 11, 5, 14, 0, 0); // 05.11.23 14:00 Sunday
    Settings.now = () => date.toMillis();
  });
  describe('makeDatesByDaysInterval util', () => {
    it('first possible date should be 05.11.23 from 10:00 to 21:00', () => {
      const timezone = 'utc';
      const f = formatters(timezone);
      const [{ from, to }] = makeDatesByDaysInterval({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        f,
        startDate: '2023-10-18T00:00:00.000Z',
        endDate: '2023-11-30T00:00:00.000Z',
        startTimeInMinutes: 10 * 60,
        endTimeInMinutes: 21 * 60,
        daysInterval: 1
      });

      expect(from.toMillis()).toEqual(
        f.getDateTime({ date: '2023-11-05T10:00:00.000Z' }).toMillis()
      );
      expect(to.toMillis()).toEqual(
        f.getDateTime({ date: '2023-11-05T21:00:00.000Z' }).toMillis()
      );
    });

    it('there are no available dates for 05.11.23 because the last date is 04.11.23', () => {
      const timezone = 'utc';
      const f = formatters(timezone);
      const dates = makeDatesByDaysInterval({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        f,
        startDate: '2023-10-18T00:00:00.000Z',
        endDate: '2023-11-04T00:00:00.000Z',
        startTimeInMinutes: 10 * 60,
        endTimeInMinutes: 21 * 60,
        daysInterval: 1
      });

      expect(dates).toHaveLength(0);
    });

    it('first available date should be 06.11.23 from 10:00 to 21:00 because daysInterval is 2 and startDate is 19.10.23', () => {
      const timezone = 'utc';
      const f = formatters(timezone);
      const [{ from, to }] = makeDatesByDaysInterval({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        f,
        startDate: '2023-10-19T00:00:00.000Z',
        endDate: '2023-11-30T00:00:00.000Z',
        startTimeInMinutes: 10 * 60,
        endTimeInMinutes: 21 * 60,
        daysInterval: 2
      });

      expect(from.toMillis()).toEqual(
        f.getDateTime({ date: '2023-11-06T10:00:00.000Z' }).toMillis()
      );
      expect(to.toMillis()).toEqual(
        f.getDateTime({ date: '2023-11-06T21:00:00.000Z' }).toMillis()
      );
    });
  });

  describe('makeDatesByWeeksInterval util', () => {
    it(`start of current interval should be 03.11.23 (friday) and 
       end of this interval should be 06.11.23 (monday)
       because we have days in sequence from friday to monday`, () => {
      const timezone = 'utc';
      const f = formatters(timezone);
      const [{ from, to }] = makeDatesByWeeksInterval({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        f,
        startDate: '2023-10-19T00:00:00.000Z',
        endDate: '2023-11-30T00:00:00.000Z',
        startTimeInMinutes: 10 * 60,
        endTimeInMinutes: 21 * 60,
        weeksInterval: 1,
        daysOfWeek: ['friday', 'saturday', 'sunday', 'monday']
      });

      expect(from.toMillis()).toEqual(
        f.getDateTime({ date: '2023-11-03T10:00:00.000Z' }).toMillis()
      );
      expect(to.toMillis()).toEqual(
        f.getDateTime({ date: '2023-11-06T21:00:00.000Z' }).toMillis()
      );
    });

    it(`start of current interval should be 05.11.23 10:00 (sunday) and 
       end of this interval should be 05.11.23 21:00 (sunday)
       because we have only one day without any days sequence`, () => {
      const timezone = 'utc';
      const f = formatters(timezone);
      const [{ from, to }] = makeDatesByWeeksInterval({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        f,
        startDate: '2023-10-19T00:00:00.000Z',
        endDate: '2023-11-30T00:00:00.000Z',
        startTimeInMinutes: 10 * 60,
        endTimeInMinutes: 21 * 60,
        weeksInterval: 1,
        daysOfWeek: ['sunday']
      });

      expect(from.toMillis()).toEqual(
        f.getDateTime({ date: '2023-11-05T10:00:00.000Z' }).toMillis()
      );
      expect(to.toMillis()).toEqual(
        f.getDateTime({ date: '2023-11-05T21:00:00.000Z' }).toMillis()
      );
    });

    it(`there is shouldn't be any date because end date is earlier than current day`, () => {
      const timezone = 'utc';
      const f = formatters(timezone);
      const dates = makeDatesByWeeksInterval({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        f,
        startDate: '2023-10-19T00:00:00.000Z',
        endDate: '2023-11-04T00:00:00.000Z',
        startTimeInMinutes: 10 * 60,
        endTimeInMinutes: 21 * 60,
        weeksInterval: 1,
        daysOfWeek: ['sunday']
      });

      expect(dates).toHaveLength(0);
    });

    it(`start of current interval should be 06.11.23 10:00 and end should be 07.11.23 21:00
        because current day (sunday) isn't in daysOfWeek array`, () => {
      const timezone = 'utc';
      const f = formatters(timezone);
      const [{ from, to }] = makeDatesByWeeksInterval({
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        f,
        startDate: '2023-10-19T00:00:00.000Z',
        endDate: '2023-11-30T00:00:00.000Z',
        startTimeInMinutes: 10 * 60,
        endTimeInMinutes: 21 * 60,
        weeksInterval: 1,
        daysOfWeek: ['monday', 'tuesday']
      });

      expect(from.toMillis()).toEqual(
        f.getDateTime({ date: '2023-11-06T10:00:00.000Z' }).toMillis()
      );
      expect(to.toMillis()).toEqual(
        f.getDateTime({ date: '2023-11-07T21:00:00.000Z' }).toMillis()
      );
    });

    // it(`start of current interval should be 07.11.23 10:00 and end should be 07.11.23 21:00
    //     because there is possibleBonusActivationTime field(06.11.23 15:00) and interval start should
    //     be from possible dates but after possibleBonusActivationTime`, () => {
    //   const timezone = 'utc';
    //   const f = formatters(timezone);
    //   const [{ from, to }] = makeDatesByWeeksInterval({
    //     f,
    //     startDate: '2023-10-19T00:00:00.000Z',
    //     endDate: '2023-11-30T00:00:00.000Z',
    //     startTimeInMinutes: 10 * 60,
    //     endTimeInMinutes: 21 * 60,
    //     weeksInterval: 1,
    //     daysOfWeek: ['monday', 'tuesday'],
    //     possibleBonusActivationTime: DateTime.local(2023, 11, 6, 15, 0, 0)
    //   });
    //
    //   expect(from.ts).toEqual(
    //     f.getDateTime({ date: '2023-11-07T10:00:00.000Z' }).ts
    //   );
    //   expect(to.ts).toEqual(
    //     f.getDateTime({ date: '2023-11-07T21:00:00.000Z' }).ts
    //   );
    // });
  });
});
